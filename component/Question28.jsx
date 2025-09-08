//// ------- UI STRUCTURE --------////

// import React, { useState } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
// import { useNavigation } from "@react-navigation/native"

// const Question28 = () => {
//   const navigation = useNavigation();
//   const [forms, setForms] = useState([{ name: '', community: "", mobile: "" }]);

//   const addForm = () => {
//     setForms([...forms, { name: '', community: "", mobile: "" }]);
//   };

//   const removeForm = (index) => {
//     const updatedForms = forms.filter((_, i) => i !== index);
//     setForms(updatedForms);
//   };

//   const handleNext = () => {
//     navigation.navigate("Dashboard");
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.question}>
//         Contact person for additional information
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
//             placeholder="Name of the person"
//             placeholderTextColor="black"
//             value={form.name}
//             onChangeText={(text) => {
//               const updatedForms = [...forms];
//               updatedForms[index].name = text;
//               setForms(updatedForms);
//             }}
//           />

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
//             placeholder="Mobile"
//             placeholderTextColor="black"
//             value={form.mobile}
//             keyboardType="phone-pad"
//             onChangeText={(text) => {
//               const updatedForms = [...forms];
//               updatedForms[index].mobile = text;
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
//   question: { fontSize: 16, fontWeight: "600", marginBottom: 12, textAlign: 'center' },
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

// export default Question28;








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { LocationContext } from "../context/LocationContext";

// const Question28 = () => {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);

//   const [forms, setForms] = useState([{ name: "", community: "", mobile: "" }]);
//   const [hasExistingData, setHasExistingData] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion28";

//   // Fetch existing data
//   useEffect(() => {
//     if (locationData.Researcher_mobile && locationData.LOC_ID) {
//       fetchExistingData();
//     }
//   }, [locationData.Researcher_mobile, locationData.LOC_ID]);

//   const fetchExistingData = async () => {
//     try {
//       setIsLoading(true);
//       const res = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);

//       if (res.data.success && res.data.data.length > 0) {
//         const currentRecords = res.data.data.filter(r => r.loc_id === locationData.LOC_ID);
//         if (currentRecords.length > 0) {
//           setHasExistingData(true);
//           const allForms = [];

//           currentRecords.forEach(record => {
//             const names = record.name_of_the_person?.split(",").map(x => x.trim()) || [""];
//             const communities = record.community?.split(",").map(x => x.trim()) || [""];
//             const mobiles = record.mobile?.split(",").map(x => x.trim()) || [""];

//             const max = Math.max(names.length, communities.length, mobiles.length);
//             for (let i = 0; i < max; i++) {
//               allForms.push({
//                 name: names[i] || "",
//                 community: communities[i] || "",
//                 mobile: mobiles[i] || ""
//               });
//             }
//           });

//           setForms(allForms);
//         }
//       }
//     } catch (err) {
//       console.log("Fetch error:", err.response?.data || err.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const addForm = () => setForms([...forms, { name: "", community: "", mobile: "" }]);
//   const removeForm = (i) => setForms(forms.filter((_, idx) => idx !== i).length ? forms.filter((_, idx) => idx !== i) : [{ name: "", community: "", mobile: "" }]);
//   const updateFormField = (i, field, val) => {
//     const copy = [...forms];
//     copy[i][field] = val;
//     setForms(copy);
//   };

//   const saveData = async () => {
//     if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
//       Alert.alert("Error", "Researcher mobile & Location ID required.");
//       return;
//     }

//     // Ensure all fields are mandatory
//     for (let i = 0; i < forms.length; i++) {
//       const f = forms[i];
//       if (!f.name.trim() || !f.community.trim() || !f.mobile.trim()) {
//         Alert.alert("Error", `Please fill all fields in Entry ${i + 1}.`);
//         return;
//       }

//       // Mobile number must be exactly 10 digits (numeric only)
//       const mobileRegex = /^[0-9]{10}$/;
//       if (!mobileRegex.test(f.mobile.trim())) {
//         Alert.alert("Error", `Please enter a valid 10-digit mobile number for Form ${i + 1}.`);
//         return;
//       }
//     }

