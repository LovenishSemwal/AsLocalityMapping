//// ------- UI STRUCTURE --------////

// import React, { useState } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
// import { useNavigation } from "@react-navigation/native"

// const Question23 = () => {
//   const navigation = useNavigation();
//   const [forms, setForms] = useState([{ name: "",gender: '', age: '', community: "", party: '', mobile: "", whatsapp: "" }]);

//   const addForm = () => {
//     setForms([...forms, { name: "",gender: '', age: '', community: "", party: '', mobile: "", whatsapp: "" }]);
//   };

//   const removeForm = (index) => {
//     const updatedForms = forms.filter((_, i) => i !== index);
//     setForms(updatedForms);
//   };

//   const handleNext = () => {
//     navigation.navigate("Question24");
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.question}>
//         People active on Social Media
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

//           <TextInput
//             style={styles.input}
//             placeholder="Whatsapp"
//             placeholderTextColor="black"
//             value={form.whatsapp}
//             onChangeText={(text) => {
//               const updatedForms = [...forms];
//               updatedForms[index].whatsapp = text;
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

// export default Question23;








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { LocationContext } from "../context/LocationContext";

// const Question23 = () => {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);

//   const [forms, setForms] = useState([{ name: "", gender: "", age: "", community: "", party: "", mobile: "", whatsapp: "" }]);
//   const [hasExistingData, setHasExistingData] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion23";

//   // Fetch existing data on mount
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
//             const genders = record.gender?.split(",").map(x => x.trim()) || [""];
//             const ages = record.age?.split(",").map(x => x.trim()) || [""];
//             const communities = record.community?.split(",").map(x => x.trim()) || [""];
//             const parties = record.party?.split(",").map(x => x.trim()) || [""];
//             const mobiles = record.mobile?.split(",").map(x => x.trim()) || [""];
//             const whatsapps = record.whatsapp?.split(",").map(x => x.trim()) || [""];


//             const max = Math.max(names.length, genders.length, ages.length, communities.length, parties.length, mobiles.length, whatsapps.length);

//             for (let i = 0; i < max; i++) {
//               allForms.push({
//                 name: names[i] || "",
//                 gender: genders[i] || "",
//                 age: ages[i] || "",
//                 community: communities[i] || "",
//                 party: parties[i] || "",
//                 mobile: mobiles[i] || "",
//                 whatsapp: whatsapps[i] || "",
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

//   const addForm = () => setForms([...forms, { name: "", gender: "", age: "", community: "", party: "", mobile: "", whatsapp: "" }]);
//   const removeForm = (i) => setForms(forms.filter((_, idx) => idx !== i).length ? forms.filter((_, idx) => idx !== i) : [{ name: "", gender: "", age: "", community: "", party: "", mobile: "", whatsapp: "" }]);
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

//     // Check that all fields in every form are filled
//     for (let i = 0; i < forms.length; i++) {
//       const f = forms[i];
//       if (!f.name || !f.gender || !f.age || !f.community || !f.party || !f.mobile || !f.whatsapp) {
//         Alert.alert("Error", `Please fill all fields in Entry ${i + 1}.`);
//         return;
//       }

//       const mobileRegex = /^[0-9]{10}$/;

//       if (!mobileRegex.test(f.mobile.trim())) {
//         Alert.alert("Error", `Please enter a valid 10-digit Mobile number for Entry ${i + 1}.`);
//         return;
//       }

//       if (!mobileRegex.test(f.whatsapp.trim())) {
//         Alert.alert("Error", `Please enter a valid 10-digit WhatsApp number for Entry ${i + 1}.`);
//         return;
//       }

//     }

//     setIsLoading(true);
//     try {
//       const payload = {
//         name_of_the_person: forms.map(f => f.name.trim()).join(","),
//         gender: forms.map(f => f.gender.trim()).join(","),
//         age: forms.map(f => f.age.trim()).join(","),
//         community: forms.map(f => f.community.trim()).join(","),
//         party: forms.map(f => f.party.trim()).join(","),
//         mobile: forms.map(f => f.mobile.trim()).join(","),
//         whatsapp: forms.map(f => f.whatsapp.trim()).join(","),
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
//           { text: "OK", onPress: () => navigation.navigate("Question24") }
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
//       <Text style={styles.question}>People active on Social Media</Text>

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

