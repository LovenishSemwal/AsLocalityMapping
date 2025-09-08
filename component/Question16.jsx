//// ------- UI STRUCTURE --------////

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








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   StyleSheet,
//   Alert,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { LocationContext } from "../context/LocationContext"; 

// export default function Question16Screen() {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);

//   const [fields, setFields] = useState([{ value: "" }]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [hasExistingData, setHasExistingData] = useState(false);

//   const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion16";

//   // Fetch existing data
//   useEffect(() => {
//     if (locationData.Researcher_mobile) {
//       fetchExistingData();
//     }
//   }, [locationData.Researcher_mobile]);

//   const fetchExistingData = async () => {
//     try {
//       setIsLoading(true);
//       const response = await axios.get(
//         `${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`
//       );

//       if (response.data.success && response.data.data.length > 0) {
//         const currentLocationRecords = response.data.data.filter(
//           (record) => record.loc_id === locationData.LOC_ID
//         );

//         if (currentLocationRecords.length > 0) {
//           setHasExistingData(true);
//           const firstRecord = currentLocationRecords[0];

//           const needs = firstRecord.main_developmental_needs_of_the_people_of_the_area
//             ? firstRecord.main_developmental_needs_of_the_people_of_the_area
//               .split(",")
//               .map((n) => n.trim())
//             : [""];

//           setFields(needs.map((n) => ({ value: n })));
//         }
//       }
//     } catch (error) {
//       console.log(
//         "No existing data found:",
//         error.response?.data?.message || error.message
//       );
//       setHasExistingData(false);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const addField = () => {
//     setFields([...fields, { value: "" }]);
//   };

//   const handleChange = (text, index) => {
//     const newFields = [...fields];
//     newFields[index].value = text;
//     setFields(newFields);
//   };

//   const saveRecord = async (joinedNeeds, isUpdate) => {
//     const payload = {
//       main_developmental_needs_of_the_people_of_the_area: joinedNeeds,
//       pc_name: locationData.PC_Name,
//       ac_name: locationData.AC_Name,
//       village_name: locationData.Village_Name,
//       loc_id: locationData.LOC_ID,
//       researcher_mobile: parseInt(locationData.Researcher_mobile),
//     };

//     const url = isUpdate ? `${API_BASE_URL}/update` : API_BASE_URL;
//     const response = await axios.post(url, payload);
//     return response.data;
//   };

//   const handleNext = async () => {
//     if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
//       Alert.alert("Error", "Researcher mobile and Location ID are required.");
//       return;
//     }

//     const allFilled = fields.every((f) => f.value.trim() !== "");
//     if (!allFilled) {
//       Alert.alert("Error", "Please fill out all the developmental needs fields.");
//       return;
//     }

//     const validNeeds = fields.map((f) => f.value.trim());

//     setIsLoading(true);

//     try {
//       const joinedNeeds = validNeeds.join(", ");
//       const result = await saveRecord(joinedNeeds, hasExistingData);

//       if (result.success) {
//         Alert.alert(
//           "Success",
//           hasExistingData
//             ? "Data updated successfully!"
//             : "Data saved successfully!",
//           [{ text: "OK", onPress: () => navigation.navigate("Question17") }]
//         );
//       } else {
//         Alert.alert("Error", result.message || "Failed to save data.");
//       }
//     } catch (error) {
//       console.error("Error saving data:", error);
//       Alert.alert(
//         "Error",
//         error.response?.data?.message || "Failed to save data. Please try again."
//       );
//     } finally {
//       setIsLoading(false);
//     }
//   };


//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.label}>
//         Main Developmental Needs of the people of the area?
//       </Text>

//       {hasExistingData && (
//         <View style={styles.infoBox}>
//           <Text style={styles.infoText}>
//             ℹ️ Existing data found. All entries will be combined and saved as
//             one record.
//           </Text>
//         </View>
//       )}

//       {fields.map((field, index) => (
//         <TextInput
//           key={index}
//           style={styles.input}
//           placeholder={`Enter need ${index + 1}`}
//           placeholderTextColor="black"
//           value={field.value}
//           onChangeText={(text) => handleChange(text, index)}
//         />
//       ))}

//       <TouchableOpacity
//         style={styles.addButton}
//         onPress={addField}
//         disabled={isLoading}
//       >
//         <Text style={styles.addText}>+ Add More</Text>
//       </TouchableOpacity>

//       <TouchableOpacity
//         style={[styles.nextButton, isLoading && styles.disabledBtn]}
//         onPress={handleNext}
//         disabled={isLoading}
//       >
//         <Text style={styles.nextText}>
//           {isLoading ? "Saving..." : "Next"}
//         </Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { padding: 20 },
//   label: { fontSize: 16, fontWeight: "600", marginBottom: 15 },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 8,
//     padding: 10,
//     marginBottom: 10,
//     color: "black",
//   },
//   addButton: {
//     backgroundColor: "#eee",
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 20,
//     alignItems: "center",
//   },
//   addText: { fontSize: 14, fontWeight: "500", color: "black" },
//   nextButton: {
//     backgroundColor: "#007BFF",
//     padding: 15,
//     borderRadius: 8,
//     alignItems: "center",
//   },
//   nextText: { color: "#fff", fontSize: 16, fontWeight: "600" },
//   disabledBtn: { backgroundColor: "#ccc" },
//   infoBox: {
//     backgroundColor: "#e7f3ff",
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 12,
//     borderLeftWidth: 4,
//     borderLeftColor: "#007bff",
//   },
//   infoText: { fontSize: 14, color: "#0066cc" },
// });








