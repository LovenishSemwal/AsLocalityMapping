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
//     navigation.navigate("Question15");
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.label}>
//         Main development work carried out by MLA/MP in the area?
//       </Text>

//       {fields.map((field, index) => (
//         <TextInput
//           key={index}
//           style={styles.input}
//           placeholder={`Enter work ${index + 1}`}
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
  Alert
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { LocationContext } from "../context/LocationContext"; // adjust path

export default function Question14Screen() {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [fields, setFields] = useState([{ value: "" }]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasExistingData, setHasExistingData] = useState(false);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion14";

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

          const works = firstRecord.main_development_work_carried_out_by_MLA_or_MP_inthearea
            ? firstRecord.main_development_work_carried_out_by_MLA_or_MP_inthearea.split(",").map((w) => w.trim())
            : [""];

          setFields(works.map((w) => ({ value: w })));
        }
      }
    } catch (error) {
      console.log("No existing data found:", error.response?.data?.message || error.message);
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

  const saveRecord = async (joinedWorks, isUpdate) => {
    const payload = {
      main_development_work_carried_out_by_MLA_or_MP_inthearea: joinedWorks,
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

    // collect works (keep all, including empty)
    const works = fields.map((f) => f.value.trim());

    // ✅ NEW VALIDATION: check if ANY field is empty
    if (works.some((w) => !w)) {
      Alert.alert("Error", "Please fill in all development work fields.");
      return;
    }

    setIsLoading(true);

    try {
      const joinedWorks = works.join(", ");
      const result = await saveRecord(joinedWorks, hasExistingData);

      if (result.success) {
        Alert.alert(
          "Success",
          hasExistingData ? "Data updated successfully!" : "Data saved successfully!",
          [{ text: "OK", onPress: () => navigation.navigate("Question15") }]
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
        Main development work carried out by MLA/MP in the area?
      </Text>

      {hasExistingData && (
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            ℹ️ Existing data found. All entries will be combined and saved as one record.
          </Text>
        </View>
      )}

      {fields.map((field, index) => (
        <TextInput
          key={index}
          style={styles.input}
          placeholder={`Enter work ${index + 1}`}
          placeholderTextColor="black"
          value={field.value}
          onChangeText={(text) => handleChange(text, index)}
        />
      ))}

      <TouchableOpacity style={styles.addButton} onPress={addField} disabled={isLoading}>
        <Text style={styles.addText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.nextButton, isLoading && styles.disabledBtn]}
        onPress={handleNext}
        disabled={isLoading}
      >
        <Text style={styles.nextText}>{isLoading ? "Saving..." : "Next"}</Text>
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
    marginBottom: 40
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
