//// ------- UI STRUCTURE --------////

// import React, { useState } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
// import { useNavigation } from "@react-navigation/native"

// const Question12 = () => {
//   const navigation = useNavigation();
//   const [forms, setForms] = useState([{ name: "", community: "", mobile: "", leaning: "" }]);

//   const addForm = () => {
//     setForms([...forms, { name: "", community: "", mobile: "", leaning: "" }]);
//   };

//   const removeForm = (index) => {
//     const updatedForms = forms.filter((_, i) => i !== index);
//     setForms(updatedForms);
//   };

//   const handleNext = () => {
//     navigation.navigate("Question13");
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.question}>
//         Important local groups and political people who impact the election in the area? (By Rank)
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
//             placeholder="Name of the Group Leader"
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
//             onChangeText={(text) => {
//               const updatedForms = [...forms];
//               updatedForms[index].mobile = text;
//               setForms(updatedForms);
//             }}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Leaning to which party"
//             placeholderTextColor="black"
//             value={form.leaning}
//             onChangeText={(text) => {
//               const updatedForms = [...forms];
//               updatedForms[index].leaning = text;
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

// export default Question12;








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { LocationContext } from "../context/LocationContext";

// const Question12 = () => {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);

//   const [forms, setForms] = useState([{ name: "", community: "", mobile: "", leaning: "" }]);
//   const [hasExistingData, setHasExistingData] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion12";

//   // fetch existing data on load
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
//             const names = record.name_of_group_leader?.split(",").map(x => x.trim()) || [""];
//             const communities = record.community?.split(",").map(x => x.trim()) || [""];
//             const mobiles = record.mobile?.split(",").map(x => x.trim()) || [""];
//             const leanings = record.leaning_to_which_party?.split(",").map(x => x.trim()) || [""];

//             const max = Math.max(names.length, communities.length, mobiles.length, leanings.length);
//             for (let i = 0; i < max; i++) {
//               allForms.push({
//                 name: names[i] || "",
//                 community: communities[i] || "",
//                 mobile: mobiles[i] || "",
//                 leaning: leanings[i] || ""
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

//   const addForm = () => setForms([...forms, { name: "", community: "", mobile: "", leaning: "" }]);
//   const removeForm = (i) => setForms(forms.filter((_, idx) => idx !== i).length ? forms.filter((_, idx) => idx !== i) : [{ name: "", community: "", mobile: "", leaning: "" }]);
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

//     //  Check if any form has empty required fields
//     for (let i = 0; i < forms.length; i++) {
//       const f = forms[i];
//       if (!f.name.trim() || !f.community.trim() || !f.mobile.trim() || !f.leaning.trim()) {
//         Alert.alert("Error", `Please fill all fields in Entry ${i + 1}`);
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
//       const leanings = forms.map(f => f.leaning.trim());

//       const payload = {
//         name_of_group_leader: names.join(", "),
//         community: communities.join(", "),
//         mobile: mobiles.join(", "),
//         leaning_to_which_party: leanings.join(", "),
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
//           { text: "OK", onPress: () => navigation.navigate("Question13") }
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
//       <Text style={styles.question}>Local Influential Leaders / Group Heads</Text>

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

//           <TextInput style={styles.input} placeholder="Name" value={f.name} onChangeText={t => updateFormField(i, "name", t)} />
//           <TextInput style={styles.input} placeholder="Community" value={f.community} onChangeText={t => updateFormField(i, "community", t)} />
//           <TextInput style={styles.input} placeholder="Mobile" keyboardType="numeric" value={f.mobile} onChangeText={t => updateFormField(i, "mobile", t)} />
//           <TextInput style={styles.input} placeholder="Leaning" value={f.leaning} onChangeText={t => updateFormField(i, "leaning", t)} />
//         </View>
//       ))}

//       <TouchableOpacity style={styles.addBtn} onPress={addForm}>
//         <Text style={styles.addBtnText}>+ Add More</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={[styles.saveBtn, isLoading && styles.disabledBtn]} onPress={saveData} disabled={isLoading}>
//         <Text style={styles.saveBtnText}>{isLoading ? "Saving..." : "Save & Next"}</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16, backgroundColor: "#fff" },
//   question: { fontSize: 16, fontWeight: "600", marginBottom: 12 },
//   formBox: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 10, backgroundColor: "#f9f9f9" },
//   formHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
//   formTitle: { fontSize: 14, fontWeight: "bold" },
//   closeBtn: { fontSize: 18, color: "red" },
//   input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8, marginBottom: 8, color: "black" },
//   addBtn: { backgroundColor: "#007bff", padding: 12, borderRadius: 6, alignItems: "center", marginVertical: 10 },
//   addBtnText: { color: "#fff", fontSize: 16 },
//   saveBtn: { backgroundColor: "#28a745", padding: 12, borderRadius: 6, alignItems: "center", marginBottom: 40 },
//   disabledBtn: { backgroundColor: "#ccc" },
//   saveBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold" }
// });