////// ------ CODE WITH OFFLINE LOGIC --------//////

import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import { LocationContext } from "../context/LocationContext";
import { getDB } from "../utils/Sqlite"; // ✅ reuse SQLite util

export default function Question16Screen() {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [fields, setFields] = useState([{ value: "" }]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasExistingData, setHasExistingData] = useState(false);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion16";

  // --- SQLite Setup ---
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question16 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        needs TEXT,
        synced INTEGER
      );
    `);
  };

  const upsertLocalRecord = async (locId, researcherMobile, needs, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question16 (id, loc_id, researcher_mobile, needs, synced)
       VALUES (
         (SELECT id FROM tbl_question16 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?
       );`,
      [locId, researcherMobile, locId, researcherMobile, needs, synced]
    );
  };

  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question16 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question16 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        await createNewRecord({
          needs: record.needs,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: record.researcher_mobile,
        });
        await upsertLocalRecord(record.loc_id, record.researcher_mobile, record.needs, 1);
        console.log("Synced offline record:", record);
      } catch (err) {
        console.log("Failed to sync record:", err);
      }
    }
  };

  // --- API ---
  const createNewRecord = async (data) => {
    const response = await axios.post(API_BASE_URL, {
      main_developmental_needs_of_the_people_of_the_area: data.needs,
      pc_name: data.pc_name,
      ac_name: data.ac_name,
      village_name: data.village_name,
      loc_id: data.loc_id,
      researcher_mobile: parseInt(data.researcher_mobile),
    });
    return response.data;
  };

  const updateExistingRecord = async (data) => {
    const response = await axios.post(`${API_BASE_URL}/update`, {
      main_developmental_needs_of_the_people_of_the_area: data.needs,
      pc_name: data.pc_name,
      ac_name: data.ac_name,
      village_name: data.village_name,
      loc_id: data.loc_id,
      researcher_mobile: parseInt(data.researcher_mobile),
    });
    return response.data;
  };

  // --- Fetch Existing Data ---
  const fetchExistingData = async () => {
    try {
      setIsLoading(true);
      await createTable();

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        // Sync offline data first
        await syncOfflineRecords();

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

            // cache to SQLite
            await upsertLocalRecord(
              locationData.LOC_ID,
              locationData.Researcher_mobile,
              needs.join(", "),
              1
            );
          }
        }
      } else {
        // Offline → load from SQLite
        const local = await getCachedRecord(locationData.LOC_ID, locationData.Researcher_mobile);
        if (local) {
          setHasExistingData(true);
          const needs = local.needs ? local.needs.split(",").map((n) => n.trim()) : [""];
          setFields(needs.map((n) => ({ value: n })));
        }
      }
    } catch (error) {
      console.error("Error fetching existing record:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // --- Save Data ---
  const saveData = async () => {
    const allFilled = fields.every((f) => f.value.trim() !== "");
    if (!allFilled) {
      Alert.alert("Error", "Please fill out all the developmental needs fields.");
      return false;
    }

    const joinedNeeds = fields.map((f) => f.value.trim()).join(", ");
    const recordData = {
      needs: joinedNeeds,
      pc_name: locationData.PC_Name,
      ac_name: locationData.AC_Name,
      village_name: locationData.Village_Name,
      loc_id: locationData.LOC_ID,
      researcher_mobile: locationData.Researcher_mobile,
    };

    try {
      setIsLoading(true);
      const net = await NetInfo.fetch();

      if (net.isConnected) {
        if (hasExistingData) {
          await updateExistingRecord(recordData);
          Alert.alert("Success", "Data updated successfully!");
        } else {
          await createNewRecord(recordData);
          Alert.alert("Success", "Data saved successfully!");
        }
        await upsertLocalRecord(recordData.loc_id, recordData.researcher_mobile, recordData.needs, 1);
      } else {
        // Offline save
        await upsertLocalRecord(recordData.loc_id, recordData.researcher_mobile, recordData.needs, 0);
        Alert.alert("Offline", "Data saved locally and will sync when online.");
      }

      return true;
    } catch (error) {
      console.error("Error saving data:", error);
      Alert.alert("Error", "Failed to save data.");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = async () => {
    const success = await saveData();
    if (success) {
      navigation.navigate("Question17");
    }
  };

  // --- Effects ---
  useEffect(() => {
    if (locationData?.Researcher_mobile && locationData?.LOC_ID) {
      fetchExistingData();
    }
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  // --- UI ---
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>
        Main Developmental Needs of the people of the area?
      </Text>

      {hasExistingData && (
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            ℹ️ Existing data found. You can update it.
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
          onChangeText={(text) => {
            const newFields = [...fields];
            newFields[index].value = text;
            setFields(newFields);
          }}
          editable={!isLoading}
        />
      ))}

      <TouchableOpacity style={styles.addButton} onPress={() => setFields([...fields, { value: "" }])} disabled={isLoading}>
        <Text style={styles.addText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.nextButton, isLoading && styles.disabledBtn]}
        onPress={handleNext}
        disabled={isLoading}
      >
        <Text style={styles.nextText}>{isLoading ? "Saving..." : hasExistingData ? "Update & Next" : "Save & Next"}</Text>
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
