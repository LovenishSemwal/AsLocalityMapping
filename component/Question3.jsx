// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   ScrollView,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// const Question3 = () => {
//   const navigation = useNavigation();
//   const [loading, setLoading] = useState(false);
//   const [totalBooths, setTotalBooths] = useState('');

//   const handleNext = () => {
//     navigation.navigate('Question4');
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       {/* Loader */}
//       {loading && (
//         <ActivityIndicator size="large" color="#007AFF" style={styles.loader} />
//       )}

//       {/* Question */}
//       <Text style={styles.questionText}>
//         Panchayat/ Ward
//       </Text>

//       {/* Input */}
//       <TextInput
//         style={styles.input}
//         placeholder="Panchayat/ Ward"
//         placeholderTextColor="black"
//         keyboardType="numeric"
//         value={totalBooths}
//         onChangeText={setTotalBooths}
//       />

//       {/* Next Button */}
//       <TouchableOpacity
//         style={[styles.button, styles.nextButton]}
//         onPress={handleNext}
//       >
//         <Text style={styles.buttonText}>Next</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexGrow: 1,
//     padding: 20,
//     backgroundColor: '#fff',
//     justifyContent: 'center',
//   },
//   loader: {
//     marginBottom: 20,
//   },
//   questionText: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 15,
//     color: '#333',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//     marginBottom: 30,
//     color:"black"
//   },
//   button: {
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   nextButton: {
//     backgroundColor: '#007bff',
//   },
//   buttonText: {
//     color: '#fff',
//     fontWeight: '600',
//     fontSize: 16,
//   },
// });

// export default Question3;


import React, { useState, useContext, useEffect } from "react";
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
import { LocationContext } from "../context/LocationContext"; // adjust path if needed

const API_BASE = "https://aslocality.pollfirst.in/api/AsQuestion3"; // backend URL

const Question3 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);
  const [loading, setLoading] = useState(false);
  const [panchayatWard, setPanchayatWard] = useState("");
  const [isExisting, setIsExisting] = useState(false); // 🔹 track whether record already exists

  // 🔹 Auto-fetch record on screen load
  useEffect(() => {
    const fetchRecord = async () => {
      if (!locationData.Researcher_mobile) return;

      try {
        setLoading(true);
        const response = await axios.get(
          `${API_BASE}/by-researcher/${locationData.Researcher_mobile}`
        );

        if (response.data.success) {
          // Find record matching current loc_id
          const record = response.data.data.find(
            (item) => item.loc_id === locationData.LOC_ID
          );

          if (record) {
            setPanchayatWard(record.panchayat_ward || "");
            setIsExisting(true); // record exists
          }
        }
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecord();
  }, [locationData]);

  // 🔹 Handle Next (create if new, update if exists)
  const handleNext = async () => {
    if (!locationData.LOC_ID || !locationData.Researcher_mobile) {
      Alert.alert("Error", "Researcher mobile and Loc Id are required.");
      return;
    }

    if (!panchayatWard.trim()) {   // check if empty
      Alert.alert("Validation", "Please enter Panchayat / Ward before continuing.");
      return;
    }


    try {
      setLoading(true);

      if (isExisting) {
        // Update existing record
        const response = await axios.post(`${API_BASE}/update`, {
          loc_id: locationData.LOC_ID,
          researcher_mobile: Number(locationData.Researcher_mobile),
          panchayat_ward: panchayatWard,
        });

        if (response.data.success) {
          Alert.alert("Updated", "Record updated successfully!");
        } else {
          Alert.alert("Error", response.data.message || "Failed to update.");
        }
      } else {
        // Create new record
        const response = await axios.post(`${API_BASE}`, {
          panchayat_ward: panchayatWard,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: locationData.LOC_ID,
          researcher_mobile: Number(locationData.Researcher_mobile),
        });

        if (response.data.success) {
          Alert.alert("Created", "Record created successfully!");
          setIsExisting(true); // mark as existing now
        } else {
          Alert.alert("Error", response.data.message || "Failed to create.");
        }
      }

      navigation.navigate("Question4"); // go to next screen
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Loader */}
      {loading && (
        <ActivityIndicator size="large" color="#007AFF" style={styles.loader} />
      )}

      {/* Question */}
      <Text style={styles.questionText}>Panchayat / Ward</Text>

      {/* Input */}
      <TextInput
        style={styles.input}
        placeholder="Enter Panchayat / Ward"
        placeholderTextColor="black"
        value={panchayatWard}
        onChangeText={setPanchayatWard}
      />

      {/* Next Button (Create or Update automatically) */}
      <TouchableOpacity
        style={[
          styles.button,
          styles.nextButton,
          !panchayatWard.trim() && styles.disabledButton, // apply disabled style
        ]}
        onPress={handleNext}
        disabled={!panchayatWard.trim()} // ✅ disable button
      >
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  disabledButton: {
  backgroundColor: "#aaa", // greyed out when disabled
},
  loader: {
    marginBottom: 20,
  },
  questionText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 30,
    color: "black",
  },
  button: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  nextButton: {
    backgroundColor: "#007bff",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});

export default Question3;
