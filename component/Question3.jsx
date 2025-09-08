//// ------- UI STRUCTURE --------////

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








//// ------- MAIN CODE ------- ////

// import React, { useState, useContext, useEffect } from "react";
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
// import { LocationContext } from "../context/LocationContext"; // adjust path if needed

// const API_BASE = "https://aslocality.pollfirst.in/api/AsQuestion3"; // backend URL

// const Question3 = () => {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);
//   const [loading, setLoading] = useState(false);
//   const [panchayatWard, setPanchayatWard] = useState("");
//   const [isExisting, setIsExisting] = useState(false); // 🔹 track whether record already exists

//   // 🔹 Auto-fetch record on screen load
//   useEffect(() => {
//     const fetchRecord = async () => {
//       if (!locationData.Researcher_mobile) return;

//       try {
//         setLoading(true);
//         const response = await axios.get(
//           `${API_BASE}/by-researcher/${locationData.Researcher_mobile}`
//         );

//         if (response.data.success) {
//           // Find record matching current loc_id
//           const record = response.data.data.find(
//             (item) => item.loc_id === locationData.LOC_ID
//           );

//           if (record) {
//             setPanchayatWard(record.panchayat_ward || "");
//             setIsExisting(true); // record exists
//           }
//         }
//       } catch (error) {
//         // console.error("Fetch error:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchRecord();
//   }, [locationData]);

//   // 🔹 Handle Next (create if new, update if exists)
//   const handleNext = async () => {
//     if (!locationData.LOC_ID || !locationData.Researcher_mobile) {
//       Alert.alert("Error", "Researcher mobile and Loc Id are required.");
//       return;
//     }

//     if (!panchayatWard.trim()) {   // check if empty
//       Alert.alert("Validation", "Please enter Panchayat / Ward before continuing.");
//       return;
//     }


//     try {
//       setLoading(true);

//       if (isExisting) {
//         // Update existing record
//         const response = await axios.post(`${API_BASE}/update`, {
//           loc_id: locationData.LOC_ID,
//           researcher_mobile: Number(locationData.Researcher_mobile),
//           panchayat_ward: panchayatWard,
//         });

//         if (response.data.success) {
//           Alert.alert("Updated", "Record updated successfully!");
//         } else {
//           Alert.alert("Error", response.data.message || "Failed to update.");
//         }
//       } else {
//         // Create new record
//         const response = await axios.post(`${API_BASE}`, {
//           panchayat_ward: panchayatWard,
//           pc_name: locationData.PC_Name,
//           ac_name: locationData.AC_Name,
//           village_name: locationData.Village_Name,
//           loc_id: locationData.LOC_ID,
//           researcher_mobile: Number(locationData.Researcher_mobile),
//         });

//         if (response.data.success) {
//           Alert.alert("Created", "Record created successfully!");
//           setIsExisting(true); // mark as existing now
//         } else {
//           Alert.alert("Error", response.data.message || "Failed to create.");
//         }
//       }

//       navigation.navigate("Question4"); // go to next screen
//     } catch (error) {
//       console.error(error);
//       Alert.alert("Error", "Something went wrong.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       {/* Loader */}
//       {loading && (
//         <ActivityIndicator size="large" color="#007AFF" style={styles.loader} />
//       )}

//       {/* Question */}
//       <Text style={styles.questionText}>Panchayat / Ward</Text>

//       {/* Input */}
//       <TextInput
//         style={styles.input}
//         placeholder="Enter Panchayat / Ward"
//         placeholderTextColor="black"
//         value={panchayatWard}
//         onChangeText={setPanchayatWard}
//       />

//       {/* Next Button (Create or Update automatically) */}
//       <TouchableOpacity
//         style={[
//           styles.button,
//           styles.nextButton,
//           !panchayatWard.trim() && styles.disabledButton, // apply disabled style
//         ]}
//         onPress={handleNext}
//         disabled={!panchayatWard.trim()} // ✅ disable button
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
//     backgroundColor: "#fff",
//     justifyContent: "center",
//   },
//   disabledButton: {
//   backgroundColor: "#aaa", // greyed out when disabled
// },
//   loader: {
//     marginBottom: 20,
//   },
//   questionText: {
//     fontSize: 18,
//     fontWeight: "bold",
//     marginBottom: 15,
//     color: "#333",
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//     marginBottom: 30,
//     color: "black",
//   },
//   button: {
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: "center",
//     marginBottom: 10,
//   },
//   nextButton: {
//     backgroundColor: "#007bff",
//   },
//   buttonText: {
//     color: "#fff",
//     fontWeight: "600",
//     fontSize: 16,
//   },
// });

// export default Question3;









// ------ CODE WITH OFFLINE LOGIC --------//////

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
import NetInfo from "@react-native-community/netinfo";
import { LocationContext } from "../context/LocationContext";
import { getDB } from "../utils/Sqlite"; // ✅ reuse DB util

const API_BASE = "https://aslocality.pollfirst.in/api/AsQuestion3"; 

