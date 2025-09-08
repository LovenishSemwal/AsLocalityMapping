//// ------- UI STRUCTURE --------////

// import React, { useState } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
// import { useNavigation } from "@react-navigation/native"

// const Question24 = () => {
//   const navigation = useNavigation();
//   const [forms, setForms] = useState([{ booth: "",party: '', name: '', community: "", gender: '', age: "", mobile: "" }]);

//   const addForm = () => {
//     setForms([...forms, { booth: "",party: '', name: '', community: "", gender: '', age: "", mobile: "" }]);
//   };

//   const removeForm = (index) => {
//     const updatedForms = forms.filter((_, i) => i !== index);
//     setForms(updatedForms);
//   };

//   const handleNext = () => {
//     navigation.navigate("Question25");
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.question}>
//         Booth Agents in the last election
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
//             placeholder="Booth No"
//             placeholderTextColor="black"
//             value={form.booth}
//             keyboardType="phone-pad"
//             onChangeText={(text) => {
//               const updatedForms = [...forms];
//               updatedForms[index].booth = text;
//               setForms(updatedForms);
//             }}
//           />

//           <TextInput
//             style={styles.input}
//             placeholder="Party"
//             placeholderTextColor="black"
//             value={form.party}
//             onChangeText={(text) => {
//               const updatedForms = [...forms];
//               updatedForms[index].party = text;
//               setForms(updatedForms);
//             }}
//           />

//           <TextInput
//             style={styles.input}
//             placeholder="Name of Booth Agent"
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

// export default Question24;








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { LocationContext } from "../context/LocationContext";

// const Question24 = () => {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);

//   const [forms, setForms] = useState([{ booth: "", party: '', name: '', community: "", gender: '', age: "", mobile: "" }]);
//   const [hasExistingData, setHasExistingData] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion24";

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
//             const booths = record.booth_no?.split(",").map(x => x.trim()) || [""];
//             const parties = record.party?.split(",").map(x => x.trim()) || [""];
//             const names = record.name_of_booth_agent?.split(",").map(x => x.trim()) || [""];
//             const communities = record.community?.split(",").map(x => x.trim()) || [""];
//             const genders = record.gender?.split(",").map(x => x.trim()) || [""];
//             const ages = record.age?.split(",").map(x => x.trim()) || [""];
//             const mobiles = record.mobile?.toString().split(",").map(x => x.trim()) || [""];

//             const max = Math.max(booths.length, parties.length, names.length, communities.length, genders.length, ages.length, mobiles.length);
//             for (let i = 0; i < max; i++) {
//               allForms.push({
//                 booth: booths[i] || "",
//                 party: parties[i] || "",
//                 name: names[i] || "",
//                 community: communities[i] || "",
//                 gender: genders[i] || "",
//                 age: ages[i] || "",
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

//   const addForm = () => setForms([...forms, { booth: "", party: '', name: '', community: "", gender: '', age: "", mobile: "" }]);
//   const removeForm = (i) => setForms(forms.filter((_, idx) => idx !== i).length ? forms.filter((_, idx) => idx !== i) : [{ booth: "", party: '', name: '', community: "", gender: '', age: "", mobile: "" }]);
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

//     // Check if all forms have required fields
//     for (let i = 0; i < forms.length; i++) {
//       const f = forms[i];
//       if (!f.booth.trim() || !f.party.trim() || !f.name.trim() || !f.community.trim() || !f.gender.trim() || !f.age.trim() || !f.mobile.trim()) {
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
//       const payload = {
//         booth_no: forms.map(f => f.booth.trim()).join(","),
//         party: forms.map(f => f.party.trim()).join(","),
//         name_of_booth_agent: forms.map(f => f.name.trim()).join(","),
//         community: forms.map(f => f.community.trim()).join(","),
//         gender: forms.map(f => f.gender.trim()).join(","),
//         age: forms.map(f => f.age.trim()).join(","),
//         mobile: forms.map(f => f.mobile.trim()).join(","),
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
//           { text: "OK", onPress: () => navigation.navigate("Question25") }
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
//       <Text style={styles.question}>Booth Agents in the last election</Text>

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

//           <TextInput style={styles.input} placeholder="Booth No" keyboardType="phone-pad" value={f.booth} onChangeText={t => updateFormField(i, "booth", t)} />
//           <TextInput style={styles.input} placeholder="Party" value={f.party} onChangeText={t => updateFormField(i, "party", t)} />
//           <TextInput style={styles.input} placeholder="Name of Booth Agent" value={f.name} onChangeText={t => updateFormField(i, "name", t)} />
//           <TextInput style={styles.input} placeholder="Community" value={f.community} onChangeText={t => updateFormField(i, "community", t)} />
//           <TextInput style={styles.input} placeholder="Gender" value={f.gender} onChangeText={t => updateFormField(i, "gender", t)} />
//           <TextInput style={styles.input} placeholder="Age" keyboardType="phone-pad" value={f.age} onChangeText={t => updateFormField(i, "age", t)} />
//           <TextInput style={styles.input} placeholder="Mobile" keyboardType="phone-pad" value={f.mobile} onChangeText={t => updateFormField(i, "mobile", t)} />
//         </View>
//       ))}

