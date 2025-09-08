//// ------- UI STRUCTURE --------////

// import React, { useState } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
// import { useNavigation } from "@react-navigation/native"

// const Question11 = () => {
//   const navigation = useNavigation();
//   const [forms, setForms] = useState([{ community: "", voters: "" }]);

//   const addForm = () => {
//     setForms([...forms, { community: "", voters: "" }]);
//   };

//   const removeForm = (index) => {
//     const updatedForms = forms.filter((_, i) => i !== index);
//     setForms(updatedForms);
//   };

//   const handleNext = () => {
//     navigation.navigate("Question12");
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.question}>
//         Which community or social groups dominates the political equations in the area? {"\n"}
//         (besides the Sarpanch, Secretary, Panchayat members)
//       </Text>

//       {forms.map((form, index) => (
//         <View key={index} style={styles.formBox}>
//           <View style={styles.formHeader}>
//             <Text style={styles.formTitle}>Entry {index + 1}</Text>
//             <TouchableOpacity onPress={() => removeForm(index)}>
//               <Text style={styles.closeBtn}>❌</Text>
//             </TouchableOpacity>
//           </View>

//           <TextInput
//             style={styles.input}
//             placeholder="Community"
//             placeholderTextColor="black"
//             value={form.community}
//             onChangeText={(text) => {
//               const updatedForms = [...forms];
//               updatedForms[index].community = text;
//               setForms(updatedForms);
//             }}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Voters"
//             placeholderTextColor="black"
//             value={form.voters}
//             onChangeText={(text) => {
//               const updatedForms = [...forms];
//               updatedForms[index].voters = text;
//               setForms(updatedForms);
//             }}
//           />
//         </View>
//       ))}

//       <TouchableOpacity style={styles.addBtn} onPress={addForm}>
//         <Text style={styles.addBtnText}>+ Add More</Text>
//       </TouchableOpacity>

//       <TouchableOpacity
//         style={styles.nextBtn}
//         onPress={handleNext}
//       >
//         <Text style={styles.nextBtnText}>Next</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16, backgroundColor: "#fff" },
//   question: { fontSize: 16, fontWeight: "600", marginBottom: 12 },
//   formBox: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 10,
//     backgroundColor: "#f9f9f9",
//   },
//   formHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 8,
//   },
//   formTitle: { fontSize: 14, fontWeight: "bold" },
//   closeBtn: { fontSize: 18, color: "red" },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 6,
//     padding: 8,
//     marginBottom: 8,
//     color: "black"
//   },
//   addBtn: {
//     backgroundColor: "#007bff",
//     padding: 12,
//     borderRadius: 6,
//     alignItems: "center",
//     marginVertical: 10,
//   },
//   addBtnText: { color: "#fff", fontSize: 16 },
//   nextBtn: {
//     backgroundColor: "#28a745",
//     padding: 12,
//     borderRadius: 6,
//     alignItems: "center",
//     marginBottom: 20,
//   },
//   nextBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
// });

// export default Question11;








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { LocationContext } from "../context/LocationContext"; 

// const Question11 = () => {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);
//   const [forms, setForms] = useState([{ community: "", voters: "" }]);
//   const [existingRecords, setExistingRecords] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [hasExistingData, setHasExistingData] = useState(false);

//   // API Base URL - Update this to your backend URL
//   const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion11";

//   // Fetch existing data when component mounts
//   useEffect(() => {
//     if (locationData.Researcher_mobile) {
//       fetchExistingData();
//     }
//   }, [locationData.Researcher_mobile]);

//   const fetchExistingData = async () => {
//     try {
//       setIsLoading(true);
//       const response = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);

//       if (response.data.success && response.data.data.length > 0) {
//         // Filter records for current location
//         const currentLocationRecords = response.data.data.filter(
//           record => record.loc_id === locationData.LOC_ID
//         );

//         if (currentLocationRecords.length > 0) {
//           setExistingRecords(currentLocationRecords);
//           setHasExistingData(true);

//           const firstRecord = currentLocationRecords[0];


