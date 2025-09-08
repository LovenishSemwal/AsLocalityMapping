//// ------- UI STRUCTURE --------////

// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
// } from 'react-native';
// import { useNavigation } from "@react-navigation/native"

// const Question22 = () => {
//   const navigation = useNavigation();
//   const [blas, setBlas] = useState([
//     {  name: '', impact: '',groups: '', person:'', mobile: '', }
//   ]);

//   const handleAddBla = () => {
//     setBlas([
//       ...blas,
//       {  name: '', impact: '',groups: '', person:'', mobile: '', }
//     ]);
//   };

//   const handleRemoveBla = (index) => {
//     const updatedBlas = blas.filter((_, i) => i !== index);
//     setBlas(updatedBlas);
//   };

//   const handleInputChange = (index, field, value) => {
//     const updatedBlas = [...blas];
//     updatedBlas[index][field] = value;
//     setBlas(updatedBlas);
//   };

//   const handleNext = () => {
//     navigation.navigate("Question23");
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.heading}>Social and political organisations active in the area</Text>

//       {blas.map((bla, index) => (
//         <View key={index} style={styles.blaCard}>
//           {/* Cross Button (Manual) */}
//           {blas.length > 1 && (
//             <TouchableOpacity
//               style={styles.removeBtn}
//               onPress={() => handleRemoveBla(index)}
//             >
//               <Text style={styles.crossText}>×</Text>
//             </TouchableOpacity>
//           )}


//           {/* Name of organization */}
//           <TextInput
//             style={styles.input}
//             placeholder="Name of organization"
//             placeholderTextColor="black"
//             value={bla.name}
//             onChangeText={(text) => handleInputChange(index, 'name', text)}
//           />

//           {/* Impact */}
//           <View style={styles.row}>
//             <Text style={styles.label}>Impact:</Text>
//             {['High', 'Med', 'Low'].map((status) => (
//               <TouchableOpacity
//                 key={status}
//                 style={[
//                   styles.option,
//                   bla.impact === status && styles.selectedOption
//                 ]}
//                 onPress={() => handleInputChange(index, 'impact', status)}
//               >
//                 <Text
//                   style={[
//                     styles.optionText,
//                     bla.impact === status && styles.selectedText
//                   ]}
//                 >
//                   {status}
//                 </Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           {/* Impact in which groups? */}
//           <TextInput
//             style={styles.input}
//             placeholder="Impact in which groups?"
//             placeholderTextColor="black"
//             value={bla.groups}
//             onChangeText={(text) => handleInputChange(index, 'groups', text)}
//           />


//           {/* Important person */}
//           <TextInput
//             style={styles.input}
//             placeholder="Important person"
//             placeholderTextColor="black"
//             value={bla.person}
//             onChangeText={(text) => handleInputChange(index, 'person', text)}
//           />

//           {/* Mobile */}
//           <TextInput
//             style={styles.input}
//             placeholder="Mobile"
//             placeholderTextColor="black"
//             keyboardType="phone-pad"
//             value={bla.mobile}
//             onChangeText={(text) => handleInputChange(index, 'mobile', text)}
//           />


//         </View>
//       ))}

//       {/* Add More Button */}
//       <TouchableOpacity style={styles.addMoreBtn} onPress={handleAddBla}>
//         <Text style={styles.addMoreText}>+ Add More</Text>
//       </TouchableOpacity>