//     setIsLoading(true);
//     try {
//       const names = forms.map(f => f.name.trim());
//       const communities = forms.map(f => f.community.trim());
//       const mobiles = forms.map(f => f.mobile.trim());

//       const payload = {
//         name_of_the_person: names.join(", "),
//         community: communities.join(", "),
//         mobile: mobiles.join(", "),
//         pc_name: locationData.PC_Name,
//         ac_name: locationData.AC_Name,
//         village_name: locationData.Village_Name,
//         loc_id: locationData.LOC_ID,
//         researcher_mobile: parseInt(locationData.Researcher_mobile)
//       };

//       const res = hasExistingData
//         ? await axios.post(`${API_BASE_URL}/update`, payload)
//         : await axios.post(API_BASE_URL, payload);

//       if (res.data.success) {
//         Alert.alert("Success", hasExistingData ? "Data updated" : "Data saved", [
//           { text: "OK", onPress: () => navigation.navigate("Dashboard") }
//         ]);
//       } else {
//         Alert.alert("Error", res.data.message || "Save failed");
//       }
//     } catch (err) {
//       console.error("Save error:", err.response?.data || err.message);
//       Alert.alert("Error", err.response?.data?.message || "Save failed");
//     } finally {
//       setIsLoading(false);
//     }
//   };


//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.question}>Contact person for additional information</Text>

//       {forms.map((f, i) => (
//         <View key={i} style={styles.formBox}>
//           <View style={styles.formHeader}>
//             <Text style={styles.formTitle}>Entry {i + 1}</Text>
//             {forms.length > 1 && (
//               <TouchableOpacity onPress={() => removeForm(i)}>
//                 <Text style={styles.closeBtn}>❌</Text>
//               </TouchableOpacity>
//             )}
//           </View>

//           <TextInput
//             style={styles.input}
//             placeholder="Name of the person"
//             value={f.name}
//             onChangeText={t => updateFormField(i, "name", t)}
//           />

//           <TextInput
//             style={styles.input}
//             placeholder="Community"
//             value={f.community}
//             onChangeText={t => updateFormField(i, "community", t)}
//           />

//           <TextInput
//             style={styles.input}
//             placeholder="Mobile"
//             keyboardType="numeric"
//             value={f.mobile}
//             onChangeText={t => updateFormField(i, "mobile", t)}
//           />
//         </View>
//       ))}

//       <TouchableOpacity style={styles.addBtn} onPress={addForm}>
//         <Text style={styles.addBtnText}>+ Add More</Text>
//       </TouchableOpacity>

//       <TouchableOpacity
//         style={[styles.nextBtn, isLoading && { backgroundColor: "#ccc" }]}
//         onPress={saveData}
//         disabled={isLoading}
//       >
//         <Text style={styles.nextBtnText}>{isLoading ? "Saving..." : "Next"}</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16, backgroundColor: "#fff" },
//   question: { fontSize: 16, fontWeight: "600", marginBottom: 12, textAlign: 'center' },
//   formBox: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 10, backgroundColor: "#f9f9f9" },
//   formHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
//   formTitle: { fontSize: 14, fontWeight: "bold" },
//   closeBtn: { fontSize: 18, color: "red" },
//   input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8, marginBottom: 8, color: "black" },
//   addBtn: { backgroundColor: "#007bff", padding: 12, borderRadius: 6, alignItems: "center", marginVertical: 10 },
//   addBtnText: { color: "#fff", fontSize: 16 },
//   nextBtn: { backgroundColor: "#28a745", padding: 12, borderRadius: 6, alignItems: "center", marginBottom: 40 },
//   nextBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
// });

// export default Question28;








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
import { getDB } from "../utils/Sqlite"; // ✅ reuse DB util

const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion28";

