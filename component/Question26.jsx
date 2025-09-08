//// ------- UI STRUCTURE --------////

// import React, { useState } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
// import { useNavigation } from "@react-navigation/native"

// const Question26 = () => {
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
//     navigation.navigate("Question27");
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.question}>
//         Local people working as govt employees outside the locality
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

// export default Question26;








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { LocationContext } from "../context/LocationContext";

// const Question26 = () => {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);

//   const [forms, setForms] = useState([{ post: "", name: '', gender: '', age: "", community: "", mobile: "" }]);
//   const [hasExistingData, setHasExistingData] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion26";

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

//     //  New mandatory validation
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
//         post: posts.join(", "),
//         name_of_the_govt_employee: names.join(", "),
//         gender: genders.join(", "),
//         age: ages.join(", "),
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
//           { text: "OK", onPress: () => navigation.navigate("Question27") }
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
//       <Text style={styles.question}>
//         Local people working as govt employees outside the locality
//       </Text>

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

//           <TextInput style={styles.input} placeholder="Post" placeholderTextColor="black" value={f.post} onChangeText={t => updateFormField(i, "post", t)} />
//           <TextInput style={styles.input} placeholder="Name of the govt employee" placeholderTextColor="black" value={f.name} onChangeText={t => updateFormField(i, "name", t)} />
//           <TextInput style={styles.input} placeholder="Gender" placeholderTextColor="black" value={f.gender} onChangeText={t => updateFormField(i, "gender", t)} />
//           <TextInput style={styles.input} placeholder="Age" placeholderTextColor="black" keyboardType="phone-pad" value={f.age} onChangeText={t => updateFormField(i, "age", t)} />
//           <TextInput style={styles.input} placeholder="Community" placeholderTextColor="black" value={f.community} onChangeText={t => updateFormField(i, "community", t)} />
//           <TextInput style={styles.input} placeholder="Mobile" placeholderTextColor="black" keyboardType="phone-pad" value={f.mobile} onChangeText={t => updateFormField(i, "mobile", t)} />
//         </View>
//       ))}

//       <TouchableOpacity style={styles.addBtn} onPress={addForm}>
//         <Text style={styles.addBtnText}>+ Add More</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={[styles.nextBtn, isLoading && styles.disabledBtn]} onPress={saveData} disabled={isLoading}>
//         <Text style={styles.nextBtnText}>{isLoading ? "Saving..." : "Save & Next"}</Text>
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
//   disabledBtn: { backgroundColor: "#ccc" }
// });

// export default Question26;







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
import { getDB } from "../utils/Sqlite"; // ✅ SQLite utility