//           {["name", "gender", "age", "community", "party", "mobile", "whatsapp"].map(field => (
//             <TextInput
//               key={field}
//               style={styles.input}
//               placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
//               value={f[field]}
//               keyboardType={field === "age" || field === "mobile" ? "phone-pad" : "default"}
//               onChangeText={t => updateFormField(i, field, t)}
//             />
//           ))}
//         </View>
//       ))}

//       <TouchableOpacity style={styles.addBtn} onPress={addForm}>
//         <Text style={styles.addBtnText}>+ Add More</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={[styles.nextBtn, isLoading && { opacity: 0.6 }]} onPress={saveData} disabled={isLoading}>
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

// export default Question23;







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
import { getDB } from "../utils/Sqlite";

const Question23 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [forms, setForms] = useState([
    { name: "", gender: "", age: "", community: "", party: "", mobile: "", whatsapp: "" },
  ]);
  const [hasExistingData, setHasExistingData] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion23";

  // ✅ Create table for offline storage
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question23 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        data TEXT, -- store JSON string of forms
        synced INTEGER
      );
    `);
  };

  // ✅ Insert or update locally
  const upsertLocalRecord = async (locId, researcherMobile, data, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question23 (id, loc_id, researcher_mobile, data, synced)
       VALUES (
         (SELECT id FROM tbl_question23 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?
       );`,
      [locId, researcherMobile, locId, researcherMobile, JSON.stringify(data), synced]
    );
  };

  // ✅ Get cached record
  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question23 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  // ✅ Sync unsynced records
  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question23 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        const formsData = JSON.parse(record.data);

        const payload = buildPayload(formsData);

        await axios.post(API_BASE_URL, payload);
        await upsertLocalRecord(record.loc_id, record.researcher_mobile, formsData, 1);
        console.log("Synced offline record:", record);
      } catch (err) {
        console.log("Failed to sync record:", err.message);
      }
    }
  };

  // ✅ Build payload for API
  const buildPayload = (forms) => ({
    name_of_the_person: forms.map(f => f.name.trim()).join(","),
    gender: forms.map(f => f.gender.trim()).join(","),
    age: forms.map(f => f.age.trim()).join(","),
    community: forms.map(f => f.community.trim()).join(","),
    party: forms.map(f => f.party.trim()).join(","),
    mobile: forms.map(f => f.mobile.trim()).join(","),
    whatsapp: forms.map(f => f.whatsapp.trim()).join(","),
    pc_name: locationData.PC_Name,
    ac_name: locationData.AC_Name,
    village_name: locationData.Village_Name,
    loc_id: locationData.LOC_ID,
    researcher_mobile: parseInt(locationData.Researcher_mobile),
  });

  // ✅ Fetch existing data
  const fetchExistingData = async () => {
    try {
      setIsLoading(true);
      await createTable();

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        // sync offline records
        await syncOfflineRecords();

        // fetch from API
        const res = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);
        if (res.data.success && res.data.data.length > 0) {
          const currentRecords = res.data.data.filter(r => r.loc_id === locationData.LOC_ID);
          if (currentRecords.length > 0) {
            setHasExistingData(true);
            const allForms = [];

            currentRecords.forEach(record => {
              const names = record.name_of_the_person?.split(",").map(x => x.trim()) || [""];
              const genders = record.gender?.split(",").map(x => x.trim()) || [""];
              const ages = record.age?.split(",").map(x => x.trim()) || [""];
              const communities = record.community?.split(",").map(x => x.trim()) || [""];
              const parties = record.party?.split(",").map(x => x.trim()) || [""];
              const mobiles = record.mobile?.split(",").map(x => x.trim()) || [""];
              const whatsapps = record.whatsapp?.split(",").map(x => x.trim()) || [""];

              const max = Math.max(
                names.length,
                genders.length,
                ages.length,
                communities.length,
                parties.length,
                mobiles.length,
                whatsapps.length
              );

              for (let i = 0; i < max; i++) {
                allForms.push({
                  name: names[i] || "",
                  gender: genders[i] || "",
                  age: ages[i] || "",
                  community: communities[i] || "",
                  party: parties[i] || "",
                  mobile: mobiles[i] || "",
                  whatsapp: whatsapps[i] || "",
                });
              }
            });

            setForms(allForms);
            // cache as synced
            await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, allForms, 1);
          }
        }
      } else {
        // offline → load from SQLite
        const local = await getCachedRecord(locationData.LOC_ID, locationData.Researcher_mobile);
        if (local) {
          setForms(JSON.parse(local.data));
          setHasExistingData(true);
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

  // ✅ Save Data with offline-first logic
  const saveData = async () => {
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert("Error", "Researcher mobile & Location ID required.");
      return;
    }

    // validate all fields
    for (let i = 0; i < forms.length; i++) {
      const f = forms[i];
      if (!f.name || !f.gender || !f.age || !f.community || !f.party || !f.mobile || !f.whatsapp) {
        Alert.alert("Error", `Please fill all fields in Entry ${i + 1}.`);
        return;
      }

      const mobileRegex = /^[0-9]{10}$/;
      if (!mobileRegex.test(f.mobile.trim())) {
        Alert.alert("Error", `Please enter valid Mobile for Entry ${i + 1}`);
        return;
      }
      if (!mobileRegex.test(f.whatsapp.trim())) {
        Alert.alert("Error", `Please enter valid WhatsApp for Entry ${i + 1}`);
        return;
      }
    }

    setIsLoading(true);
    try {
      const net = await NetInfo.fetch();
      const payload = buildPayload(forms);

      if (net.isConnected) {
        const res = hasExistingData
          ? await axios.post(`${API_BASE_URL}/update`, payload)
          : await axios.post(API_BASE_URL, payload);

        if (res.data.success) {
          Alert.alert("Success", hasExistingData ? "Data updated" : "Data saved", [
            { text: "OK", onPress: () => navigation.navigate("Question24") },
          ]);
        } else {
          Alert.alert("Error", res.data.message || "Save failed");
        }
        await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, forms, 1);
      } else {
        // offline → cache locally
        await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, forms, 0);
        Alert.alert("Offline", "Data saved locally and will sync when online.", [
          { text: "OK", onPress: () => navigation.navigate("Question24") },
        ]);
      }
    } catch (err) {
      console.log("Save error:", err.message);
      Alert.alert("Error", err.message || "Save failed");
    } finally {
      setIsLoading(false);
    }
  };

  // UI
  const addForm = () =>
    setForms([...forms, { name: "", gender: "", age: "", community: "", party: "", mobile: "", whatsapp: "" }]);

  const removeForm = (i) =>
    setForms(
      forms.filter((_, idx) => idx !== i).length
        ? forms.filter((_, idx) => idx !== i)
        : [{ name: "", gender: "", age: "", community: "", party: "", mobile: "", whatsapp: "" }]
    );

  const updateFormField = (i, field, val) => {
    const copy = [...forms];
    copy[i][field] = val;
    setForms(copy);
  };

  return (
    <ScrollView style={styles.container}>
      {isLoading && <ActivityIndicator size="large" color="#007AFF" style={{ marginVertical: 10 }} />}

      <Text style={styles.question}>People active on Social Media</Text>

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

          {["name", "gender", "age", "community", "party", "mobile", "whatsapp"].map((field) => (
            <TextInput
              key={field}
              style={styles.input}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              placeholderTextColor="black"
              value={f[field]}
              keyboardType={field === "age" || field === "mobile" || field === "whatsapp" ? "phone-pad" : "default"}
              onChangeText={(t) => updateFormField(i, field, t)}
            />
          ))}
        </View>
      ))}

      <TouchableOpacity style={styles.addBtn} onPress={addForm}>
        <Text style={styles.addBtnText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.nextBtn, isLoading && { opacity: 0.6 }]}
        onPress={saveData}
        disabled={isLoading}
      >
        <Text style={styles.nextBtnText}>{isLoading ? "Saving..." : "Save & Next"}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  question: { fontSize: 16, fontWeight: "600", marginBottom: 12, textAlign: "center" },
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

export default Question23;