//       {/* Next Button */}
//       <TouchableOpacity
//         style={styles.nextButton}
//         onPress={handleNext}
//       >
//         <Text style={styles.nextButtonText}>Next</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 15,
//     backgroundColor: '#fff',
//   },
//   heading: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 15,
//     textAlign:"center"
//   },
//   blaCard: {
//     backgroundColor: '#f8f9fa',
//     padding: 15,
//     marginBottom: 15,
//     borderRadius: 8,
//     position: 'relative',
//   },
//   removeBtn: {
//     position: 'absolute',
//     top: 5,
//     right: 5,
//     zIndex: 1,
//   },
//   crossText: {
//     fontSize: 22,
//     color: 'red',
//     fontWeight: 'bold',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 6,
//     paddingHorizontal: 10,
//     paddingVertical: 8,
//     fontSize: 14,
//     marginBottom: 10,
//     backgroundColor: '#fff',
//   },
//   row: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 10,
//   },
//   label: {
//     marginRight: 10,
//     fontWeight: 'bold',
//     fontSize: 14,
//   },
//   option: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 6,
//     marginHorizontal: 4,
//   },
//   selectedOption: {
//     backgroundColor: '#007bff',
//     borderColor: '#007bff',
//   },
//   optionText: {
//     color: '#333',
//   },
//   selectedText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   addMoreBtn: {
//     backgroundColor: '#28a745',
//     padding: 12,
//     borderRadius: 6,
//     alignItems: 'center',
//   },
//   addMoreText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   nextButton: {
//     backgroundColor: "#007AFF",
//     paddingVertical: 14,
//     paddingHorizontal: 40,
//     borderRadius: 10,
//     marginTop: 10
//   },
//   nextButtonText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "600",
//     textAlign: "center"
//   },
// });

// export default Question22;








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { LocationContext } from "../context/LocationContext";

// const Question22 = () => {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);

//   const [forms, setForms] = useState([{ name: "", impact: "", groups: "", person: "", mobile: "" }]);
//   const [hasExistingData, setHasExistingData] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion22";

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
//             const names = record.name_of_organization?.split(",").map(x => x.trim()) || [""];
//             const impacts = record.impact?.split(",").map(x => x.trim()) || [""];
//             const groups = record.impact_in_which_groups?.split(",").map(x => x.trim()) || [""];
//             const persons = record.imp_person?.split(",").map(x => x.trim()) || [""];
//             const mobiles = record.mobile?.split(",").map(x => x.trim()) || [""];

//             const max = Math.max(names.length, impacts.length, groups.length, persons.length, mobiles.length);
//             for (let i = 0; i < max; i++) {
//               allForms.push({
//                 name: names[i] || "",
//                 impact: impacts[i] || "",
//                 groups: groups[i] || "",
//                 person: persons[i] || "",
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

//   const addForm = () => setForms([...forms, { name: "", impact: "", groups: "", person: "", mobile: "" }]);
//   const removeForm = (i) => setForms(forms.filter((_, idx) => idx !== i).length ? forms.filter((_, idx) => idx !== i) : [{ name: "", impact: "", groups: "", person: "", mobile: "" }]);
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

//     // Check if all forms are completely filled
//     for (let i = 0; i < forms.length; i++) {
//       const f = forms[i];
//       if (!f.name.trim() || !f.impact.trim() || !f.groups.trim() || !f.person.trim() || !f.mobile.trim()) {
//         Alert.alert("Error", `Please fill all fields in form ${i + 1}`);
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
//       const impacts = forms.map(f => f.impact.trim());
//       const groups = forms.map(f => f.groups.trim());
//       const persons = forms.map(f => f.person.trim());
//       const mobiles = forms.map(f => f.mobile.trim());

//       const payload = {
//         name_of_organization: names.join(", "),
//         impact: impacts.join(", "),
//         impact_in_which_groups: groups.join(", "),
//         imp_person: persons.join(", "),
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
//           { text: "OK", onPress: () => navigation.navigate("Question23") }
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
//       <Text style={styles.heading}>Social and political organisations active in the area</Text>

//       {forms.map((bla, index) => (
//         <View key={index} style={styles.blaCard}>
//           {forms.length > 1 && (
//             <TouchableOpacity style={styles.removeBtn} onPress={() => removeForm(index)}>
//               <Text style={styles.crossText}>×</Text>
//             </TouchableOpacity>
//           )}

//           <TextInput
//             style={styles.input}
//             placeholder="Name of organization"
//             placeholderTextColor="black"
//             value={bla.name}
//             onChangeText={(text) => updateFormField(index, "name", text)}
//           />

//           <View style={styles.row}>
//             <Text style={styles.label}>Impact:</Text>
//             {["High", "Med", "Low"].map((status) => (
//               <TouchableOpacity
//                 key={status}
//                 style={[styles.option, bla.impact === status && styles.selectedOption]}
//                 onPress={() => updateFormField(index, "impact", status)}
//               >
//                 <Text style={[styles.optionText, bla.impact === status && styles.selectedText]}>
//                   {status}
//                 </Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           <TextInput
//             style={styles.input}
//             placeholder="Impact in which groups?"
//             placeholderTextColor="black"
//             value={bla.groups}
//             onChangeText={(text) => updateFormField(index, "groups", text)}
//           />

