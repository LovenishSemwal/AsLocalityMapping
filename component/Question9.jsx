// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   ScrollView,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native"

// const Question9 = () => {
//   const navigation = useNavigation();
//   const [loading, setLoading] = useState(false);
//   const [answer, setAnswer] = useState("");

//   const handleNext = () => {
//     navigation.navigate("Question10");
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.label}>
//         Which party appears stronger in the area?
//       </Text>

//       <TextInput
//         style={styles.textArea}
//         placeholder="Type your answer here..."
//         multiline
//         numberOfLines={5}
//         value={answer}
//         onChangeText={setAnswer}
//       />

//       {loading ? (
//         <ActivityIndicator size="large" color="#007bff" />
//       ) : (
//         <TouchableOpacity style={styles.button} onPress={handleNext}>
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       )}
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexGrow: 1,
//     padding: 20,
//     backgroundColor: "#fff",
//   },
//   label: {
//     fontSize: 18,
//     fontWeight: "bold",
//     marginBottom: 10,
//   },
//   textArea: {
//     height: 120,
//     borderColor: "#ccc",
//     borderWidth: 1,
//     borderRadius: 8,
//     padding: 10,
//     textAlignVertical: "top",
//     marginBottom: 20,
//   },
//   button: {
//     backgroundColor: "#007bff",
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: "center",
//   },
//   buttonText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
// });

// export default Question9;

import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { LocationContext } from "../context/LocationContext"; // ✅ import context

const API_BASE = "https://aslocality.pollfirst.in/api/AsQuestion9"; // adjust if different

const Question9 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState("");
  const [existingRecord, setExistingRecord] = useState(null); // to check update/create

  // ✅ Fetch existing data when screen loads
  useEffect(() => {
    const fetchData = async () => {
      if (!locationData.Researcher_mobile) return;

      setLoading(true);
      try {
        const res = await axios.get(
          `${API_BASE}/by-researcher/${locationData.Researcher_mobile}`
        );

        if (res.data.success && res.data.data.length > 0) {
          // filter by loc_id also, because API returns all records of that researcher
          const record = res.data.data.find(
            (r) => r.loc_id === locationData.LOC_ID
          );

          if (record) {
            setExistingRecord(record);
            setAnswer(record.which_party_appears_stronger_in_the_area || "");
          }
        }
      } catch (err) {
        console.log("Fetch error:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [locationData]);

  // ✅ Handle Next button (Update if exists, else Create)
  const handleNext = async () => {
    if (!answer.trim()) {
      Alert.alert("Validation", "Please enter your answer before proceeding.");
      return;
    }

    setLoading(true);

    try {
      if (existingRecord) {
        // 🔹 Update existing record
        const res = await axios.post(`${API_BASE}/update`, {
          loc_id: locationData.LOC_ID,
          researcher_mobile: locationData.Researcher_mobile,
          which_party_appears_stronger_in_the_area: answer,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
        });

        if (res.data.success) {
          Alert.alert("Success", "Record updated successfully.");
        }
      } else {
        // 🔹 Create new record
        const res = await axios.post(`${API_BASE}`, {
          loc_id: locationData.LOC_ID,
          researcher_mobile: locationData.Researcher_mobile,
          which_party_appears_stronger_in_the_area: answer,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
        });

        if (res.data.success) {
          Alert.alert("Success", "Record created successfully.");
        }
      }

      // Navigate to next question
      navigation.navigate("Question10");
    } catch (err) {
      console.log("Save error:", err.message);
      Alert.alert("Error", "Something went wrong while saving data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>
        Which party appears stronger in the area?
      </Text>

      <TextInput
        style={styles.textArea}
        placeholder="Type your answer here..."
        multiline
        numberOfLines={5}
        value={answer}
        onChangeText={setAnswer}
      />

      {loading ? (
        <ActivityIndicator size="large" color="#007bff" />
      ) : (
        <TouchableOpacity
          style={[styles.button, !answer.trim() && { backgroundColor: "#ccc" }]}
          onPress={handleNext}
          disabled={!answer.trim()}
        >
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>

      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  textArea: {
    height: 120,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    textAlignVertical: "top",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#007bff",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default Question9;