const Question3 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);
  const [loading, setLoading] = useState(false);
  const [panchayatWard, setPanchayatWard] = useState("");
  const [isExisting, setIsExisting] = useState(false);

  // ✅ 1. Create table
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question3 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        panchayat_ward TEXT,
        synced INTEGER
      );
    `);
  };

  // ✅ 2. Upsert into local DB
  const upsertLocalRecord = async (locId, researcherMobile, panchayatWard, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question3 (id, loc_id, researcher_mobile, panchayat_ward, synced)
       VALUES (
         (SELECT id FROM tbl_question3 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?
       );`,
      [locId, researcherMobile, locId, researcherMobile, panchayatWard, synced]
    );
  };

  // ✅ 3. Get cached record
  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question3 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  // ✅ 4. Sync unsynced when online
  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question3 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        await createRecordOnline({
          panchayat_ward: record.panchayat_ward,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: record.researcher_mobile,
        });
        await upsertLocalRecord(record.loc_id, record.researcher_mobile, record.panchayat_ward, 1);
        console.log("Synced offline record:", record);
      } catch (err) {
        console.log("Failed to sync record:", err);
      }
    }
  };

  // ✅ 5. API wrappers
  const createRecordOnline = async (data) => {
    const res = await axios.post(`${API_BASE}`, data);
    return res.data;
  };

  const updateRecordOnline = async (data) => {
    const res = await axios.post(`${API_BASE}/update`, data);
    return res.data;
  };

  // ✅ 6. Fetch record (online → API, offline → SQLite)
  useEffect(() => {
    const fetchRecord = async () => {
      if (!locationData.Researcher_mobile || !locationData.LOC_ID) return;

      try {
        setLoading(true);
        await createTable();

        const net = await NetInfo.fetch();
        if (net.isConnected) {
          await syncOfflineRecords(); // first sync

          const response = await axios.get(
            `${API_BASE}/by-researcher/${locationData.Researcher_mobile}`
          );

          if (response.data.success) {
            const record = response.data.data.find(
              (item) => item.loc_id === locationData.LOC_ID
            );
            if (record) {
              setPanchayatWard(record.panchayat_ward || "");
              setIsExisting(true);
              await upsertLocalRecord(
                locationData.LOC_ID,
                locationData.Researcher_mobile,
                record.panchayat_ward,
                1
              );
            }
          }
        } else {
          const local = await getCachedRecord(
            locationData.LOC_ID,
            locationData.Researcher_mobile
          );
          if (local) {
            setPanchayatWard(local.panchayat_ward || "");
            setIsExisting(true);
          }
        }
      } catch (err) {
        console.log("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecord();
  }, [locationData]);

  // ✅ 7. Handle Save (with offline support)
  const handleNext = async () => {
    if (!locationData.LOC_ID || !locationData.Researcher_mobile) {
      Alert.alert("Error", "Researcher mobile and Loc Id are required.");
      return;
    }

    if (!panchayatWard.trim()) {
      Alert.alert("Validation", "Please enter Panchayat / Ward before continuing.");
      return;
    }

    try {
      setLoading(true);

      const recordData = {
        panchayat_ward: panchayatWard,
        pc_name: locationData.PC_Name,
        ac_name: locationData.AC_Name,
        village_name: locationData.Village_Name,
        loc_id: locationData.LOC_ID,
        researcher_mobile: Number(locationData.Researcher_mobile),
      };

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        if (isExisting) {
          const res = await updateRecordOnline(recordData);
          if (res.success) {
            Alert.alert("Updated", "Record updated successfully!");
          } else {
            Alert.alert("Error", res.message || "Failed to update.");
          }
        } else {
          const res = await createRecordOnline(recordData);
          if (res.success) {
            Alert.alert("Created", "Record created successfully!");
            setIsExisting(true);
          } else {
            Alert.alert("Error", res.message || "Failed to create.");
          }
        }
        await upsertLocalRecord(recordData.loc_id, recordData.researcher_mobile, recordData.panchayat_ward, 1);
      } else {
        await upsertLocalRecord(recordData.loc_id, recordData.researcher_mobile, recordData.panchayat_ward, 0);
        Alert.alert("Offline", "Data saved locally and will sync when online.");
      }

      navigation.navigate("Question4");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {loading && <ActivityIndicator size="large" color="#007AFF" style={styles.loader} />}

      <Text style={styles.questionText}>Panchayat / Ward</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Panchayat / Ward"
        placeholderTextColor="black"
        value={panchayatWard}
        onChangeText={setPanchayatWard}
      />

      <TouchableOpacity
        style={[
          styles.button,
          styles.nextButton,
          !panchayatWard.trim() && styles.disabledButton,
        ]}
        onPress={handleNext}
        disabled={!panchayatWard.trim()}
      >
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: "#fff", justifyContent: "center" },
  disabledButton: { backgroundColor: "#aaa" },
  loader: { marginBottom: 20 },
  questionText: { fontSize: 18, fontWeight: "bold", marginBottom: 15, color: "#333" },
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
  button: { paddingVertical: 12, borderRadius: 8, alignItems: "center", marginBottom: 10 },
  nextButton: { backgroundColor: "#007bff" },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});

export default Question3;
