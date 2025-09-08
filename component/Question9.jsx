//// ------- UI STRUCTURE --------////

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








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   ScrollView,
//   Alert,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { LocationContext } from "../context/LocationContext";

// const API_BASE = "https://aslocality.pollfirst.in/api/AsQuestion9"; // adjust if different

// const Question9 = () => {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);

//   const [loading, setLoading] = useState(false);
//   const [answer, setAnswer] = useState("");
//   const [existingRecord, setExistingRecord] = useState(null); // to check update/create

//   // Fetch existing data when screen loads
//   useEffect(() => {
//     const fetchData = async () => {
//       if (!locationData.Researcher_mobile) return;

//       setLoading(true);
//       try {
//         const res = await axios.get(
//           `${API_BASE}/by-researcher/${locationData.Researcher_mobile}`
//         );

//         if (res.data.success && res.data.data.length > 0) {
//           // filter by loc_id also, because API returns all records of that researcher
//           const record = res.data.data.find(
//             (r) => r.loc_id === locationData.LOC_ID
//           );

//           if (record) {
//             setExistingRecord(record);
//             setAnswer(record.which_party_appears_stronger_in_the_area || "");
//           }
//         }
//       } catch (err) {
//         console.log("Fetch error:", err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [locationData]);

//   //  Handle Next button (Update if exists, else Create)
//   const handleNext = async () => {
//     if (!answer.trim()) {
//       Alert.alert("Validation", "Please enter your answer before proceeding.");
//       return;
//     }

//     setLoading(true);

//     try {
//       if (existingRecord) {
//         // Update existing record
//         const res = await axios.post(`${API_BASE}/update`, {
//           loc_id: locationData.LOC_ID,
//           researcher_mobile: locationData.Researcher_mobile,
//           which_party_appears_stronger_in_the_area: answer,
//           pc_name: locationData.PC_Name,
//           ac_name: locationData.AC_Name,
//           village_name: locationData.Village_Name,
//         });

//         if (res.data.success) {
//           Alert.alert("Success", "Record updated successfully.");
//         }
//       } else {
//         // Create new record
//         const res = await axios.post(`${API_BASE}`, {
//           loc_id: locationData.LOC_ID,
//           researcher_mobile: locationData.Researcher_mobile,
//           which_party_appears_stronger_in_the_area: answer,
//           pc_name: locationData.PC_Name,
//           ac_name: locationData.AC_Name,
//           village_name: locationData.Village_Name,
//         });

//         if (res.data.success) {
//           Alert.alert("Success", "Record created successfully.");
//         }
//       }

//       // Navigate to next question
//       navigation.navigate("Question10");
//     } catch (err) {
//       console.log("Save error:", err.message);
//       Alert.alert("Error", "Something went wrong while saving data.");
//     } finally {
//       setLoading(false);
//     }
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
//         <TouchableOpacity
//           style={[styles.button, !answer.trim() && { backgroundColor: "#ccc" }]}
//           onPress={handleNext}
//           disabled={!answer.trim()}
//         >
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








////// ------ CODE WITH OFFLINE LOGIC --------//////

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
import NetInfo from "@react-native-community/netinfo";
import { LocationContext } from "../context/LocationContext"; 
import { getDB } from "../utils/Sqlite"; 

const API_BASE = "https://aslocality.pollfirst.in/api/AsQuestion9"; 