//           const communities = firstRecord.community ? firstRecord.community.split(',').map(c => c.trim()) : [''];

//           const voters = firstRecord.voters ? firstRecord.voters.split(',').map(v => v.trim()) : [''];

//           // Create forms based on the maximum length
//           const maxLength = Math.max(communities.length, voters.length, 1);
//           const formattedForms = [];

//           for (let i = 0; i < maxLength; i++) {
//             formattedForms.push({
//               community: communities[i] || "",
//               voters: voters[i] || ""
//             });
//           }

//           setForms(formattedForms);
//         }
//       }
//     } catch (error) {
//       console.log("No existing data found or error occurred:", error.response?.data?.message || error.message);
//       // Keep default empty form if no data found
//       setHasExistingData(false);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const addForm = () => {
//     setForms([...forms, { community: "", voters: "" }]);
//   };

//   const removeForm = (index) => {
//     const updatedForms = forms.filter((_, i) => i !== index);
//     setForms(updatedForms.length > 0 ? updatedForms : [{ community: "", voters: "" }]);
//   };

//   const createRecord = async (combinedData) => {
//     try {
//       const payload = {
//         community: combinedData.community,
//         voters: combinedData.voters,
//         pc_name: locationData.PC_Name,
//         ac_name: locationData.AC_Name,
//         village_name: locationData.Village_Name,
//         loc_id: locationData.LOC_ID,
//         researcher_mobile: parseInt(locationData.Researcher_mobile)
//       };

//       const response = await axios.post(API_BASE_URL, payload);
//       return response.data;
//     } catch (error) {
//       throw error;
//     }
//   };

//   const updateRecord = async (combinedData) => {
//     try {
//       const payload = {
//         community: combinedData.community,
//         voters: combinedData.voters,
//         pc_name: locationData.PC_Name,
//         ac_name: locationData.AC_Name,
//         village_name: locationData.Village_Name,
//         loc_id: locationData.LOC_ID,
//         researcher_mobile: parseInt(locationData.Researcher_mobile)
//       };

//       const response = await axios.post(`${API_BASE_URL}/update`, payload);
//       return response.data;
//     } catch (error) {
//       throw error;
//     }
//   };

//   const handleNext = async () => {
//     // Validate required fields
//     if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
//       Alert.alert("Error", "Researcher mobile and Location ID are required.");
//       return;
//     }

//     // Strict rule: every form must have BOTH fields filled
//     const incompleteForm = forms.find(
//       form => !form.community.trim() || !form.voters.trim()
//     );

//     if (incompleteForm) {
//       Alert.alert("Error", "Every entry must have both Community and Voters filled.");
//       return;
//     }

//     setIsLoading(true);

//     try {
//       // Since all are complete, just take them all
//       const communities = forms.map(f => f.community.trim());
//       const votersData = forms.map(f => f.voters.trim());

//       const combinedData = {
//         community: communities.join(", "),
//         voters: votersData.join(", ")
//       };

//       let result;
//       if (hasExistingData) {
//         result = await updateRecord(combinedData);
//       } else {
//         result = await createRecord(combinedData);
//       }

//       if (result.success) {
//         Alert.alert(
//           "Success",
//           hasExistingData
//             ? "Data updated successfully!"
//             : "Data saved successfully!",
//           [{ text: "OK", onPress: () => navigation.navigate("Question12") }]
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


//   const updateFormField = (index, field, value) => {
//     const updatedForms = [...forms];
//     updatedForms[index][field] = value;
//     setForms(updatedForms);
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.question}>
//         Which community or social groups dominates the political equations in the area? {"\n"}
//         (besides the Sarpanch, Secretary, Panchayat members)
//       </Text>

//       {hasExistingData && (
//         <View style={styles.infoContainer}>
//           <Text style={styles.infoText}>
//             ℹ️ Existing data found. All entries will be combined and saved as one record.
//           </Text>
//         </View>
//       )}

//       {isLoading && (
//         <View style={styles.loadingContainer}>
//           <Text style={styles.loadingText}>Loading...</Text>
//         </View>
//       )}

