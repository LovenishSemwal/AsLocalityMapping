// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   StyleSheet
// } from "react-native";
// import { useNavigation } from "@react-navigation/native"

// export default function Question14Screen() {
//   const navigation = useNavigation();
//   const [fields, setFields] = useState([{ value: "" }]);

//   // add more field
//   const addField = () => {
//     setFields([...fields, { value: "" }]);
//   };

//   // update field value
//   const handleChange = (text, index) => {
//     const newFields = [...fields];
//     newFields[index].value = text;
//     setFields(newFields);
//   };

//   const handleNext = () => {
//     navigation.navigate("Question17");
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.label}>
//         Main Developmental Needs of the people of the area?
//       </Text>

//       {fields.map((field, index) => (
//         <TextInput
//           key={index}
//           style={styles.input}
//           placeholder={`Main Development needs ${index + 1}`}
//           placeholderTextColor="black"
//           value={field.value}
//           onChangeText={(text) => handleChange(text, index)}
//         />
//       ))}

//       <TouchableOpacity style={styles.addButton} onPress={addField}>
//         <Text style={styles.addText}>+ Add More</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
//         <Text style={styles.nextText}>Next</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//   },
//   label: {
//     fontSize: 16,
//     fontWeight: "600",
//     marginBottom: 15,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 8,
//     padding: 10,
//     marginBottom: 10,
//     color:"black"
//   },
//   addButton: {
//     backgroundColor: "#eee",
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 20,
//     alignItems: "center",
//   },
//   addText: {
//     fontSize: 14,
//     fontWeight: "500",
//     color: "black",
//   },
//   nextButton: {
//     backgroundColor: "#007BFF",
//     padding: 15,
//     borderRadius: 8,
//     alignItems: "center",
//   },
//   nextText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "600",
//   },
// });


import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { LocationContext } from "../context/LocationContext"; // adjust path if needed

export default function Question16Screen() {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [fields, setFields] = useState([{ value: "" }]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasExistingData, setHasExistingData] = useState(false);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion16";

  // Fetch existing data
  useEffect(() => {
    if (locationData.Researcher_mobile) {
      fetchExistingData();
    }
  }, [locationData.Researcher_mobile]);

  const fetchExistingData = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(
        `${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`
      );

      if (response.data.success && response.data.data.length > 0) {
        const currentLocationRecords = response.data.data.filter(
          (record) => record.loc_id === locationData.LOC_ID
        );

        if (currentLocationRecords.length > 0) {
          setHasExistingData(true);
          const firstRecord = currentLocationRecords[0];

          const needs = firstRecord.main_developmental_needs_of_the_people_of_the_area
            ? firstRecord.main_developmental_needs_of_the_people_of_the_area
              .split(",")
              .map((n) => n.trim())
            : [""];

          setFields(needs.map((n) => ({ value: n })));
        }
      }
    } catch (error) {
      console.log(
        "No existing data found:",
        error.response?.data?.message || error.message
      );
      setHasExistingData(false);
    } finally {
      setIsLoading(false);
    }
  };

  const addField = () => {
    setFields([...fields, { value: "" }]);
  };

  const handleChange = (text, index) => {
    const newFields = [...fields];
    newFields[index].value = text;
    setFields(newFields);
  };

  const saveRecord = async (joinedNeeds, isUpdate) => {
    const payload = {
      main_developmental_needs_of_the_people_of_the_area: joinedNeeds,
      pc_name: locationData.PC_Name,
      ac_name: locationData.AC_Name,
      village_name: locationData.Village_Name,
      loc_id: locationData.LOC_ID,
      researcher_mobile: parseInt(locationData.Researcher_mobile),
    };

    const url = isUpdate ? `${API_BASE_URL}/update` : API_BASE_URL;
    const response = await axios.post(url, payload);
    return response.data;
  };

  const handleNext = async () => {
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert("Error", "Researcher mobile and Location ID are required.");
      return;
    }

    const allFilled = fields.every((f) => f.value.trim() !== "");
    if (!allFilled) {
      Alert.alert("Error", "Please fill out all the developmental needs fields.");
      return;
    }

    const validNeeds = fields.map((f) => f.value.trim());

    setIsLoading(true);

    try {
      const joinedNeeds = validNeeds.join(", ");
      const result = await saveRecord(joinedNeeds, hasExistingData);

      if (result.success) {
        Alert.alert(
          "Success",
          hasExistingData
            ? "Data updated successfully!"
            : "Data saved successfully!",
          [{ text: "OK", onPress: () => navigation.navigate("Question17") }]
        );
      } else {
        Alert.alert("Error", result.message || "Failed to save data.");
      }
    } catch (error) {
      console.error("Error saving data:", error);
      Alert.alert(
        "Error",
        error.response?.data?.message || "Failed to save data. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>
        Main Developmental Needs of the people of the area?
      </Text>

      {hasExistingData && (
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            ℹ️ Existing data found. All entries will be combined and saved as
            one record.
          </Text>
        </View>
      )}

      {fields.map((field, index) => (
        <TextInput
          key={index}
          style={styles.input}
          placeholder={`Enter need ${index + 1}`}
          placeholderTextColor="black"
          value={field.value}
          onChangeText={(text) => handleChange(text, index)}
        />
      ))}

      <TouchableOpacity
        style={styles.addButton}
        onPress={addField}
        disabled={isLoading}
      >
        <Text style={styles.addText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.nextButton, isLoading && styles.disabledBtn]}
        onPress={handleNext}
        disabled={isLoading}
      >
        <Text style={styles.nextText}>
          {isLoading ? "Saving..." : "Next"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { fontSize: 16, fontWeight: "600", marginBottom: 15 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    color: "black",
  },
  addButton: {
    backgroundColor: "#eee",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: "center",
  },
  addText: { fontSize: 14, fontWeight: "500", color: "black" },
  nextButton: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  nextText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  disabledBtn: { backgroundColor: "#ccc" },
  infoBox: {
    backgroundColor: "#e7f3ff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#007bff",
  },
  infoText: { fontSize: 14, color: "#0066cc" },
});

