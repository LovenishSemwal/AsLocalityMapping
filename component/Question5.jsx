// import React, { useState } from "react";
// import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
// import { useNavigation } from "@react-navigation/native";

// export default function Question5() {
//   const navigation = useNavigation();
//   const [selected, setSelected] = useState(null);

//   const handleSelect = (option) => {
//     setSelected(option);
//   };

//   const handleNext = () => {
//     navigation.navigate("Question6");
//   };

//   return (
//     <View style={styles.container}>
//       {/* Question */}
//       <Text style={styles.question}>Type of Area?</Text>

//       {/* Options in a row */}
//       <View style={styles.optionsRow}>
//         {["Urban", "Small Town", "Rural"].map((option) => (
//           <TouchableOpacity
//             key={option}
//             style={[
//               styles.optionBox,
//               selected === option && styles.optionBoxSelected,
//             ]}
//             onPress={() => handleSelect(option)}
//           >
//             <Text
//               style={[
//                 styles.optionText,
//                 selected === option && styles.optionTextSelected,
//               ]}
//             >
//               {option}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       {/* Next Button */}
//       <TouchableOpacity
//         style={[styles.nextButton, !selected && styles.disabledButton]}
//         onPress={handleNext}
//         disabled={!selected}
//       >
//         <Text style={styles.nextButtonText}>Next</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 20,
//   },
//   question: {
//     fontSize: 20,
//     fontWeight: "bold",
//     marginBottom: 25,
//     color: "#333",
//   },
//   optionsRow: {
//     flexDirection: "row",
//     justifyContent: "space-around",
//     width: "100%",
//     marginBottom: 30,
//   },
//   optionBox: {
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 10,
//     borderWidth: 2,
//     borderColor: "#ccc",
//     backgroundColor: "#bab3e0ff",
//   },
//   optionBoxSelected: {
//     backgroundColor: "#007bff",
//     borderColor: "#007bff",
//   },
//   optionText: {
//     fontSize: 16,
//     color: "black",
//     fontWeight: "500",
//   },
//   optionTextSelected: {
//     color: "#fff",
//     fontWeight: "600",
//   },
//   nextButton: {
//     backgroundColor: "#007AFF",
//     paddingVertical: 14,
//     paddingHorizontal: 40,
//     borderRadius: 10,
//   },
//   nextButtonText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   disabledButton: {
//     backgroundColor: "#ccc",
//   },
// });


