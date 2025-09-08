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

// const Question18 = () => {
//   const navigation = useNavigation();
//   const [loading, setLoading] = useState(false);
//   const [answer, setAnswer] = useState("");

//   const handleNext = () => {
//     navigation.navigate("Question19");
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.label}>
//         Other important Communities in the Area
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

// export default Question18;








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
// import { LocationContext } from "../context/LocationContext"; //  import context

// const API_BASE = "https://aslocality.pollfirst.in/api/AsQuestion18";

// const Question18 = () => {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);

//   const [loading, setLoading] = useState(false);
//   const [answer, setAnswer] = useState("");
//   const [existingRecord, setExistingRecord] = useState(null);

//   // ✅ Fetch existing data when screen loads
//   useEffect(() => {
//     const fetchData = async () => {
//       if (!locationData.Researcher_mobile) return;

//       setLoading(true);
//       try {
//         const res = await axios.get(
//           `${API_BASE}/by-researcher/${locationData.Researcher_mobile}`
//         );

//         if (res.data.success && res.data.data.length > 0) {
//           const record = res.data.data.find(
//             (r) => r.loc_id === locationData.LOC_ID
//           );

//           if (record) {
//             setExistingRecord(record);
//             setAnswer(record.other_imp_communities_in_the_area || "");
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

//   // ✅ Handle Next button
//   const handleNext = async () => {
//     if (!answer.trim()) {
//       Alert.alert("Validation", "Please enter your answer before proceeding.");
//       return;
//     }

//     setLoading(true);

//     try {
//       if (existingRecord) {
//         // 🔹 Update existing record
//         const res = await axios.post(`${API_BASE}/update`, {
//           loc_id: locationData.LOC_ID,
//           researcher_mobile: locationData.Researcher_mobile,
//           other_imp_communities_in_the_area: answer,
//           pc_name: locationData.PC_Name,
//           ac_name: locationData.AC_Name,
//           village_name: locationData.Village_Name,
//         });

//         if (res.data.success) {
//           Alert.alert("Success", "Record updated successfully.");
//         }
//       } else {
//         // 🔹 Create new record
//         const res = await axios.post(`${API_BASE}`, {
//           loc_id: locationData.LOC_ID,
//           researcher_mobile: locationData.Researcher_mobile,
//           other_imp_communities_in_the_area: answer,
//           pc_name: locationData.PC_Name,
//           ac_name: locationData.AC_Name,
//           village_name: locationData.Village_Name,
//         });

//         if (res.data.success) {
//           Alert.alert("Success", "Record created successfully.");
//         }
//       }

//       // Navigate to next question
//       navigation.navigate("Question19");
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
//         Other important Communities in the Area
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

// export default Question18;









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

const API_BASE = "https://aslocality.pollfirst.in/api/AsQuestion18";

const Question18 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState("");
  const [existingRecord, setExistingRecord] = useState(null);

  // ✅ Create local SQLite table
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question18 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        answer TEXT,
        synced INTEGER
      );
    `);
  };

  // ✅ Insert/Update locally
  const upsertLocalRecord = async (locId, researcherMobile, answer, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question18 (id, loc_id, researcher_mobile, answer, synced)
       VALUES (
         (SELECT id FROM tbl_question18 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?
       );`,
      [locId, researcherMobile, locId, researcherMobile, answer, synced]
    );
  };

  // ✅ Get cached record
  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question18 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  // ✅ Sync unsynced local records when online
  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question18 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        await createNewRecord({
          locId: record.loc_id,
          researcherMobile: record.researcher_mobile,
          answer: record.answer,
          pcName: locationData.PC_Name,
          acName: locationData.AC_Name,
          villageName: locationData.Village_Name,
        });
        // ✅ mark as synced
        await upsertLocalRecord(record.loc_id, record.researcher_mobile, record.answer, 1);
        console.log("Synced offline record:", record);
      } catch (err) {
        console.log("Failed to sync record:", err.message);
      }
    }
  };

  // --- API functions ---
  const createNewRecord = async (recordData) => {
    const res = await axios.post(`${API_BASE}`, {
      loc_id: recordData.locId,
      researcher_mobile: parseInt(recordData.researcherMobile),
      other_imp_communities_in_the_area: recordData.answer,
      pc_name: recordData.pcName,
      ac_name: recordData.acName,
      village_name: recordData.villageName,
    });
    return res.data;
  };

  const updateExistingRecord = async (recordData) => {
    const res = await axios.post(`${API_BASE}/update`, {
      loc_id: recordData.locId,
      researcher_mobile: parseInt(recordData.researcherMobile),
      other_imp_communities_in_the_area: recordData.answer,
      pc_name: recordData.pcName,
      ac_name: recordData.acName,
      village_name: recordData.villageName,
    });
    return res.data;
  };

  // ✅ Check existing record
  const checkExistingRecord = async () => {
    try {
      setLoading(true);
      await createTable();

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        // 🔹 Sync unsynced local records first
        await syncOfflineRecords();

        // 🔹 Fetch from API
        const res = await axios.get(
          `${API_BASE}/by-researcher/${locationData.Researcher_mobile}`
        );

        if (res.data.success && res.data.data.length > 0) {
          const record = res.data.data.find(
            (r) => r.loc_id === locationData.LOC_ID
          );
          if (record) {
            setExistingRecord(record);
            setAnswer(record.other_imp_communities_in_the_area || "");
            // Cache to DB
            await upsertLocalRecord(
              locationData.LOC_ID,
              locationData.Researcher_mobile,
              record.other_imp_communities_in_the_area,
              1
            );
          }
        }
      } else {
        // 🔹 Offline → Load cached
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
      console.error("Error checking record:", err.message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Save data
  const saveData = async () => {
    if (!answer.trim()) {
      Alert.alert("Validation", "Please enter your answer before proceeding.");
      return false;
    }

    try {
      setLoading(true);
      const recordData = {
        locId: locationData.LOC_ID,
        researcherMobile: locationData.Researcher_mobile,
        answer: answer.trim(),
        pcName: locationData.PC_Name,
        acName: locationData.AC_Name,
        villageName: locationData.Village_Name,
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
        await upsertLocalRecord(recordData.locId, recordData.researcherMobile, recordData.answer, 1);
      } else {
        // 🔹 Offline → cache locally
        await upsertLocalRecord(recordData.locId, recordData.researcherMobile, recordData.answer, 0);
        Alert.alert("Offline", "Data saved locally and will sync when online.");
      }

      return true;
    } catch (err) {
      console.error("Error saving data:", err.message);
      Alert.alert("Error", "Something went wrong while saving data.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    const success = await saveData();
    if (success) {
      navigation.navigate("Question19");
    }
  };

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

      <Text style={styles.label}>Other important Communities in the Area</Text>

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
        style={[
          styles.button,
          (!answer.trim() || loading) && { backgroundColor: "#ccc" },
        ]}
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
  container: { flexGrow: 1, padding: 20, backgroundColor: "#fff" },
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
  label: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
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
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});

export default Question18;