//       <TouchableOpacity style={styles.addBtn} onPress={addForm}>
//         <Text style={styles.addBtnText}>+ Add More</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={[styles.nextBtn, isLoading && { backgroundColor: "#ccc" }]} onPress={saveData} disabled={isLoading}>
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
// });

// export default Question24;








////// ------ CODE WITH OFFLINE LOGIC --------//////

import React, { useState, useEffect, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import { LocationContext } from "../context/LocationContext";
import { getDB } from "../utils/Sqlite"; // ✅ reuse SQLite util

const Question24 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [forms, setForms] = useState([{ booth: "", party: '', name: '', community: "", gender: '', age: "", mobile: "" }]);
  const [hasExistingData, setHasExistingData] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion24";

  // ✅ Create local table
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question24 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        booth_no TEXT,
        party TEXT,
        name TEXT,
        community TEXT,
        gender TEXT,
        age TEXT,
        mobile TEXT,
        synced INTEGER
      );
    `);
  };

  // ✅ Upsert local record
  const upsertLocalRecord = async (locId, researcherMobile, payload, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question24 (id, loc_id, researcher_mobile, booth_no, party, name, community, gender, age, mobile, synced)
       VALUES (
         (SELECT id FROM tbl_question24 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?,?,?,?,?,?,?
       );`,
      [
        locId,
        researcherMobile,
        locId,
        researcherMobile,
        payload.booth_no,
        payload.party,
        payload.name_of_booth_agent,
        payload.community,
        payload.gender,
        payload.age,
        payload.mobile,
        synced
      ]
    );
  };

  // ✅ Get cached record
  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question24 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  // ✅ Sync unsynced records
  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question24 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        const payload = {
          booth_no: record.booth_no,
          party: record.party,
          name_of_booth_agent: record.name,
          community: record.community,
          gender: record.gender,
          age: record.age,
          mobile: record.mobile,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile)
        };
        await axios.post(API_BASE_URL, payload); // save to server
        await upsertLocalRecord(record.loc_id, record.researcher_mobile, payload, 1); // mark synced
        console.log("Synced offline record:", record);
      } catch (err) {
        console.log("Failed to sync record:", err.message);
      }
    }
  };

  // ✅ Fetch existing data
  const fetchExistingData = async () => {
    try {
      setIsLoading(true);
      await createTable();

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        await syncOfflineRecords();

        const res = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);

        if (res.data.success && res.data.data.length > 0) {
          const currentRecords = res.data.data.filter(r => r.loc_id === locationData.LOC_ID);

          if (currentRecords.length > 0) {
            setHasExistingData(true);

            const record = currentRecords[0];
            const booths = record.booth_no?.split(",").map(x => x.trim()) || [""];
            const parties = record.party?.split(",").map(x => x.trim()) || [""];
            const names = record.name_of_booth_agent?.split(",").map(x => x.trim()) || [""];
            const communities = record.community?.split(",").map(x => x.trim()) || [""];
            const genders = record.gender?.split(",").map(x => x.trim()) || [""];
            const ages = record.age?.split(",").map(x => x.trim()) || [""];
            const mobiles = record.mobile?.toString().split(",").map(x => x.trim()) || [""];

            const allForms = [];
            const max = Math.max(booths.length, parties.length, names.length, communities.length, genders.length, ages.length, mobiles.length);
            for (let i = 0; i < max; i++) {
              allForms.push({
                booth: booths[i] || "",
                party: parties[i] || "",
                name: names[i] || "",
                community: communities[i] || "",
                gender: genders[i] || "",
                age: ages[i] || "",
                mobile: mobiles[i] || ""
              });
            }

            setForms(allForms);

            // cache locally
            const payload = {
              booth_no: record.booth_no,
              party: record.party,
              name_of_booth_agent: record.name_of_booth_agent,
              community: record.community,
              gender: record.gender,
              age: record.age,
              mobile: record.mobile
            };
            await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, payload, 1);
          }
        }
      } else {
        // offline → load from cache
        const local = await getCachedRecord(locationData.LOC_ID, locationData.Researcher_mobile);
        if (local) {
          setHasExistingData(true);
          const booths = local.booth_no?.split(",") || [""];
          const parties = local.party?.split(",") || [""];
          const names = local.name?.split(",") || [""];
          const communities = local.community?.split(",") || [""];
          const genders = local.gender?.split(",") || [""];
          const ages = local.age?.split(",") || [""];
          const mobiles = local.mobile?.split(",") || [""];

          const allForms = [];
          const max = Math.max(booths.length, parties.length, names.length, communities.length, genders.length, ages.length, mobiles.length);
          for (let i = 0; i < max; i++) {
            allForms.push({
              booth: booths[i] || "",
              party: parties[i] || "",
              name: names[i] || "",
              community: communities[i] || "",
              gender: genders[i] || "",
              age: ages[i] || "",
              mobile: mobiles[i] || ""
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

  // ✅ Save data (offline-first)
  const saveData = async () => {
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert("Error", "Researcher mobile & Location ID required.");
      return;
    }

    for (let i = 0; i < forms.length; i++) {
      const f = forms[i];
      if (!f.booth.trim() || !f.party.trim() || !f.name.trim() || !f.community.trim() || !f.gender.trim() || !f.age.trim() || !f.mobile.trim()) {
        Alert.alert("Error", `Please fill all fields in Entry ${i + 1}`);
        return;
      }
      if (!/^[0-9]{10}$/.test(f.mobile.trim())) {
        Alert.alert("Error", `Invalid mobile in Entry ${i + 1}`);
        return;
      }
    }

    setIsLoading(true);
    try {
      const payload = {
        booth_no: forms.map(f => f.booth.trim()).join(","),
        party: forms.map(f => f.party.trim()).join(","),
        name_of_booth_agent: forms.map(f => f.name.trim()).join(","),
        community: forms.map(f => f.community.trim()).join(","),
        gender: forms.map(f => f.gender.trim()).join(","),
        age: forms.map(f => f.age.trim()).join(","),
        mobile: forms.map(f => f.mobile.trim()).join(","),
        pc_name: locationData.PC_Name,
        ac_name: locationData.AC_Name,
        village_name: locationData.Village_Name,
        loc_id: locationData.LOC_ID,
        researcher_mobile: parseInt(locationData.Researcher_mobile)
      };

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        if (hasExistingData) {
          await axios.post(`${API_BASE_URL}/update`, payload);
          Alert.alert("Success", "Data updated");
        } else {
          await axios.post(API_BASE_URL, payload);
          Alert.alert("Success", "Data saved");
        }
        await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, payload, 1);
        navigation.navigate("Question25");
      } else {
        await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, payload, 0);
        Alert.alert("Offline", "Data saved locally. It will sync when online.");
        navigation.navigate("Question25");
      }
    } catch (err) {
      console.log("Save error:", err.message);
      Alert.alert("Error", "Failed to save data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (locationData.Researcher_mobile && locationData.LOC_ID) {
      fetchExistingData();
    }
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  const addForm = () => setForms([...forms, { booth: "", party: '', name: '', community: "", gender: '', age: "", mobile: "" }]);
  const removeForm = (i) => setForms(forms.filter((_, idx) => idx !== i).length ? forms.filter((_, idx) => idx !== i) : [{ booth: "", party: '', name: '', community: "", gender: '', age: "", mobile: "" }]);
  const updateFormField = (i, field, val) => {
    const copy = [...forms];
    copy[i][field] = val;
    setForms(copy);
  };

  return (
    <ScrollView style={styles.container}>
      {isLoading && (
        <View style={{ alignItems: "center", marginVertical: 10 }}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={{ marginTop: 5 }}>Loading...</Text>
        </View>
      )}

      <Text style={styles.question}>Booth Agents in the last election</Text>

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
            placeholder="Booth No"
            placeholderTextColor="black"
            value={f.booth}
            onChangeText={t => updateFormField(i, "booth", t)}
          />

          <TextInput style={styles.input}
            placeholder="Party"
            placeholderTextColor="black"
            value={f.party}
            onChangeText={t => updateFormField(i, "party", t)}
          />
          <TextInput style={styles.input}
            placeholder="Name of Booth Agent"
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
            placeholder="Gender"
            placeholderTextColor="black"
            value={f.gender}
            onChangeText={t => updateFormField(i, "gender", t)}
          />

          <TextInput style={styles.input}
            placeholder="Age"
            placeholderTextColor="black"
            keyboardType="numeric"
            value={f.age}
            onChangeText={t => updateFormField(i, "age", t)}
          />

          <TextInput style={styles.input}
            placeholder="Mobile"
            placeholderTextColor="black"
            keyboardType="numeric"
            value={f.mobile}
            onChangeText={t => updateFormField(i, "mobile", t)}
          />

        </View>
      ))}

      <TouchableOpacity style={styles.addBtn} onPress={addForm}>
        <Text style={styles.addBtnText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.nextBtn, isLoading && { backgroundColor: "#ccc" }]} onPress={saveData} disabled={isLoading}>
        <Text style={styles.nextBtnText}>{isLoading ? "Saving..." : "Save & Next"}</Text>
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

export default Question24;