const Question28 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [forms, setForms] = useState([{ name: "", community: "", mobile: "" }]);
  const [hasExistingData, setHasExistingData] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // --- 1. Create local table ---
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question28 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        names TEXT,
        communities TEXT,
        mobiles TEXT,
        synced INTEGER
      );
    `);
  };

  // --- 2. Insert or Update (Upsert) ---
  const upsertLocalRecord = async (locId, researcherMobile, names, communities, mobiles, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question28 (id, loc_id, researcher_mobile, names, communities, mobiles, synced)
       VALUES (
         (SELECT id FROM tbl_question28 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?,?,?
       );`,
      [locId, researcherMobile, locId, researcherMobile, names, communities, mobiles, synced]
    );
  };

  // --- 3. Get cached record ---
  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question28 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  // --- 4. Sync unsynced records ---
  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question28 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        const payload = {
          name_of_the_person: record.names,
          community: record.communities,
          mobile: record.mobiles,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile),
        };
        await axios.post(API_BASE_URL, payload);
        await upsertLocalRecord(record.loc_id, record.researcher_mobile, record.names, record.communities, record.mobiles, 1);
        console.log("✅ Synced offline record:", record);
      } catch (err) {
        console.log("❌ Failed to sync record:", err.message);
      }
    }
  };

  // --- 5. Fetch existing data ---
  const fetchExistingData = async () => {
    try {
      setIsLoading(true);
      await createTable();

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        // First sync offline records
        await syncOfflineRecords();

        // Fetch from API
        const res = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);
        if (res.data.success && res.data.data.length > 0) {
          const currentRecords = res.data.data.filter(r => r.loc_id === locationData.LOC_ID);
          if (currentRecords.length > 0) {
            setHasExistingData(true);
            const record = currentRecords[0];

            const names = record.name_of_the_person?.split(",").map(x => x.trim()) || [""];
            const communities = record.community?.split(",").map(x => x.trim()) || [""];
            const mobiles = record.mobile?.split(",").map(x => x.trim()) || [""];

            const max = Math.max(names.length, communities.length, mobiles.length);
            const allForms = [];
            for (let i = 0; i < max; i++) {
              allForms.push({
                name: names[i] || "",
                community: communities[i] || "",
                mobile: mobiles[i] || "",
              });
            }
            setForms(allForms);

            // Cache in SQLite
            await upsertLocalRecord(
              locationData.LOC_ID,
              locationData.Researcher_mobile,
              record.name_of_the_person,
              record.community,
              record.mobile,
              1
            );
          }
        }
      } else {
        // Offline → load from cache
        const local = await getCachedRecord(locationData.LOC_ID, locationData.Researcher_mobile);
        if (local) {
          setHasExistingData(true);
          const names = local.names?.split(",") || [""];
          const communities = local.communities?.split(",") || [""];
          const mobiles = local.mobiles?.split(",") || [""];

          const max = Math.max(names.length, communities.length, mobiles.length);
          const allForms = [];
          for (let i = 0; i < max; i++) {
            allForms.push({
              name: names[i] || "",
              community: communities[i] || "",
              mobile: mobiles[i] || "",
            });
          }
          setForms(allForms);
        }
      }
    } catch (err) {
      console.log("Fetch error:", err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // --- 6. Save Data with offline-first ---
  const saveData = async () => {
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert("Error", "Researcher mobile & Location ID required.");
      return;
    }

    for (let i = 0; i < forms.length; i++) {
      const f = forms[i];
      if (!f.name.trim() || !f.community.trim() || !f.mobile.trim()) {
        Alert.alert("Error", `Please fill all fields in Entry ${i + 1}.`);
        return;
      }
      const mobileRegex = /^[0-9]{10}$/;
      if (!mobileRegex.test(f.mobile.trim())) {
        Alert.alert("Error", `Invalid 10-digit mobile number in Entry ${i + 1}.`);
        return;
      }
    }

    try {
      setIsLoading(true);
      const names = forms.map(f => f.name.trim()).join(", ");
      const communities = forms.map(f => f.community.trim()).join(", ");
      const mobiles = forms.map(f => f.mobile.trim()).join(", ");

      const payload = {
        name_of_the_person: names,
        community: communities,
        mobile: mobiles,
        pc_name: locationData.PC_Name,
        ac_name: locationData.AC_Name,
        village_name: locationData.Village_Name,
        loc_id: locationData.LOC_ID,
        researcher_mobile: parseInt(locationData.Researcher_mobile),
      };

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        if (hasExistingData) {
          await axios.post(`${API_BASE_URL}/update`, payload);
          Alert.alert("Success", "Data updated successfully!");
        } else {
          await axios.post(API_BASE_URL, payload);
          Alert.alert("Success", "Data saved successfully!");
        }
        await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, names, communities, mobiles, 1);
      } else {
        // Offline → just cache
        await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, names, communities, mobiles, 0);
        Alert.alert("Offline", "Data saved locally. It will sync when online.");
      }

      navigation.navigate("Dashboard");
    } catch (err) {
      console.error("Save error:", err.message);
      Alert.alert("Error", "Failed to save data.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (locationData.Researcher_mobile && locationData.LOC_ID) {
      fetchExistingData();
    }
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  // --- UI ---
  return (
    <ScrollView style={styles.container}>
      {isLoading && (
        <View style={{ alignItems: "center", marginVertical: 10 }}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={{ color: "#007AFF", marginTop: 5 }}>
            {hasExistingData ? "Updating..." : "Saving..."}
          </Text>
        </View>
      )}

      <Text style={styles.question}>Contact person for additional information</Text>

      {forms.map((f, i) => (
        <View key={i} style={styles.formBox}>
          <View style={styles.formHeader}>
            <Text style={styles.formTitle}>Entry {i + 1}</Text>
            {forms.length > 1 && (
              <TouchableOpacity onPress={() => setForms(forms.filter((_, idx) => idx !== i))}>
                <Text style={styles.closeBtn}>❌</Text>
              </TouchableOpacity>
            )}
          </View>

          <TextInput
            style={styles.input}
            placeholder="Name of the person"
            placeholderTextColor="black"
            value={f.name}
            onChangeText={t => {
              const copy = [...forms];
              copy[i].name = t;
              setForms(copy);
            }}
          />
          <TextInput
            style={styles.input}
            placeholder="Community"
            placeholderTextColor="black"
            value={f.community}
            onChangeText={t => {
              const copy = [...forms];
              copy[i].community = t;
              setForms(copy);
            }}
          />
          <TextInput
            style={styles.input}
            placeholder="Mobile"
            placeholderTextColor="black"
            keyboardType="numeric"
            value={f.mobile}
            onChangeText={t => {
              const copy = [...forms];
              copy[i].mobile = t;
              setForms(copy);
            }}
          />
        </View>
      ))}

      <TouchableOpacity style={styles.addBtn} onPress={() => setForms([...forms, { name: "", community: "", mobile: "" }])}>
        <Text style={styles.addBtnText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.nextBtn, isLoading && { backgroundColor: "#ccc" }]} onPress={saveData} disabled={isLoading}>
        <Text style={styles.nextBtnText}>{isLoading ? "Saving..." : hasExistingData ? "Update & Next" : "Save & Next"}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  question: { fontSize: 16, fontWeight: "600", marginBottom: 12, textAlign: "center" },
  formBox: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 10, backgroundColor: "#f9f9f9" },
  formHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  formTitle: { fontSize: 14, fontWeight: "bold" },
  closeBtn: { fontSize: 18, color: "red" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8, marginBottom: 8, color: "black" },
  addBtn: { backgroundColor: "#007bff", padding: 12, borderRadius: 6, alignItems: "center", marginVertical: 10 },
  addBtnText: { color: "#fff", fontSize: 16 },
  nextBtn: { backgroundColor: "#28a745", padding: 12, borderRadius: 6, alignItems: "center", marginBottom: 40 },
  nextBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});

export default Question28;