const Question26 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [forms, setForms] = useState([
    { post: "", name: "", gender: "", age: "", community: "", mobile: "" },
  ]);
  const [hasExistingData, setHasExistingData] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion26";

  // --- SQLite Table ---
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question26 (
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

  const upsertLocalRecord = async (locId, researcherMobile, data, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question26 (id, loc_id, researcher_mobile, post, name, gender, age, community, mobile, synced)
       VALUES (
         (SELECT id FROM tbl_question26 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?,?,?,?,?,?
       );`,
      [
        locId,
        researcherMobile,
        locId,
        researcherMobile,
        data.post,
        data.name,
        data.gender,
        data.age,
        data.community,
        data.mobile,
        synced,
      ]
    );
  };

  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question26 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question26 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        await createOrUpdateRemote(record, hasExistingData); // ✅ use update if data exists
        await upsertLocalRecord(record.loc_id, record.researcher_mobile, record, 1);
        console.log("✅ Synced offline record:", record);
      } catch (err) {
        console.log("❌ Failed to sync record:", err);
      }
    }
  };

  const createOrUpdateRemote = async (data, updateMode) => {
    const payload = {
      post: data.post,
      name_of_the_govt_employee: data.name,
      gender: data.gender,
      age: data.age,
      community: data.community,
      mobile: data.mobile,
      pc_name: locationData.PC_Name,
      ac_name: locationData.AC_Name,
      village_name: locationData.Village_Name,
      loc_id: data.loc_id,
      researcher_mobile: parseInt(data.researcher_mobile),
    };

    const res = updateMode
      ? await axios.post(`${API_BASE_URL}/update`, payload)
      : await axios.post(API_BASE_URL, payload);

    return res.data;
  };

  // --- Fetch Data ---
  const fetchExistingData = async () => {
    try {
      setIsLoading(true);
      await createTable();

      const net = await NetInfo.fetch();
      if (net.isConnected) {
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

            const record = currentRecords[0];
            const posts = record.post?.split(",").map((x) => x.trim()) || [""];
            const names = record.name_of_the_govt_employee
              ?.split(",")
              .map((x) => x.trim()) || [""];
            const genders = record.gender?.split(",").map((x) => x.trim()) || [""];
            const ages = record.age?.split(",").map((x) => x.trim()) || [""];
            const communities = record.community?.split(",").map((x) => x.trim()) || [""];
            const mobiles = record.mobile?.split(",").map((x) => x.trim()) || [""];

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

            await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, {
              post: record.post,
              name: record.name_of_the_govt_employee,
              gender: record.gender,
              age: record.age,
              community: record.community,
              mobile: record.mobile,
            }, 1);
          }
        }
      } else {
        // ✅ Offline → Parse multiple entries from cached CSV (like Q25)
        const local = await getCachedRecord(
          locationData.LOC_ID,
          locationData.Researcher_mobile
        );
        if (local) {
          setHasExistingData(true);

          const posts = local.post?.split(",").map((x) => x.trim()) || [""];
          const names = local.name?.split(",").map((x) => x.trim()) || [""];
          const genders = local.gender?.split(",").map((x) => x.trim()) || [""];
          const ages = local.age?.split(",").map((x) => x.trim()) || [""];
          const communities = local.community?.split(",").map((x) => x.trim()) || [""];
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
        }
      }
    } catch (err) {
      console.log("Fetch error:", err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (locationData.Researcher_mobile && locationData.LOC_ID) {
      fetchExistingData();
    }
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  // --- Save Data ---
  const saveData = async () => {
    for (let i = 0; i < forms.length; i++) {
      const f = forms[i];
      if (!f.post || !f.name || !f.gender || !f.age || !f.community || !f.mobile) {
        Alert.alert("Error", `Please fill all fields in Entry ${i + 1}`);
        return;
      }
      const mobileRegex = /^[0-9]{10}$/;
      if (!mobileRegex.test(f.mobile.trim())) {
        Alert.alert("Error", `Invalid 10-digit mobile in Entry ${i + 1}`);
        return;
      }
    }

    setIsLoading(true);
    try {
      const posts = forms.map((f) => f.post.trim()).join(",");   // ✅ no space
      const names = forms.map((f) => f.name.trim()).join(",");
      const genders = forms.map((f) => f.gender.trim()).join(",");
      const ages = forms.map((f) => f.age.trim()).join(",");
      const communities = forms.map((f) => f.community.trim()).join(",");
      const mobiles = forms.map((f) => f.mobile.trim()).join(",");

      const recordData = {
        post: posts,
        name: names,
        gender: genders,
        age: ages,
        community: communities,
        mobile: mobiles,
        loc_id: locationData.LOC_ID,
        researcher_mobile: locationData.Researcher_mobile,
      };

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        await createOrUpdateRemote(recordData, hasExistingData);
        Alert.alert("Success", hasExistingData ? "Data updated" : "Data saved", [
          { text: "OK", onPress: () => navigation.navigate("Question27") },
        ]);
        await upsertLocalRecord(recordData.loc_id, recordData.researcher_mobile, recordData, 1);
      } else {
        await upsertLocalRecord(recordData.loc_id, recordData.researcher_mobile, recordData, 0);
        Alert.alert("Offline", "Data saved locally. Will sync when online.", [
          { text: "OK", onPress: () => navigation.navigate("Question27") },
        ]);
      }
    } catch (err) {
      console.log("Save error:", err.message);
      Alert.alert("Error", "Failed to save data.");
    } finally {
      setIsLoading(false);
    }
  };

  // --- UI ---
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
      <Text style={styles.question}>
        Local people working as govt employees outside the locality
      </Text>

      {isLoading && <ActivityIndicator size="large" color="#007AFF" />}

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
            keyboardType="phone-pad"
            value={f.age}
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
            keyboardType="phone-pad"
            value={f.mobile}
            onChangeText={(t) => updateFormField(i, "mobile", t)}
          />
        </View>
      ))}

      <TouchableOpacity style={styles.addBtn} onPress={addForm}>
        <Text style={styles.addBtnText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.nextBtn, isLoading && styles.disabledBtn]}
        onPress={saveData}
        disabled={isLoading}
      >
        <Text style={styles.nextBtnText}>
          {isLoading ? "Saving..." : "Save & Next"}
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
  disabledBtn: { backgroundColor: "#ccc" },
});

export default Question26;