//       {forms.map((form, index) => (
//         <View key={index} style={styles.formBox}>
//           <View style={styles.formHeader}>
//             <Text style={styles.formTitle}>Entry {index + 1}</Text>
//             {forms.length > 1 && (
//               <TouchableOpacity onPress={() => removeForm(index)}>
//                 <Text style={styles.closeBtn}>❌</Text>
//               </TouchableOpacity>
//             )}
//           </View>

//           <TextInput
//             style={styles.input}
//             placeholder="Community"
//             placeholderTextColor="black"
//             value={form.community}
//             onChangeText={(text) => updateFormField(index, 'community', text)}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Voters"
//             placeholderTextColor="black"
//             value={form.voters}
//             onChangeText={(text) => updateFormField(index, 'voters', text)}
//           />
//         </View>
//       ))}

//       <TouchableOpacity style={styles.addBtn} onPress={addForm} disabled={isLoading}>
//         <Text style={styles.addBtnText}>+ Add More</Text>
//       </TouchableOpacity>

//       {/* Preview of combined data */}
//       {forms.some(form => form.community.trim() || form.voters.trim()) && (
//         <View style={styles.previewContainer}>
//           <Text style={styles.previewTitle}>Preview (how it will be saved):</Text>

//           <Text style={styles.previewText}>
//             Communities: {forms.filter(f => f.community.trim()).map(f => f.community.trim()).join(', ') || 'None'}
//           </Text>

//           <Text style={styles.previewText}>
//             Voters: {forms.filter(f => f.voters.trim()).map(f => f.voters.trim()).join(', ') || 'None'}
//           </Text>

//         </View>
//       )}

//       <TouchableOpacity
//         style={[styles.nextBtn, isLoading && styles.disabledBtn]}
//         onPress={handleNext}
//         disabled={isLoading}
//       >
//         <Text style={styles.nextBtnText}>
//           {isLoading ? "Saving..." : "Next"}
//         </Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16, backgroundColor: "#fff" },
//   question: { fontSize: 16, fontWeight: "600", marginBottom: 12 },
//   infoContainer: {
//     backgroundColor: "#e7f3ff",
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 12,
//     borderLeftWidth: 4,
//     borderLeftColor: "#007bff",
//   },
//   infoText: {
//     fontSize: 14,
//     color: "#0066cc",
//   },
//   loadingContainer: {
//     alignItems: "center",
//     padding: 10,
//   },
//   loadingText: {
//     fontSize: 16,
//     color: "#666",
//   },
//   formBox: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 10,
//     backgroundColor: "#f9f9f9",
//   },
//   formHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 8,
//   },
//   formTitle: { fontSize: 14, fontWeight: "bold" },
//   closeBtn: { fontSize: 18, color: "red" },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 6,
//     padding: 8,
//     marginBottom: 8,
//     color: "black"
//   },
//   previewContainer: {
//     backgroundColor: "#f0f8f0",
//     padding: 12,
//     borderRadius: 8,
//     marginVertical: 10,
//     borderLeftWidth: 4,
//     borderLeftColor: "#28a745",
//   },
//   previewTitle: {
//     fontSize: 14,
//     fontWeight: "bold",
//     marginBottom: 5,
//     color: "#155724",
//   },
//   previewText: {
//     fontSize: 13,
//     color: "#155724",
//     marginBottom: 2,
//   },
//   addBtn: {
//     backgroundColor: "#007bff",
//     padding: 12,
//     borderRadius: 6,
//     alignItems: "center",
//     marginVertical: 10,
//   },
//   addBtnText: { color: "#fff", fontSize: 16 },
//   nextBtn: {
//     backgroundColor: "#28a745",
//     padding: 12,
//     borderRadius: 6,
//     alignItems: "center",
//     marginBottom: 40,
//   },
//   disabledBtn: {
//     backgroundColor: "#ccc",
//   },
//   nextBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
// });

// export default Question11;








////// ------ CODE WITH OFFLINE LOGIC --------//////