// export default Question12;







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
import { getDB } from "../utils/Sqlite"; // ✅ SQLite util

const Question12 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [forms, setForms] = useState([{ name: "", community: "", mobile: "", leaning: "" }]);
  const [hasExistingData, setHasExistingData] = useState(false);
  const [loading, setLoading] = useState(false);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion12";

  // --- SQLite Setup ---
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question12 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        names TEXT,
        communities TEXT,
        mobiles TEXT,
        leanings TEXT,
        synced INTEGER
      );
    `);
  };

  const upsertLocalRecord = async (locId, researcherMobile, formsData, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question12 (id, loc_id, researcher_mobile, names, communities, mobiles, leanings, synced)
       VALUES (
         (SELECT id FROM tbl_question12 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?,?,?,?
       );`,
      [
        locId,
        researcherMobile,
        locId,
        researcherMobile,
        formsData.names,
        formsData.communities,
        formsData.mobiles,
        formsData.leanings,
        synced,
      ]
    );
  };

  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question12 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question12 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        await createOrUpdateRemote({
          names: record.names,
          communities: record.communities,
          mobiles: record.mobiles,
          leanings: record.leanings,
          pcName: locationData.PC_Name,
          acName: locationData.AC_Name,
          villageName: locationData.Village_Name,
          locId: record.loc_id,
          researcherMobile: record.researcher_mobile,
        });

        await upsertLocalRecord(record.loc_id, record.researcher_mobile, record, 1);
        console.log("✅ Synced offline record Q12:", record);
      } catch (err) {
        console.log("❌ Failed to sync record Q12:", err.message);
      }
    }
  };

  // --- API helpers ---
  const createOrUpdateRemote = async (data) => {
    const payload = {
      name_of_group_leader: data.names,
      community: data.communities,
      mobile: data.mobiles,
      leaning_to_which_party: data.leanings,
      pc_name: data.pcName,
      ac_name: data.acName,
      village_name: data.villageName,
      loc_id: data.locId,
      researcher_mobile: parseInt(data.researcherMobile),
    };

    if (hasExistingData) {
      return axios.post(`${API_BASE_URL}/update`, payload);
    } else {
      return axios.post(API_BASE_URL, payload);
    }
  };

  // --- Fetch existing on load ---
  const fetchExistingData = async () => {
    try {
      setLoading(true);
      await createTable();

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        await syncOfflineRecords();

        const res = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);
        if (res.data.success && res.data.data.length > 0) {
          const currentRecords = res.data.data.filter(r => r.loc_id === locationData.LOC_ID);

          if (currentRecords.length > 0) {
            setHasExistingData(true);

            const allForms = [];
            currentRecords.forEach(record => {
              const names = record.name_of_group_leader?.split(",").map(x => x.trim()) || [""];
              const communities = record.community?.split(",").map(x => x.trim()) || [""];
              const mobiles = record.mobile?.split(",").map(x => x.trim()) || [""];
              const leanings = record.leaning_to_which_party?.split(",").map(x => x.trim()) || [""];

              const max = Math.max(names.length, communities.length, mobiles.length, leanings.length);
              for (let i = 0; i < max; i++) {
                allForms.push({
                  name: names[i] || "",
                  community: communities[i] || "",
                  mobile: mobiles[i] || "",
                  leaning: leanings[i] || ""
                });
              }
            });

            setForms(allForms);

            await upsertLocalRecord(
              locationData.LOC_ID,
              locationData.Researcher_mobile,
              {
                names: allForms.map(f => f.name).join(", "),
                communities: allForms.map(f => f.community).join(", "),
                mobiles: allForms.map(f => f.mobile).join(", "),
                leanings: allForms.map(f => f.leaning).join(", "),
              },
              1
            );
          }
        }
      } else {
        // offline → load from cache
        const local = await getCachedRecord(locationData.LOC_ID, locationData.Researcher_mobile);
        if (local) {
          setHasExistingData(true);
          const names = local.names?.split(",").map(x => x.trim()) || [""];
          const communities = local.communities?.split(",").map(x => x.trim()) || [""];
          const mobiles = local.mobiles?.split(",").map(x => x.trim()) || [""];
          const leanings = local.leanings?.split(",").map(x => x.trim()) || [""];

          const max = Math.max(names.length, communities.length, mobiles.length, leanings.length);
          const offlineForms = [];
          for (let i = 0; i < max; i++) {
            offlineForms.push({
              name: names[i] || "",
              community: communities[i] || "",
              mobile: mobiles[i] || "",
              leaning: leanings[i] || "",
            });
          }
          setForms(offlineForms);
        }
      }
    } catch (err) {
      console.log("Fetch error Q12:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (locationData?.Researcher_mobile && locationData?.LOC_ID) {
      fetchExistingData();
    }
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  // --- Save data with offline-first ---
  const saveData = async () => {
    for (let i = 0; i < forms.length; i++) {
      const f = forms[i];
      if (!f.name.trim() || !f.community.trim() || !f.mobile.trim() || !f.leaning.trim()) {
        Alert.alert("Error", `Please fill all fields in Entry ${i + 1}`);
        return;
      }
      const mobileRegex = /^[0-9]{10}$/;
      if (!mobileRegex.test(f.mobile.trim())) {
        Alert.alert("Error", `Please enter a valid 10-digit mobile number in Entry ${i + 1}`);
        return;
      }
    }

    setLoading(true);
    try {
      const names = forms.map(f => f.name.trim());
      const communities = forms.map(f => f.community.trim());
      const mobiles = forms.map(f => f.mobile.trim());
      const leanings = forms.map(f => f.leaning.trim());

      const recordData = {
        names: names.join(", "),
        communities: communities.join(", "),
        mobiles: mobiles.join(", "),
        leanings: leanings.join(", "),
        pcName: locationData.PC_Name,
        acName: locationData.AC_Name,
        villageName: locationData.Village_Name,
        locId: locationData.LOC_ID,
        researcherMobile: locationData.Researcher_mobile,
      };

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        await createOrUpdateRemote(recordData);
        await upsertLocalRecord(recordData.locId, recordData.researcherMobile, recordData, 1);
        Alert.alert("Success", hasExistingData ? "Data updated" : "Data saved", [
          { text: "OK", onPress: () => navigation.navigate("Question13") }
        ]);
      } else {
        await upsertLocalRecord(recordData.locId, recordData.researcherMobile, recordData, 0);
        Alert.alert("Offline", "Data saved locally and will sync when online.", [
          { text: "OK", onPress: () => navigation.navigate("Question13") }
        ]);
      }
    } catch (err) {
      console.log("Save error Q12:", err.message);
      Alert.alert("Error", "Failed to save data.");
    } finally {
      setLoading(false);
    }
  };

  // --- UI ---
  const addForm = () => setForms([...forms, { name: "", community: "", mobile: "", leaning: "" }]);
  const removeForm = (i) =>
    setForms(forms.filter((_, idx) => idx !== i).length
      ? forms.filter((_, idx) => idx !== i)
      : [{ name: "", community: "", mobile: "", leaning: "" }]);
  const updateFormField = (i, field, val) => {
    const copy = [...forms];
    copy[i][field] = val;
    setForms(copy);
  };

  return (
    <ScrollView style={styles.container}>
      {loading && (
        <View style={{ alignItems: "center", marginBottom: 10 }}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={{ color: "#007AFF", marginTop: 5 }}>Processing...</Text>
        </View>
      )}

      <Text style={styles.question}>Local Influential Leaders / Group Heads</Text>

      {forms.map((f, i) => (
        <View key={i} style={styles.formBox}>
          <View style={styles.formHeader}>
            <Text style={styles.formTitle}>Entry {i + 1}</Text>
            {forms.length > 1 && (
              <TouchableOpacity onPress={() => removeForm(i)}>
                <Text style={styles.closeBtn}>❌</Text>
              </TouchableOpacity>
            )}
          </View>

          <TextInput style={styles.input}
            placeholder="Name"
            placeholderTextColor="black"
            value={f.name}
            onChangeText={t => updateFormField(i, "name", t)}
          />

          <TextInput style={styles.input}
            placeholder="Community"
            placeholderTextColor="black"
            value={f.community}
            onChangeText={t => updateFormField(i, "community", t)}
          />

          <TextInput style={styles.input}
            placeholder="Mobile"
            placeholderTextColor="black"
            keyboardType="numeric"
            value={f.mobile}
            onChangeText={t => updateFormField(i, "mobile", t)}
          />
          <TextInput style={styles.input}
            placeholder="Leaning"
            placeholderTextColor="black"
            value={f.leaning}
            onChangeText={t => updateFormField(i, "leaning", t)}
          />

        </View>
      ))}

      <TouchableOpacity style={styles.addBtn} onPress={addForm}>
        <Text style={styles.addBtnText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.saveBtn, loading && styles.disabledBtn]} onPress={saveData} disabled={loading}>
        <Text style={styles.saveBtnText}>{loading ? "Saving..." : hasExistingData ? "Update & Next" : "Save & Next"}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  question: { fontSize: 16, fontWeight: "600", marginBottom: 12 },
  formBox: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 10, backgroundColor: "#f9f9f9" },
  formHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  formTitle: { fontSize: 14, fontWeight: "bold" },
  closeBtn: { fontSize: 18, color: "red" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8, marginBottom: 8, color: "black" },
  addBtn: { backgroundColor: "#007bff", padding: 12, borderRadius: 6, alignItems: "center", marginVertical: 10 },
  addBtnText: { color: "#fff", fontSize: 16 },
  saveBtn: { backgroundColor: "#28a745", padding: 12, borderRadius: 6, alignItems: "center", marginBottom: 40 },
  disabledBtn: { backgroundColor: "#ccc" },
  saveBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold" }
});

export default Question12;
