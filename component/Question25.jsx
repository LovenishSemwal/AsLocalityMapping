//// ------- UI STRUCTURE --------////

// import React, { useState } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
// import { useNavigation } from "@react-navigation/native"

// const Question25 = () => {
//   const navigation = useNavigation();
//   const [forms, setForms] = useState([{ post: "", name: '', gender: '', age: "", community: "", mobile: "" }]);

//   const addForm = () => {
//     setForms([...forms, { post: "", name: '', gender: '', age: "", community: "", mobile: "" }]);
//   };

//   const removeForm = (index) => {
//     const updatedForms = forms.filter((_, i) => i !== index);
//     setForms(updatedForms);
//   };

//   const handleNext = () => {
//     navigation.navigate("Question26");
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.question}>
//         Govt Officials Working in the Locality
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
//             placeholder="Post"
//             placeholderTextColor="black"
//             value={form.post}
//             onChangeText={(text) => {
//               const updatedForms = [...forms];
//               updatedForms[index].post = text;
//               setForms(updatedForms);
//             }}
//           />

//           <TextInput
//             style={styles.input}
//             placeholder="Name of the govt employee"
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
//             placeholder="Gender"
//             placeholderTextColor="black"
//             value={form.gender}
//             onChangeText={(text) => {
//               const updatedForms = [...forms];
//               updatedForms[index].gender = text;
//               setForms(updatedForms);
//             }}
//           />

//           <TextInput
//             style={styles.input}
//             placeholder="Age"
//             placeholderTextColor="black"
//             value={form.age}
//             keyboardType="phone-pad"
//             onChangeText={(text) => {
//               const updatedForms = [...forms];
//               updatedForms[index].age = text;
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
//   question: { fontSize: 16, fontWeight: "600", marginBottom: 12, textAlign:'center' },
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

// export default Question25;








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { LocationContext } from "../context/LocationContext";

// const Question25 = () => {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);

//   const [forms, setForms] = useState([{ post: "", name: '', gender: '', age: "", community: "", mobile: "" }]);
//   const [hasExistingData, setHasExistingData] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion25";

//   // Fetch existing data on load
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
//             const posts = record.post?.split(",").map(x => x.trim()) || [""];
//             const names = record.name_of_the_govt_employee?.split(",").map(x => x.trim()) || [""];
//             const genders = record.gender?.split(",").map(x => x.trim()) || [""];
//             const ages = record.age?.split(",").map(x => x.trim()) || [""];
//             const communities = record.community?.split(",").map(x => x.trim()) || [""];
//             const mobiles = record.mobile?.split(",").map(x => x.trim()) || [""];

//             const max = Math.max(posts.length, names.length, genders.length, ages.length, communities.length, mobiles.length);
//             for (let i = 0; i < max; i++) {
//               allForms.push({
//                 post: posts[i] || "",
//                 name: names[i] || "",
//                 gender: genders[i] || "",
//                 age: ages[i] || "",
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

//   const addForm = () => setForms([...forms, { post: "", name: '', gender: '', age: "", community: "", mobile: "" }]);
//   const removeForm = (i) => setForms(forms.filter((_, idx) => idx !== i).length ? forms.filter((_, idx) => idx !== i) : [{ post: "", name: '', gender: '', age: "", community: "", mobile: "" }]);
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

//     // Check if every form is completely filled
//     for (let i = 0; i < forms.length; i++) {
//       const f = forms[i];
//       if (!f.post || !f.name || !f.gender || !f.age || !f.community || !f.mobile) {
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
//       const posts = forms.map(f => f.post.trim());
//       const names = forms.map(f => f.name.trim());
//       const genders = forms.map(f => f.gender.trim());
//       const ages = forms.map(f => f.age.trim());
//       const communities = forms.map(f => f.community.trim());
//       const mobiles = forms.map(f => f.mobile.trim());

//       const payload = {
//         post: posts.join(","),
//         name_of_the_govt_employee: names.join(","),
//         gender: genders.join(","),
//         age: ages.join(","),
//         community: communities.join(","),
//         mobile: mobiles.join(","),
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
//           { text: "OK", onPress: () => navigation.navigate("Question26") }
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
//       <Text style={styles.question}>Govt Officials Working in the Locality</Text>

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