import React, { useState, useEffect, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import { LocationContext } from "../context/LocationContext";
import { getDB } from "../utils/Sqlite"; // ✅ Reuse DB util

const Question11 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);
  const [forms, setForms] = useState([{ community: "", voters: "" }]);
  const [existingRecords, setExistingRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasExistingData, setHasExistingData] = useState(false);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion11";

  // --- SQLite Setup ---
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question11 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        community TEXT,
        voters TEXT,
        synced INTEGER
      );
    `);
  };

  const upsertLocalRecord = async (locId, researcherMobile, community, voters, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question11 (id, loc_id, researcher_mobile, community, voters, synced)
       VALUES (
         (SELECT id FROM tbl_question11 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?,?
       );`,
      [locId, researcherMobile, locId, researcherMobile, community, voters, synced]
    );
  };

  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question11 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question11 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        await createRecord({
          community: record.community,
          voters: record.voters,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: record.researcher_mobile,
        });
        await upsertLocalRecord(record.loc_id, record.researcher_mobile, record.community, record.voters, 1);
        console.log("Synced offline record:", record);
      } catch (err) {
        console.log("Failed to sync record:", err);
      }
    }
  };

  // --- API Functions ---
  const createRecord = async (payload) => {
    const response = await axios.post(API_BASE_URL, payload);
    return response.data;
  };

  const updateRecord = async (payload) => {
    const response = await axios.post(`${API_BASE_URL}/update`, payload);
    return response.data;
  };

  // --- Load Existing Data ---
  const fetchExistingData = async () => {
    try {
      setIsLoading(true);
      await createTable();

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        await syncOfflineRecords();

        const response = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);
        if (response.data.success && response.data.data.length > 0) {
          const currentLocationRecords = response.data.data.filter(
            (record) => record.loc_id === locationData.LOC_ID
          );

          if (currentLocationRecords.length > 0) {
            setExistingRecords(currentLocationRecords);
            setHasExistingData(true);

            const firstRecord = currentLocationRecords[0];
            const communities = firstRecord.community ? firstRecord.community.split(",").map((c) => c.trim()) : [""];
            const voters = firstRecord.voters ? firstRecord.voters.split(",").map((v) => v.trim()) : [""];

            const maxLength = Math.max(communities.length, voters.length, 1);
            const formattedForms = [];
            for (let i = 0; i < maxLength; i++) {
              formattedForms.push({
                community: communities[i] || "",
                voters: voters[i] || "",
              });
            }
            setForms(formattedForms);

            await upsertLocalRecord(
              locationData.LOC_ID,
              locationData.Researcher_mobile,
              firstRecord.community,
              firstRecord.voters,
              1
            );
          }
        }
      } else {
        const local = await getCachedRecord(locationData.LOC_ID, locationData.Researcher_mobile);
        if (local) {
          setHasExistingData(true);
          const communities = local.community ? local.community.split(",").map((c) => c.trim()) : [""];
          const voters = local.voters ? local.voters.split(",").map((v) => v.trim()) : [""];

          const maxLength = Math.max(communities.length, voters.length, 1);
          const formattedForms = [];
          for (let i = 0; i < maxLength; i++) {
            formattedForms.push({
              community: communities[i] || "",
              voters: voters[i] || "",
            });
          }
          setForms(formattedForms);
        }
      }
    } catch (error) {
      console.log("Error fetching data:", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (locationData.Researcher_mobile && locationData.LOC_ID) {
      fetchExistingData();
    }
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  // --- Save Logic ---
  const handleNext = async () => {
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert("Error", "Researcher mobile and Location ID are required.");
      return;
    }

    const incompleteForm = forms.find((form) => !form.community.trim() || !form.voters.trim());
    if (incompleteForm) {
      Alert.alert("Error", "Every entry must have both Community and Voters filled.");
      return;
    }

    setIsLoading(true);
    try {
      const communities = forms.map((f) => f.community.trim());
      const votersData = forms.map((f) => f.voters.trim());

      const combinedData = {
        community: communities.join(", "),
        voters: votersData.join(", "),
        pc_name: locationData.PC_Name,
        ac_name: locationData.AC_Name,
        village_name: locationData.Village_Name,
        loc_id: locationData.LOC_ID,
        researcher_mobile: parseInt(locationData.Researcher_mobile),
      };

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        let result;
        if (hasExistingData) {
          result = await updateRecord(combinedData);
        } else {
          result = await createRecord(combinedData);
        }

        if (result.success) {
          await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, combinedData.community, combinedData.voters, 1);
          Alert.alert("Success", hasExistingData ? "Data updated successfully!" : "Data saved successfully!", [
            { text: "OK", onPress: () => navigation.navigate("Question12") },
          ]);
        } else {
          Alert.alert("Error", result.message || "Failed to save data.");
        }
      } else {
        await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, combinedData.community, combinedData.voters, 0);
        Alert.alert("Offline", "Data saved locally and will sync when online.", [
          { text: "OK", onPress: () => navigation.navigate("Question12") },
        ]);
      }
    } catch (error) {
      console.error("Error saving data:", error.message);
      Alert.alert("Error", "Failed to save data. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // --- Form Helpers ---
  const addForm = () => setForms([...forms, { community: "", voters: "" }]);
  const removeForm = (index) => {
    const updatedForms = forms.filter((_, i) => i !== index);
    setForms(updatedForms.length > 0 ? updatedForms : [{ community: "", voters: "" }]);
  };
  const updateFormField = (index, field, value) => {
    const updatedForms = [...forms];
    updatedForms[index][field] = value;
    setForms(updatedForms);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.question}>
        Which community or social groups dominates the political equations in the area? {"\n"}
        (besides the Sarpanch, Secretary, Panchayat members)
      </Text>

      {hasExistingData && (
        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>ℹ️ Existing data found. All entries will be combined and saved as one record.</Text>
        </View>
      )}

      {isLoading && (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      )}

      {forms.map((form, index) => (
        <View key={index} style={styles.formBox}>
          <View style={styles.formHeader}>
            <Text style={styles.formTitle}>Entry {index + 1}</Text>
            {forms.length > 1 && (
              <TouchableOpacity onPress={() => removeForm(index)}>
                <Text style={styles.closeBtn}>❌</Text>
              </TouchableOpacity>
            )}
          </View>

          <TextInput
            style={styles.input}
            placeholder="Community"
            placeholderTextColor="black"
            value={form.community}
            onChangeText={(text) => updateFormField(index, "community", text)}
          />
          <TextInput
            style={styles.input}
            placeholder="Voters"
            placeholderTextColor="black"
            value={form.voters}
            onChangeText={(text) => updateFormField(index, "voters", text)}
          />
        </View>
      ))}

      <TouchableOpacity style={styles.addBtn} onPress={addForm} disabled={isLoading}>
        <Text style={styles.addBtnText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.nextBtn, isLoading && styles.disabledBtn]} onPress={handleNext} disabled={isLoading}>
        <Text style={styles.nextBtnText}>{isLoading ? "Saving..." : "Next"}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  question: { fontSize: 16, fontWeight: "600", marginBottom: 12 },
  infoContainer: {
    backgroundColor: "#e7f3ff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#007bff",
  },
  infoText: { fontSize: 14, color: "#0066cc" },
  loadingContainer: { alignItems: "center", padding: 10 },
  loadingText: { fontSize: 16, color: "#666" },
  formBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    backgroundColor: "#f9f9f9",
  },
  formHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  formTitle: { fontSize: 14, fontWeight: "bold" },
  closeBtn: { fontSize: 18, color: "red" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8, marginBottom: 8, color: "black" },
  addBtn: { backgroundColor: "#007bff", padding: 12, borderRadius: 6, alignItems: "center", marginVertical: 10 },
  addBtnText: { color: "#fff", fontSize: 16 },
  nextBtn: { backgroundColor: "#28a745", padding: 12, borderRadius: 6, alignItems: "center", marginBottom: 40 },
  disabledBtn: { backgroundColor: "#ccc" },
  nextBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});

export default Question11;
