//// ------- UI STRUCTURE --------////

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








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from "react";
// import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { LocationContext } from "../context/LocationContext"; // Update the path

// const API_BASE_URL = "https://aslocality.pollfirst.in"; // Replace with your actual API base URL

// export default function Question5() {
//   const navigation = useNavigation();
//   const { locationData, updateLocationData } = useContext(LocationContext);
  
//   const [selected, setSelected] = useState(null);
//   const [existingRecord, setExistingRecord] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isSaving, setIsSaving] = useState(false);

//   // Fetch existing data when component mounts
//   useEffect(() => {
//     fetchExistingData();
//   }, []);

//   const fetchExistingData = async () => {
//     if (!locationData.Researcher_mobile) {
//       console.log("No researcher mobile found");
//       setIsLoading(false);
//       return;
//     }

//     try {
//       const response = await axios.get(
//         `${API_BASE_URL}/api/AsQuestion5/by-researcher/${locationData.Researcher_mobile}`
//       );

//       if (response.data.success && response.data.data.length > 0) {
//         // Find record matching current LOC_ID if multiple records exist
//         const matchingRecord = response.data.data.find(
//           record => record.loc_id === locationData.LOC_ID
//         );
        
//         if (matchingRecord) {
//           setExistingRecord(matchingRecord);
//           // Pre-populate the selected option if data exists
//           if (matchingRecord.type_of_area) {
//             setSelected(matchingRecord.type_of_area);
//           }
//           console.log("Existing record found:", matchingRecord);
//         }
//       }
//     } catch (error) {
//       if (error.response?.status === 404) {
//         // console.log("No existing records found - will create new record");
//       } else {
//         // console.error("Error fetching existing data:", error);
//         Alert.alert("Error", "Failed to fetch existing data");
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const createRecord = async () => {
//     try {
//       const payload = {
//         type_of_area: selected,
//         pc_name: locationData.PC_Name,
//         ac_name: locationData.AC_Name,
//         village_name: locationData.Village_Name,
//         loc_id: locationData.LOC_ID,
//         researcher_mobile: parseInt(locationData.Researcher_mobile)
//       };

//       const response = await axios.post(
//         `${API_BASE_URL}/api/AsQuestion5`,
//         payload
//       );

//       if (response.data.success) {
//         console.log("Record created successfully:", response.data.data);
//         // Update context with the new data
//         updateLocationData({
//           Type_of_Area: selected
//         });
//         return true;
//       } else {
//         throw new Error(response.data.message);
//       }
//     } catch (error) {
//       console.error("Error creating record:", error);
//       Alert.alert("Error", error.response?.data?.message || "Failed to create record");
//       return false;
//     }
//   };

//   const updateRecord = async () => {
//     try {
//       const payload = {
//         type_of_area: selected,
//         pc_name: locationData.PC_Name,
//         ac_name: locationData.AC_Name,
//         village_name: locationData.Village_Name,
//         loc_id: locationData.LOC_ID,
//         researcher_mobile: parseInt(locationData.Researcher_mobile)
//       };

//       const response = await axios.post(
//         `${API_BASE_URL}/api/AsQuestion5/update`,
//         payload
//       );

//       if (response.data.success) {
//         console.log("Record updated successfully:", response.data.data);
//         // Update context with the updated data
//         updateLocationData({
//           Type_of_Area: selected
//         });
//         return true;
//       } else {
//         throw new Error(response.data.message);
//       }
//     } catch (error) {
//       console.error("Error updating record:", error);
//       Alert.alert("Error", error.response?.data?.message || "Failed to update record");
//       return false;
//     }
//   };

//   const handleSelect = (option) => {
//     setSelected(option);
//   };

//   const handleNext = async () => {
//     if (!selected) {
//       Alert.alert("Selection Required", "Please select a type of area");
//       return;
//     }

//     // Validate required context data
//     if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
//       Alert.alert("Error", "Missing required researcher mobile or location ID");
//       return;
//     }

//     setIsSaving(true);

//     try {
//       let success = false;
      
//       if (existingRecord) {
//         // Update existing record
//         success = await updateRecord();
//       } else {
//         // Create new record
//         success = await createRecord();
//       }

//       if (success) {
//         navigation.navigate("Question6");
//       }
//     } catch (error) {
//       console.error("Error in handleNext:", error);
//       Alert.alert("Error", "An unexpected error occurred");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const isButtonDisabled = !selected || isLoading || isSaving;

//   return (
//     <View style={styles.container}>
//       {/* Question */}
//       <Text style={styles.question}>Type of Area?</Text>

//       {/* Loading indicator */}
//       {isLoading && (
//         <Text style={styles.loadingText}>Loading existing data...</Text>
//       )}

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
//             disabled={isLoading}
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

//       {/* Show update/create info */}
//       {/* {!isLoading && (
//         <Text style={styles.infoText}>
//           {existingRecord 
//             ? "Existing data found - will update record" 
//             : "No existing data - will create new record"}
//         </Text>
//       )} */}

//       {/* Next Button */}
//       <TouchableOpacity
//         style={[styles.nextButton, isButtonDisabled && styles.disabledButton]}
//         onPress={handleNext}
//         disabled={isButtonDisabled}
//       >
//         <Text style={styles.nextButtonText}>
//           {isSaving ? "Saving..." : "Next"}
//         </Text>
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
//   loadingText: {
//     fontSize: 14,
//     color: "#666",
//     marginBottom: 15,
//     fontStyle: "italic",
//   },
//   infoText: {
//     fontSize: 12,
//     color: "#666",
//     marginBottom: 15,
//     textAlign: "center",
//     fontStyle: "italic",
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







// ------ CODE WITH OFFLINE LOGIC --------//////

import React, { useState, useEffect, useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import { LocationContext } from "../context/LocationContext";
import { getDB } from "../utils/Sqlite"; // ✅ reuse SQLite utility

const API_BASE_URL = "https://aslocality.pollfirst.in";

export default function Question5() {
  const navigation = useNavigation();
  const { locationData, updateLocationData } = useContext(LocationContext);

  const [selected, setSelected] = useState(null);
  const [existingRecord, setExistingRecord] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // --- SQLite helpers ---
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question5 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        type_of_area TEXT,
        synced INTEGER
      );
    `);
  };

  const upsertLocalRecord = async (locId, researcherMobile, typeOfArea, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question5 (id, loc_id, researcher_mobile, type_of_area, synced)
       VALUES (
         (SELECT id FROM tbl_question5 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?
       );`,
      [locId, researcherMobile, locId, researcherMobile, typeOfArea, synced]
    );
  };

  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question5 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question5 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        await createRecord({
          type_of_area: record.type_of_area,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: record.researcher_mobile,
        });
        await upsertLocalRecord(record.loc_id, record.researcher_mobile, record.type_of_area, 1);
        console.log("Synced offline record:", record);
      } catch (err) {
        console.log("Failed to sync record:", err);
      }
    }
  };

  // --- API calls ---
  const createRecord = async (payload) => {
    const response = await axios.post(`${API_BASE_URL}/api/AsQuestion5`, payload);
    return response.data;
  };

  const updateRecord = async (payload) => {
    const response = await axios.post(`${API_BASE_URL}/api/AsQuestion5/update`, payload);
    return response.data;
  };

  // --- Load existing record ---
  const fetchExistingData = async () => {
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      setIsLoading(false);
      return;
    }

    try {
      await createTable();
      const net = await NetInfo.fetch();

      if (net.isConnected) {
        // First sync offline records
        await syncOfflineRecords();

        const response = await axios.get(
          `${API_BASE_URL}/api/AsQuestion5/by-researcher/${locationData.Researcher_mobile}`
        );

        if (response.data.success && response.data.data.length > 0) {
          const matchingRecord = response.data.data.find(
            (record) => record.loc_id === locationData.LOC_ID
          );
          if (matchingRecord) {
            setExistingRecord(matchingRecord);
            if (matchingRecord.type_of_area) {
              setSelected(matchingRecord.type_of_area);
            }
            await upsertLocalRecord(
              locationData.LOC_ID,
              locationData.Researcher_mobile,
              matchingRecord.type_of_area,
              1
            );
          }
        }
      } else {
        // offline → load cached
        const local = await getCachedRecord(locationData.LOC_ID, locationData.Researcher_mobile);
        if (local) {
          setExistingRecord(local);
          setSelected(local.type_of_area);
        }
      }
    } catch (error) {
      console.error("Error fetching existing data:", error);
      Alert.alert("Error", "Failed to fetch existing data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchExistingData();
  }, []);

  // --- Save ---
  const handleNext = async () => {
    if (!selected) {
      Alert.alert("Selection Required", "Please select a type of area");
      return;
    }
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert("Error", "Missing researcher mobile or location ID");
      return;
    }

    setIsSaving(true);

    const payload = {
      type_of_area: selected,
      pc_name: locationData.PC_Name,
      ac_name: locationData.AC_Name,
      village_name: locationData.Village_Name,
      loc_id: locationData.LOC_ID,
      researcher_mobile: locationData.Researcher_mobile,
    };

    try {
      const net = await NetInfo.fetch();
      if (net.isConnected) {
        if (existingRecord) {
          await updateRecord(payload);
        } else {
          await createRecord(payload);
        }
        await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, selected, 1);
      } else {
        // offline → save locally only
        await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, selected, 0);
        Alert.alert("Offline", "Data saved locally and will sync when online.");
      }

      updateLocationData({ Type_of_Area: selected });
      navigation.navigate("Question6");
    } catch (error) {
      console.error("Error saving:", error);
      Alert.alert("Error", "Failed to save data");
    } finally {
      setIsSaving(false);
    }
  };

  const isButtonDisabled = !selected || isLoading || isSaving;

  return (
    <View style={styles.container}>
      <Text style={styles.question}>Type of Area?</Text>

      {isLoading && <Text style={styles.loadingText}>Loading existing data...</Text>}

      <View style={styles.optionsRow}>
        {["Urban", "Small Town", "Rural"].map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.optionBox,
              selected === option && styles.optionBoxSelected,
            ]}
            onPress={() => setSelected(option)}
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
  container: { flex: 1, backgroundColor: "#fff", justifyContent: "center", alignItems: "center", padding: 20 },
  question: { fontSize: 20, fontWeight: "bold", marginBottom: 25, color: "#333" },
  loadingText: { fontSize: 14, color: "#666", marginBottom: 15, fontStyle: "italic" },
  optionsRow: { flexDirection: "row", justifyContent: "space-around", width: "100%", marginBottom: 30 },
  optionBox: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10, borderWidth: 2, borderColor: "#ccc", backgroundColor: "#bab3e0ff" },
  optionBoxSelected: { backgroundColor: "#007bff", borderColor: "#007bff" },
  optionText: { fontSize: 16, color: "black", fontWeight: "500" },
  optionTextSelected: { color: "#fff", fontWeight: "600" },
  nextButton: { backgroundColor: "#007AFF", paddingVertical: 14, paddingHorizontal: 40, borderRadius: 10 },
  nextButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  disabledButton: { backgroundColor: "#ccc" },
});