const Question9 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState("");
  const [existingRecord, setExistingRecord] = useState(null);

  //  Create table for offline storage
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question9 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        answer TEXT,
        synced INTEGER
      );
    `);
  };

  //  Insert or update local record
  const upsertLocalRecord = async (locId, researcherMobile, ans, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question9 (id, loc_id, researcher_mobile, answer, synced)
       VALUES (
         (SELECT id FROM tbl_question9 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?
       );`,
      [locId, researcherMobile, locId, researcherMobile, ans, synced]
    );
  };

  // Get cached record if exists
  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question9 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  // Sync unsynced local records when online
  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question9 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        await createNewRecord({
          loc_id: record.loc_id,
          researcher_mobile: record.researcher_mobile,
          which_party_appears_stronger_in_the_area: record.answer,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
        });
        await upsertLocalRecord(record.loc_id, record.researcher_mobile, record.answer, 1);
        console.log("Synced offline record:", record);
      } catch (err) {
        console.log("Failed to sync record:", err);
      }
    }
  };

  // --- API functions ---
  const createNewRecord = async (recordData) => {
    const res = await axios.post(`${API_BASE}`, recordData);
    return res.data;
  };

  const updateExistingRecord = async (recordData) => {
    const res = await axios.post(`${API_BASE}/update`, recordData);
    return res.data;
  };

  // Check for existing data (server first if online, else local cache)
  const checkExistingRecord = async () => {
    try {
      setLoading(true);
      await createTable();

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        // sync unsynced local records first
        await syncOfflineRecords();

        // then fetch from API
        const res = await axios.get(
          `${API_BASE}/by-researcher/${locationData.Researcher_mobile}`
        );

        if (res.data.success && res.data.data.length > 0) {
          const record = res.data.data.find(
            (r) => r.loc_id === locationData.LOC_ID
          );
          if (record) {
            setExistingRecord(record);
            setAnswer(record.which_party_appears_stronger_in_the_area || "");
            await upsertLocalRecord(
              locationData.LOC_ID,
              locationData.Researcher_mobile,
              record.which_party_appears_stronger_in_the_area,
              1
            );
          }
        }
      } else {
        // offline → load from local DB
        const local = await getCachedRecord(
          locationData.LOC_ID,
          locationData.Researcher_mobile
        );
        if (local) {
          setExistingRecord(local);
          setAnswer(local.answer || "");
        }
      }
    } catch (err) {
      console.log("Check record error:", err.message);
    } finally {
      setLoading(false);
    }
  };

  // Save with offline-first logic
  const saveData = async () => {
    if (!answer.trim()) {
      Alert.alert("Validation", "Please enter your answer before proceeding.");
      return false;
    }

    try {
      setLoading(true);

      const recordData = {
        loc_id: locationData.LOC_ID,
        researcher_mobile: locationData.Researcher_mobile,
        which_party_appears_stronger_in_the_area: answer.trim(),
        pc_name: locationData.PC_Name,
        ac_name: locationData.AC_Name,
        village_name: locationData.Village_Name,
      };

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        if (existingRecord) {
          await updateExistingRecord(recordData);
          Alert.alert("Success", "Record updated successfully.");
        } else {
          await createNewRecord(recordData);
          Alert.alert("Success", "Record created successfully.");
        }
        await upsertLocalRecord(recordData.loc_id, recordData.researcher_mobile, recordData.which_party_appears_stronger_in_the_area, 1);
      } else {
        await upsertLocalRecord(recordData.loc_id, recordData.researcher_mobile, recordData.which_party_appears_stronger_in_the_area, 0);
        Alert.alert("Offline", "Data saved locally. It will sync when online.");
      }

      return true;
    } catch (err) {
      console.log("Save error:", err.message);
      Alert.alert("Error", "Something went wrong while saving data.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Handle Next button
  const handleNext = async () => {
    const success = await saveData();
    if (success) {
      navigation.navigate("Question10");
    }
  };

  // fetch data on mount
  useEffect(() => {
    if (locationData?.Researcher_mobile && locationData?.LOC_ID) {
      checkExistingRecord();
    }
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {loading && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#007bff" />
          <Text style={styles.loadingText}>
            {existingRecord ? "Updating..." : "Saving..."}
          </Text>
        </View>
      )}

      {existingRecord && (
        <View style={styles.statusContainer}>
          <Text style={styles.statusText}>✓ Existing data found - You can update it</Text>
        </View>
      )}

      <Text style={styles.label}>
        Which party appears stronger in the area?
      </Text>

      <TextInput
        style={styles.textArea}
        placeholder="Type your answer here..."
        placeholderTextColor="black"
        multiline
        numberOfLines={5}
        value={answer}
        onChangeText={setAnswer}
        editable={!loading}
      />

      <TouchableOpacity
        style={[styles.button, (!answer.trim() || loading) && { backgroundColor: "#ccc" }]}
        onPress={handleNext}
        disabled={!answer.trim() || loading}
      >
        <Text style={styles.buttonText}>
          {existingRecord ? "Update & Next" : "Save & Next"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  loaderContainer: { alignItems: "center", marginBottom: 20 },
  loadingText: { marginTop: 10, color: "#007bff", fontSize: 14 },
  statusContainer: {
    backgroundColor: "#d4edda",
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: "#28a745",
  },
  statusText: { color: "#155724", fontSize: 14, fontWeight: "500" },
  label: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  textArea: {
    height: 120,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    textAlignVertical: "top",
    marginBottom: 20,
    color: "black",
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