//           <TextInput
//             style={styles.input}
//             placeholder="Important person"
//             placeholderTextColor="black"
//             value={bla.person}
//             onChangeText={(text) => updateFormField(index, "person", text)}
//           />

//           <TextInput
//             style={styles.input}
//             placeholder="Mobile"
//             placeholderTextColor="black"
//             keyboardType="phone-pad"
//             value={bla.mobile}
//             onChangeText={(text) => updateFormField(index, "mobile", text)}
//           />
//         </View>
//       ))}

//       <TouchableOpacity style={styles.addMoreBtn} onPress={addForm}>
//         <Text style={styles.addMoreText}>+ Add More</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={styles.nextButton} onPress={saveData}>
//         <Text style={styles.nextButtonText}>{isLoading ? "Saving..." : "Save & Next"}</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { padding: 15, backgroundColor: "#fff" },
//   heading: { fontSize: 18, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
//   blaCard: { backgroundColor: "#f8f9fa", padding: 15, marginBottom: 15, borderRadius: 8, position: "relative" },
//   removeBtn: { position: "absolute", top: 5, right: 5, zIndex: 1 },
//   crossText: { fontSize: 22, color: "red", fontWeight: "bold" },
//   input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, paddingHorizontal: 10, paddingVertical: 8, fontSize: 14, marginBottom: 10, backgroundColor: "#fff" },
//   row: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
//   label: { marginRight: 10, fontWeight: "bold", fontSize: 14 },
//   option: { borderWidth: 1, borderColor: "#ccc", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, marginHorizontal: 4 },
//   selectedOption: { backgroundColor: "#007bff", borderColor: "#007bff" },
//   optionText: { color: "#333" },
//   selectedText: { color: "#fff", fontWeight: "bold" },
//   addMoreBtn: { backgroundColor: "#28a745", padding: 12, borderRadius: 6, alignItems: "center" },
//   addMoreText: { color: "#fff", fontWeight: "bold" },
//   nextButton: { backgroundColor: "#007AFF", paddingVertical: 14, paddingHorizontal: 40, borderRadius: 10, marginTop: 10, marginBottom: 40 },
//   nextButtonText: { color: "#fff", fontSize: 16, fontWeight: "600", textAlign: "center" },
// });

// export default Question22;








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