//           <TextInput style={styles.input} placeholder="Post" value={f.post} onChangeText={t => updateFormField(i, "post", t)} />
//           <TextInput style={styles.input} placeholder="Name of the govt employee" value={f.name} onChangeText={t => updateFormField(i, "name", t)} />
//           <TextInput style={styles.input} placeholder="Gender" value={f.gender} onChangeText={t => updateFormField(i, "gender", t)} />
//           <TextInput style={styles.input} placeholder="Age" value={f.age} keyboardType="numeric" onChangeText={t => updateFormField(i, "age", t)} />
//           <TextInput style={styles.input} placeholder="Community" value={f.community} onChangeText={t => updateFormField(i, "community", t)} />
//           <TextInput style={styles.input} placeholder="Mobile" value={f.mobile} keyboardType="numeric" onChangeText={t => updateFormField(i, "mobile", t)} />
//         </View>
//       ))}

//       <TouchableOpacity style={styles.addBtn} onPress={addForm}>
//         <Text style={styles.addBtnText}>+ Add More</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={[styles.nextBtn, isLoading && { backgroundColor: "#ccc" }]} onPress={saveData} disabled={isLoading}>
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

// export default Question25;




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

const Question25 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [forms, setForms] = useState([
    { post: "", name: "", gender: "", age: "", community: "", mobile: "" },
  ]);
  const [hasExistingData, setHasExistingData] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion25";

  // ---------------------------
  // SQLite setup
  // ---------------------------
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question25 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        post TEXT,
        name TEXT,
        gender TEXT,
        age TEXT,
        community TEXT,
        mobile TEXT,
        synced INTEGER
      );
    `);
  };

  const upsertLocalRecord = async (
    locId,
    researcherMobile,
    post,
    name,
    gender,
    age,
    community,
    mobile,
    synced
  ) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question25 
        (id, loc_id, researcher_mobile, post, name, gender, age, community, mobile, synced)
       VALUES (
         (SELECT id FROM tbl_question25 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?,?,?,?,?,?
       );`,
      [locId, researcherMobile, locId, researcherMobile, post, name, gender, age, community, mobile, synced]
    );
  };

  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question25 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question25 WHERE synced=0;`
    );
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        await createNewRecord({
          post: record.post,
          name: record.name,
          gender: record.gender,
          age: record.age,
          community: record.community,
          mobile: record.mobile,
          pcName: locationData.PC_Name,
          acName: locationData.AC_Name,
          villageName: locationData.Village_Name,
          locId: record.loc_id,
          researcherMobile: record.researcher_mobile,
        });
        await upsertLocalRecord(
          record.loc_id,
          record.researcher_mobile,
          record.post,
          record.name,
          record.gender,
          record.age,
          record.community,
          record.mobile,
          1
        );
        console.log("✅ Synced offline record:", record);
      } catch (err) {
        console.log("❌ Failed to sync record:", err);
      }
    }
  };

  // ---------------------------
  // API functions
  // ---------------------------
  const createNewRecord = async (data) => {
    const payload = {
      post: data.post,
      name_of_the_govt_employee: data.name,
      gender: data.gender,
      age: data.age,
      community: data.community,
      mobile: data.mobile,
      pc_name: data.pcName,
      ac_name: data.acName,
      village_name: data.villageName,
      loc_id: data.locId,
      researcher_mobile: parseInt(data.researcherMobile),
    };
    const res = await axios.post(API_BASE_URL, payload);
    return res.data;
  };

  const updateExistingRecord = async (data) => {
    const payload = {
      post: data.post,
      name_of_the_govt_employee: data.name,
      gender: data.gender,
      age: data.age,
      community: data.community,
      mobile: data.mobile,
      pc_name: data.pcName,
      ac_name: data.acName,
      village_name: data.villageName,
      loc_id: data.locId,
      researcher_mobile: parseInt(data.researcherMobile),
    };
    const res = await axios.post(`${API_BASE_URL}/update`, payload);
    return res.data;
  };


  // Check existing data

  const checkExistingRecord = async () => {
    try {
      setIsLoading(true);
      await createTable();

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        // Sync offline first
        await syncOfflineRecords();

        const res = await axios.get(
          `${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`
        );

        if (res.data.success && res.data.data.length > 0) {
          const currentRecords = res.data.data.filter(
            (r) => r.loc_id === locationData.LOC_ID
          );

          if (currentRecords.length > 0) {
            setHasExistingData(true);

            // Parse CSV → forms
            const record = currentRecords[0];
            const posts = record.post?.split(",").map((x) => x.trim()) || [""];
            const names =
              record.name_of_the_govt_employee?.split(",").map((x) => x.trim()) ||
              [""];
            const genders =
              record.gender?.split(",").map((x) => x.trim()) || [""];
            const ages = record.age?.split(",").map((x) => x.trim()) || [""];
            const communities =
              record.community?.split(",").map((x) => x.trim()) || [""];
            const mobiles =
              record.mobile?.split(",").map((x) => x.trim()) || [""];

            const max = Math.max(
              posts.length,
              names.length,
              genders.length,
              ages.length,
              communities.length,
              mobiles.length
            );
            const allForms = [];
            for (let i = 0; i < max; i++) {
              allForms.push({
                post: posts[i] || "",
                name: names[i] || "",
                gender: genders[i] || "",
                age: ages[i] || "",
                community: communities[i] || "",
                mobile: mobiles[i] || "",
              });
            }
            setForms(allForms);

            // Cache locally
            await upsertLocalRecord(
              locationData.LOC_ID,
              locationData.Researcher_mobile,
              record.post,
              record.name_of_the_govt_employee,
              record.gender,
              record.age,
              record.community,
              record.mobile,
              1
            );
          }
        }
      } else {
        // Offline → load from cache
        const local = await getCachedRecord(
          locationData.LOC_ID,
          locationData.Researcher_mobile
        );
        if (local) {
          const posts = local.post?.split(",").map((x) => x.trim()) || [""];
          const names = local.name?.split(",").map((x) => x.trim()) || [""];
          const genders = local.gender?.split(",").map((x) => x.trim()) || [""];
          const ages = local.age?.split(",").map((x) => x.trim()) || [""];
          const communities =
            local.community?.split(",").map((x) => x.trim()) || [""];
          const mobiles = local.mobile?.split(",").map((x) => x.trim()) || [""];

          const max = Math.max(
            posts.length,
            names.length,
            genders.length,
            ages.length,
            communities.length,
            mobiles.length
          );
          const allForms = [];
          for (let i = 0; i < max; i++) {
            allForms.push({
              post: posts[i] || "",
              name: names[i] || "",
              gender: genders[i] || "",
              age: ages[i] || "",
              community: communities[i] || "",
              mobile: mobiles[i] || "",
            });
          }
          setForms(allForms);
          setHasExistingData(true);
        }
      }
    } catch (err) {
      console.error("Check record error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------------------
  // Save data
  // ---------------------------
  const saveData = async () => {
    for (let i = 0; i < forms.length; i++) {
      const f = forms[i];
      if (!f.post || !f.name || !f.gender || !f.age || !f.community || !f.mobile) {
        Alert.alert("Error", `Please fill all fields in Entry ${i + 1}`);
        return;
      }
      if (!/^[0-9]{10}$/.test(f.mobile.trim())) {
        Alert.alert("Error", `Invalid mobile in Entry ${i + 1}`);
        return;
      }
    }

    const posts = forms.map((f) => f.post.trim());
    const names = forms.map((f) => f.name.trim());
    const genders = forms.map((f) => f.gender.trim());
    const ages = forms.map((f) => f.age.trim());
    const communities = forms.map((f) => f.community.trim());
    const mobiles = forms.map((f) => f.mobile.trim());

    const recordData = {
      post: posts.join(","),
      name: names.join(","),
      gender: genders.join(","),
      age: ages.join(","),
      community: communities.join(","),
      mobile: mobiles.join(","),
      pcName: locationData.PC_Name,
      acName: locationData.AC_Name,
      villageName: locationData.Village_Name,
      locId: locationData.LOC_ID,
      researcherMobile: locationData.Researcher_mobile,
    };

    try {
      setIsLoading(true);
      const net = await NetInfo.fetch();

      if (net.isConnected) {
        if (hasExistingData) {
          await updateExistingRecord(recordData);
          Alert.alert("Success", "Data updated");
        } else {
          await createNewRecord(recordData);
          Alert.alert("Success", "Data saved");
        }
        await upsertLocalRecord(
          recordData.locId,
          recordData.researcherMobile,
          recordData.post,
          recordData.name,
          recordData.gender,
          recordData.age,
          recordData.community,
          recordData.mobile,
          1
        );
      } else {
        // Offline → save unsynced
        await upsertLocalRecord(
          recordData.locId,
          recordData.researcherMobile,
          recordData.post,
          recordData.name,
          recordData.gender,
          recordData.age,
          recordData.community,
          recordData.mobile,
          0
        );
        Alert.alert("Offline", "Data saved locally, will sync later.");
      }

      navigation.navigate("Question26");
    } catch (err) {
      console.error("Save error:", err);
      Alert.alert("Error", "Save failed");
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------------------
  // UI
  // ---------------------------
  useEffect(() => {
    if (locationData.Researcher_mobile && locationData.LOC_ID) {
      checkExistingRecord();
    }
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  const addForm = () =>
    setForms([
      ...forms,
      { post: "", name: "", gender: "", age: "", community: "", mobile: "" },
    ]);
  const removeForm = (i) =>
    setForms(
      forms.filter((_, idx) => idx !== i).length
        ? forms.filter((_, idx) => idx !== i)
        : [{ post: "", name: "", gender: "", age: "", community: "", mobile: "" }]
    );
  const updateFormField = (i, field, val) => {
    const copy = [...forms];
    copy[i][field] = val;
    setForms(copy);
  };

  return (
    <ScrollView style={styles.container}>
      {isLoading && (
        <View style={{ alignItems: "center", marginBottom: 10 }}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={{ color: "#007AFF", marginTop: 5 }}>Loading...</Text>
        </View>
      )}

      <Text style={styles.question}>Govt Officials Working in the Locality</Text>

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

          <TextInput
            style={styles.input}
            placeholder="Post"
            placeholderTextColor="black"
            value={f.post}
            onChangeText={(t) => updateFormField(i, "post", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Name of the govt employee"
            placeholderTextColor="black"
            value={f.name}
            onChangeText={(t) => updateFormField(i, "name", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Gender"
            placeholderTextColor="black"
            value={f.gender}
            onChangeText={(t) => updateFormField(i, "gender", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Age"
            placeholderTextColor="black"
            value={f.age}
            keyboardType="numeric"
            onChangeText={(t) => updateFormField(i, "age", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Community"
            placeholderTextColor="black"
            value={f.community}
            onChangeText={(t) => updateFormField(i, "community", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Mobile"
            placeholderTextColor="black"
            value={f.mobile}
            keyboardType="numeric"
            onChangeText={(t) => updateFormField(i, "mobile", t)}
          />
        </View>
      ))}

      <TouchableOpacity style={styles.addBtn} onPress={addForm}>
        <Text style={styles.addBtnText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.nextBtn, isLoading && { backgroundColor: "#ccc" }]}
        onPress={saveData}
        disabled={isLoading}
      >
        <Text style={styles.nextBtnText}>
          {isLoading ? "Saving..." : hasExistingData ? "Update & Next" : "Save & Next"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  question: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    textAlign: "center",
  },
  formBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    backgroundColor: "#f9f9f9",
  },
  formHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  formTitle: { fontSize: 14, fontWeight: "bold" },
  closeBtn: { fontSize: 18, color: "red" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 8,
    marginBottom: 8,
    color: "black",
  },
  addBtn: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
    marginVertical: 10,
  },
  addBtnText: { color: "#fff", fontSize: 16 },
  nextBtn: {
    backgroundColor: "#28a745",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
    marginBottom: 40,
  },
  nextBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});

export default Question25;