import React, { useState, useEffect, useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { LocationContext } from "../context/LocationContext"; // Update the path

const API_BASE_URL = "https://aslocality.pollfirst.in"; // Replace with your actual API base URL

export default function Question5() {
  const navigation = useNavigation();
  const { locationData, updateLocationData } = useContext(LocationContext);
  
  const [selected, setSelected] = useState(null);
  const [existingRecord, setExistingRecord] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Fetch existing data when component mounts
  useEffect(() => {
    fetchExistingData();
  }, []);

  const fetchExistingData = async () => {
    if (!locationData.Researcher_mobile) {
      console.log("No researcher mobile found");
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.get(
        `${API_BASE_URL}/api/AsQuestion5/by-researcher/${locationData.Researcher_mobile}`
      );

      if (response.data.success && response.data.data.length > 0) {
        // Find record matching current LOC_ID if multiple records exist
        const matchingRecord = response.data.data.find(
          record => record.loc_id === locationData.LOC_ID
        );
        
        if (matchingRecord) {
          setExistingRecord(matchingRecord);
          // Pre-populate the selected option if data exists
          if (matchingRecord.type_of_area) {
            setSelected(matchingRecord.type_of_area);
          }
          console.log("Existing record found:", matchingRecord);
        }
      }
    } catch (error) {
      if (error.response?.status === 404) {
        console.log("No existing records found - will create new record");
      } else {
        console.error("Error fetching existing data:", error);
        Alert.alert("Error", "Failed to fetch existing data");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const createRecord = async () => {
    try {
      const payload = {
        type_of_area: selected,
        pc_name: locationData.PC_Name,
        ac_name: locationData.AC_Name,
        village_name: locationData.Village_Name,
        loc_id: locationData.LOC_ID,
        researcher_mobile: parseInt(locationData.Researcher_mobile)
      };

      const response = await axios.post(
        `${API_BASE_URL}/api/AsQuestion5`,
        payload
      );

      if (response.data.success) {
        console.log("Record created successfully:", response.data.data);
        // Update context with the new data
        updateLocationData({
          Type_of_Area: selected
        });
        return true;
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      console.error("Error creating record:", error);
      Alert.alert("Error", error.response?.data?.message || "Failed to create record");
      return false;
    }
  };

  const updateRecord = async () => {
    try {
      const payload = {
        type_of_area: selected,
        pc_name: locationData.PC_Name,
        ac_name: locationData.AC_Name,
        village_name: locationData.Village_Name,
        loc_id: locationData.LOC_ID,
        researcher_mobile: parseInt(locationData.Researcher_mobile)
      };

      const response = await axios.post(
        `${API_BASE_URL}/api/AsQuestion5/update`,
        payload
      );

      if (response.data.success) {
        console.log("Record updated successfully:", response.data.data);
        // Update context with the updated data
        updateLocationData({
          Type_of_Area: selected
        });
        return true;
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      console.error("Error updating record:", error);
      Alert.alert("Error", error.response?.data?.message || "Failed to update record");
      return false;
    }
  };

  const handleSelect = (option) => {
    setSelected(option);
  };

  const handleNext = async () => {
    if (!selected) {
      Alert.alert("Selection Required", "Please select a type of area");
      return;
    }

    // Validate required context data
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert("Error", "Missing required researcher mobile or location ID");
      return;
    }

    setIsSaving(true);

    try {
      let success = false;
      
      if (existingRecord) {
        // Update existing record
        success = await updateRecord();
      } else {
        // Create new record
        success = await createRecord();
      }

      if (success) {
        navigation.navigate("Question6");
      }
    } catch (error) {
      console.error("Error in handleNext:", error);
      Alert.alert("Error", "An unexpected error occurred");
    } finally {
      setIsSaving(false);
    }
  };

  const isButtonDisabled = !selected || isLoading || isSaving;

  return (
    <View style={styles.container}>
      {/* Question */}
      <Text style={styles.question}>Type of Area?</Text>

      {/* Loading indicator */}
      {isLoading && (
        <Text style={styles.loadingText}>Loading existing data...</Text>
      )}

      {/* Options in a row */}
      <View style={styles.optionsRow}>
        {["Urban", "Small Town", "Rural"].map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.optionBox,
              selected === option && styles.optionBoxSelected,
            ]}
            onPress={() => handleSelect(option)}
            disabled={isLoading}
          >
            <Text
              style={[
                styles.optionText,
                selected === option && styles.optionTextSelected,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Show update/create info */}
      {/* {!isLoading && (
        <Text style={styles.infoText}>
          {existingRecord 
            ? "Existing data found - will update record" 
            : "No existing data - will create new record"}
        </Text>
      )} */}

      {/* Next Button */}
      <TouchableOpacity
        style={[styles.nextButton, isButtonDisabled && styles.disabledButton]}
        onPress={handleNext}
        disabled={isButtonDisabled}
      >
        <Text style={styles.nextButtonText}>
          {isSaving ? "Saving..." : "Next"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  question: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 25,
    color: "#333",
  },
  loadingText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 15,
    fontStyle: "italic",
  },
  infoText: {
    fontSize: 12,
    color: "#666",
    marginBottom: 15,
    textAlign: "center",
    fontStyle: "italic",
  },
  optionsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginBottom: 30,
  },
  optionBox: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#ccc",
    backgroundColor: "#bab3e0ff",
  },
  optionBoxSelected: {
    backgroundColor: "#007bff",
    borderColor: "#007bff",
  },
  optionText: {
    fontSize: 16,
    color: "black",
    fontWeight: "500",
  },
  optionTextSelected: {
    color: "#fff",
    fontWeight: "600",
  },
  nextButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  nextButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  disabledButton: {
    backgroundColor: "#ccc",
  },
});