const Question22 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [forms, setForms] = useState([
    { name: "", impact: "", groups: "", person: "", mobile: "" },
  ]);
  const [hasExistingData, setHasExistingData] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion22";

  // ✅ 1. Create local SQLite table
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question22 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        names TEXT,
        impacts TEXT,
        groups TEXT,
        persons TEXT,
        mobiles TEXT,
        synced INTEGER
      );
    `);
  };

  // ✅ 2. Insert/Update local record
  const upsertLocalRecord = async (
    locId,
    researcherMobile,
    names,
    impacts,
    groups,
    persons,
    mobiles,
    synced
  ) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question22 (id, loc_id, researcher_mobile, names, impacts, groups, persons, mobiles, synced)
       VALUES (
         (SELECT id FROM tbl_question22 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?,?,?,?,?
       );`,
      [
        locId,
        researcherMobile,
        locId,
        researcherMobile,
        names,
        impacts,
        groups,
        persons,
        mobiles,
        synced,
      ]
    );
  };

  // ✅ 3. Get cached record if offline
  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question22 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  // ✅ 4. Sync unsynced local records
  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question22 WHERE synced=0;`
    );
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        await saveToServer(record, true); // send to server
        await upsertLocalRecord(
          record.loc_id,
          record.researcher_mobile,
          record.names,
          record.impacts,
          record.groups,
          record.persons,
          record.mobiles,
          1
        ); // mark as synced
        console.log("Synced offline record:", record);
      } catch (err) {
        console.log("Failed to sync record:", err.message);
      }
    }
  };

  // ✅ 5. API save/update logic
  const saveToServer = async (data, fromSync = false) => {
    const payload = {
      name_of_organization: data.names,
      impact: data.impacts,
      impact_in_which_groups: data.groups,
      imp_person: data.persons,
      mobile: data.mobiles,
      pc_name: locationData.PC_Name,
      ac_name: locationData.AC_Name,
      village_name: locationData.Village_Name,
      loc_id: data.loc_id,
      researcher_mobile: parseInt(data.researcher_mobile),
    };

    const res = hasExistingData && !fromSync
      ? await axios.post(`${API_BASE_URL}/update`, payload)
      : await axios.post(API_BASE_URL, payload);

    return res.data;
  };

  // ✅ 6. Fetch existing data (API or local)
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

            const record = currentRecords[0]; // take first since API returns combined
            const names = record.name_of_organization?.split(",").map((x) => x.trim()) || [""];
            const impacts = record.impact?.split(",").map((x) => x.trim()) || [""];
            const groups = record.impact_in_which_groups?.split(",").map((x) => x.trim()) || [""];
            const persons = record.imp_person?.split(",").map((x) => x.trim()) || [""];
            const mobiles = record.mobile?.split(",").map((x) => x.trim()) || [""];

            const allForms = [];
            const max = Math.max(
              names.length,
              impacts.length,
              groups.length,
              persons.length,
              mobiles.length
            );
            for (let i = 0; i < max; i++) {
              allForms.push({
                name: names[i] || "",
                impact: impacts[i] || "",
                groups: groups[i] || "",
                person: persons[i] || "",
                mobile: mobiles[i] || "",
              });
            }

            setForms(allForms);

            // cache as synced
            await upsertLocalRecord(
              locationData.LOC_ID,
              locationData.Researcher_mobile,
              record.name_of_organization,
              record.impact,
              record.impact_in_which_groups,
              record.imp_person,
              record.mobile,
              1
            );
          }
        }
      } else {
        // offline → load from cache
        const local = await getCachedRecord(
          locationData.LOC_ID,
          locationData.Researcher_mobile
        );
        if (local) {
          setHasExistingData(true);
          const names = local.names.split(",");
          const impacts = local.impacts.split(",");
          const groups = local.groups.split(",");
          const persons = local.persons.split(",");
          const mobiles = local.mobiles.split(",");

          const allForms = [];
          const max = Math.max(
            names.length,
            impacts.length,
            groups.length,
            persons.length,
            mobiles.length
          );
          for (let i = 0; i < max; i++) {
            allForms.push({
              name: names[i] || "",
              impact: impacts[i] || "",
              groups: groups[i] || "",
              person: persons[i] || "",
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

  // ✅ 7. Save (offline-first)
  const saveData = async () => {
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert("Error", "Researcher mobile & Location ID required.");
      return;
    }

    // Validate forms
    for (let i = 0; i < forms.length; i++) {
      const f = forms[i];
      if (
        !f.name.trim() ||
        !f.impact.trim() ||
        !f.groups.trim() ||
        !f.person.trim() ||
        !f.mobile.trim()
      ) {
        Alert.alert("Error", `Please fill all fields in form ${i + 1}`);
        return;
      }
      if (!/^[0-9]{10}$/.test(f.mobile.trim())) {
        Alert.alert("Error", `Invalid mobile in form ${i + 1}`);
        return;
      }
    }

    setIsLoading(true);
    try {
      const names = forms.map((f) => f.name.trim()).join(", ");
      const impacts = forms.map((f) => f.impact.trim()).join(", ");
      const groups = forms.map((f) => f.groups.trim()).join(", ");
      const persons = forms.map((f) => f.person.trim()).join(", ");
      const mobiles = forms.map((f) => f.mobile.trim()).join(", ");

      const recordData = {
        loc_id: locationData.LOC_ID,
        researcher_mobile: locationData.Researcher_mobile,
        names,
        impacts,
        groups,
        persons,
        mobiles,
      };

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        await saveToServer(recordData);
        await upsertLocalRecord(
          recordData.loc_id,
          recordData.researcher_mobile,
          recordData.names,
          recordData.impacts,
          recordData.groups,
          recordData.persons,
          recordData.mobiles,
          1
        );
        Alert.alert("Success", hasExistingData ? "Data updated" : "Data saved", [
          { text: "OK", onPress: () => navigation.navigate("Question23") },
        ]);
      } else {
        await upsertLocalRecord(
          recordData.loc_id,
          recordData.researcher_mobile,
          recordData.names,
          recordData.impacts,
          recordData.groups,
          recordData.persons,
          recordData.mobiles,
          0
        );
        Alert.alert("Offline", "Data saved locally. Will sync when online.", [
          { text: "OK", onPress: () => navigation.navigate("Question23") },
        ]);
      }
    } catch (err) {
      console.error("Save error:", err.message);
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

  // UI
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>
        Social and political organisations active in the area
      </Text>

      {isLoading && <ActivityIndicator size="large" color="#007AFF" />}

      {forms.map((bla, index) => (
        <View key={index} style={styles.blaCard}>
          {forms.length > 1 && (
            <TouchableOpacity
              style={styles.removeBtn}
              onPress={() =>
                setForms(
                  forms.filter((_, idx) => idx !== index).length
                    ? forms.filter((_, idx) => idx !== index)
                    : [
                        {
                          name: "",
                          impact: "",
                          groups: "",
                          person: "",
                          mobile: "",
                        },
                      ]
                )
              }
            >
              <Text style={styles.crossText}>×</Text>
            </TouchableOpacity>
          )}

          <TextInput
            style={styles.input}
            placeholder="Name of organization"
            placeholderTextColor="black"
            value={bla.name}
            onChangeText={(text) =>
              setForms((prev) =>
                prev.map((f, i) => (i === index ? { ...f, name: text } : f))
              )
            }
          />

          <View style={styles.row}>
            <Text style={styles.label}>Impact:</Text>
            {["High", "Med", "Low"].map((status) => (
              <TouchableOpacity
                key={status}
                style={[
                  styles.option,
                  bla.impact === status && styles.selectedOption,
                ]}
                onPress={() =>
                  setForms((prev) =>
                    prev.map((f, i) =>
                      i === index ? { ...f, impact: status } : f
                    )
                  )
                }
              >
                <Text
                  style={[
                    styles.optionText,
                    bla.impact === status && styles.selectedText,
                  ]}
                >
                  {status}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={styles.input}
            placeholder="Impact in which groups?"
            placeholderTextColor="black"
            value={bla.groups}
            onChangeText={(text) =>
              setForms((prev) =>
                prev.map((f, i) => (i === index ? { ...f, groups: text } : f))
              )
            }
          />

          <TextInput
            style={styles.input}
            placeholder="Important person"
            placeholderTextColor="black"
            value={bla.person}
            onChangeText={(text) =>
              setForms((prev) =>
                prev.map((f, i) => (i === index ? { ...f, person: text } : f))
              )
            }
          />

          <TextInput
            style={styles.input}
            placeholder="Mobile"
            placeholderTextColor="black"
            keyboardType="phone-pad"
            value={bla.mobile}
            onChangeText={(text) =>
              setForms((prev) =>
                prev.map((f, i) => (i === index ? { ...f, mobile: text } : f))
              )
            }
          />
        </View>
      ))}

      <TouchableOpacity
        style={styles.addMoreBtn}
        onPress={() =>
          setForms([
            ...forms,
            { name: "", impact: "", groups: "", person: "", mobile: "" },
          ])
        }
      >
        <Text style={styles.addMoreText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.nextButton} onPress={saveData}>
        <Text style={styles.nextButtonText}>
          {isLoading ? "Saving..." : "Save & Next"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: "#fff" },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  blaCard: {
    backgroundColor: "#f8f9fa",
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    position: "relative",
  },
  removeBtn: { position: "absolute", top: 5, right: 5, zIndex: 1 },
  crossText: { fontSize: 22, color: "red", fontWeight: "bold" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  label: { marginRight: 10, fontWeight: "bold", fontSize: 14 },
  option: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginHorizontal: 4,
  },
  selectedOption: { backgroundColor: "#007bff", borderColor: "#007bff" },
  optionText: { color: "#333" },
  selectedText: { color: "#fff", fontWeight: "bold" },
  addMoreBtn: {
    backgroundColor: "#28a745",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  addMoreText: { color: "#fff", fontWeight: "bold" },
  nextButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginTop: 10,
    marginBottom: 40,
  },
  nextButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});

export default Question22;
