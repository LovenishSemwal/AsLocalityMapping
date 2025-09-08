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

// const Question21 = () => {
//   const navigation = useNavigation();
//   const [blas, setBlas] = useState([
//     { name: '', gender: '', age: '', community: '', mobile: '',important: '', pol: '', impact: '' }
//   ]);

//   const handleAddBla = () => {
//     setBlas([
//       ...blas,
//       { name: '', gender: '', age: '', community: '', mobile: '',important: '', pol: '', impact: '' }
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
//     navigation.navigate("Question22");
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.heading}>Panchayat members, Ward members, Other elected persons and Important Local People</Text>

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

//           {/* Name of the person */}
//           <TextInput
//             style={styles.input}
//             placeholder="Name of the person"
//             placeholderTextColor="black"
//             value={bla.name}
//             onChangeText={(text) => handleInputChange(index, 'name', text)}
//           />

//           {/* Gender */}
//           <View style={styles.row}>
//             <Text style={styles.label}>Gender:</Text>
//             {['M', 'F', 'T'].map((g) => (
//               <TouchableOpacity
//                 key={g}
//                 style={[
//                   styles.option,
//                   bla.gender === g && styles.selectedOption
//                 ]}
//                 onPress={() => handleInputChange(index, 'gender', g)}
//               >
//                 <Text
//                   style={[
//                     styles.optionText,
//                     bla.gender === g && styles.selectedText
//                   ]}
//                 >
//                   {g}
//                 </Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           {/* Age */}
//           <TextInput
//             style={styles.input}
//             placeholder="Age"
//             placeholderTextColor="black"
//             keyboardType="numeric"
//             value={bla.age}
//             onChangeText={(text) => handleInputChange(index, 'age', text)}
//           />

//           {/* Community */}
//           <TextInput
//             style={styles.input}
//             placeholder="Community"
//             placeholderTextColor="black"
//             value={bla.community}
//             onChangeText={(text) => handleInputChange(index, 'community', text)}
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

//           {/* Why Imp? */}
//           <TextInput
//             style={styles.input}
//             placeholder="Why Imp?"
//             placeholderTextColor="black"
//             value={bla.important}
//             onChangeText={(text) => handleInputChange(index, 'important', text)}
//           />

//           {/* Pol Leaning */}
//           <TextInput
//             style={styles.input}
//             placeholder="Pol Leaning"
//             placeholderTextColor="black"
//             value={bla.pol}
//             onChangeText={(text) => handleInputChange(index, 'pol', text)}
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

// export default Question21;








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from "react";
// import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { LocationContext } from "../context/LocationContext";

// const Question21 = () => {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);

//   const [blas, setBlas] = useState([
//     { name: "", gender: "", age: "", community: "", mobile: "", important: "", pol: "", impact: "" }
//   ]);
//   const [hasExistingData, setHasExistingData] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion21";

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

//           const allBlas = [];
//           currentRecords.forEach(record => {
//             const names = record.name_of_the_person?.split(",").map(x => x.trim()) || [""];
//             const genders = record.gender?.split(",").map(x => x.trim()) || [""];
//             const ages = record.age?.split(",").map(x => x.trim()) || [""];
//             const communities = record.community?.split(",").map(x => x.trim()) || [""];
//             const mobiles = record.mobile?.toString().split(",").map(x => x.trim()) || [""];
//             const importants = record.why_imp?.split(",").map(x => x.trim()) || [""];
//             const pols = record.pol_leaning?.split(",").map(x => x.trim()) || [""];
//             const impacts = record.impact?.split(",").map(x => x.trim()) || [""];

//             const max = Math.max(names.length, genders.length, ages.length, communities.length, mobiles.length, importants.length, pols.length, impacts.length);

//             for (let i = 0; i < max; i++) {
//               allBlas.push({
//                 name: names[i] || "",
//                 gender: genders[i] || "",
//                 age: ages[i] || "",
//                 community: communities[i] || "",
//                 mobile: mobiles[i] || "",
//                 important: importants[i] || "",
//                 pol: pols[i] || "",
//                 impact: impacts[i] || ""
//               });
//             }
//           });

//           setBlas(allBlas);
//         }
//       }
//     } catch (err) {
//       console.log("Fetch error:", err.response?.data || err.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const addBla = () => setBlas([...blas, { name: "", gender: "", age: "", community: "", mobile: "", important: "", pol: "", impact: "" }]);
//   const removeBla = (i) => setBlas(blas.filter((_, idx) => idx !== i).length ? blas.filter((_, idx) => idx !== i) : [{ name: "", gender: "", age: "", community: "", mobile: "", important: "", pol: "", impact: "" }]);
//   const updateBlaField = (i, field, val) => {
//     const copy = [...blas];
//     copy[i][field] = val;
//     setBlas(copy);
//   };

//   const saveData = async () => {
//     if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
//       Alert.alert("Error", "Researcher mobile & Location ID required.");
//       return;
//     }

//     // Check mandatory fields for each entry
//     for (let i = 0; i < blas.length; i++) {
//       const b = blas[i];
//       if (!b.name.trim()) {
//         Alert.alert("Error", `Please enter Name for worker ${i + 1}`);
//         return;
//       }
//       if (!b.gender.trim()) {
//         Alert.alert("Error", `Please enter Gender for worker ${i + 1}`);
//         return;
//       }
//       if (!b.age.trim()) {
//         Alert.alert("Error", `Please enter Age for worker ${i + 1}`);
//         return;
//       }
//       if (!b.community.trim()) {
//         Alert.alert("Error", `Please select Community for worker ${i + 1}`);
//         return;
//       }
//       if (!b.mobile.trim()) {
//         Alert.alert("Error", `Please enter Mobile for worker ${i + 1}`);
//         return;
//       }
//       if (!b.important.trim()) {
//         Alert.alert("Error", `Please enter Importance of worker ${i + 1}`);
//         return;
//       }
//       if (!b.pol.trim()) {
//         Alert.alert("Error", `Please select Pol Leaning for worker ${i + 1}`);
//         return;
//       }
//       if (!b.impact.trim()) {
//         Alert.alert("Error", `Please select Impact for worker ${i + 1}`);
//         return;
//       }

//       // Mobile number must be exactly 10 digits (numeric only)
//       const mobileRegex = /^[0-9]{10}$/;
//       if (!mobileRegex.test(b.mobile.trim())) {
//         Alert.alert("Error", `Please enter a valid 10-digit mobile number for Form ${i + 1}.`);
//         return;
//       }
//     }

//     setIsLoading(true);
//     try {
//       const names = validBlas.map(b => b.name.trim()).filter(Boolean);
//       const genders = validBlas.map(b => b.gender.trim()).filter(Boolean);
//       const ages = validBlas.map(b => b.age.trim()).filter(Boolean);
//       const communities = validBlas.map(b => b.community.trim()).filter(Boolean);
//       const mobiles = validBlas.map(b => b.mobile.trim()).filter(Boolean);
//       const importants = validBlas.map(b => b.important.trim()).filter(Boolean);
//       const pols = validBlas.map(b => b.pol.trim()).filter(Boolean);
//       const impacts = validBlas.map(b => b.impact.trim()).filter(Boolean);

//       const payload = {
//         name_of_the_person: names.join(", "),
//         gender: genders.join(", "),
//         age: ages.join(", "),
//         community: communities.join(", "),
//         mobile: mobiles.join(", "),
//         // mobile: parseInt(mobiles[0] || "0"),  // first mobile
//         why_imp: importants.join(", "),
//         pol_leaning: pols.join(", "),
//         impact: impacts.join(", "),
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
//           { text: "OK", onPress: () => navigation.navigate("Question22") }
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
//       <Text style={styles.heading}>Panchayat members, Ward members, Other elected persons and Important Local People</Text>

//       {blas.map((bla, i) => (
//         <View key={i} style={styles.blaCard}>
//           {blas.length > 1 && (
//             <TouchableOpacity style={styles.removeBtn} onPress={() => removeBla(i)}>
//               <Text style={styles.crossText}>❌</Text>
//             </TouchableOpacity>
//           )}

//           <TextInput style={styles.input} placeholder="Name of the person" value={bla.name} onChangeText={t => updateBlaField(i, "name", t)} />

//           <View style={styles.row}>
//             <Text style={styles.label}>Gender:</Text>
//             {['M', 'F', 'T'].map(g => (
//               <TouchableOpacity
//                 key={g}
//                 style={[styles.option, bla.gender === g && styles.selectedOption]}
//                 onPress={() => updateBlaField(i, "gender", g)}
//               >
//                 <Text style={[styles.optionText, bla.gender === g && styles.selectedText]}>{g}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           <TextInput style={styles.input} placeholder="Age" keyboardType="numeric" value={bla.age} onChangeText={t => updateBlaField(i, "age", t)} />
//           <TextInput style={styles.input} placeholder="Community" value={bla.community} onChangeText={t => updateBlaField(i, "community", t)} />
//           <TextInput style={styles.input} placeholder="Mobile" keyboardType="phone-pad" value={bla.mobile} onChangeText={t => updateBlaField(i, "mobile", t)} />
//           <TextInput style={styles.input} placeholder="Why Imp?" value={bla.important} onChangeText={t => updateBlaField(i, "important", t)} />
//           <TextInput style={styles.input} placeholder="Pol Leaning" value={bla.pol} onChangeText={t => updateBlaField(i, "pol", t)} />

//           <View style={styles.row}>
//             <Text style={styles.label}>Impact:</Text>
//             {['High', 'Med', 'Low'].map(status => (
//               <TouchableOpacity
//                 key={status}
//                 style={[styles.option, bla.impact === status && styles.selectedOption]}
//                 onPress={() => updateBlaField(i, "impact", status)}
//               >
//                 <Text style={[styles.optionText, bla.impact === status && styles.selectedText]}>{status}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </View>
//       ))}

//       <TouchableOpacity style={styles.addMoreBtn} onPress={addBla}>
//         <Text style={styles.addMoreText}>+ Add More</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={[styles.nextButton, isLoading && { backgroundColor: '#ccc' }]} onPress={saveData} disabled={isLoading}>
//         <Text style={styles.nextButtonText}>{isLoading ? "Saving..." : "Save & Next"}</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { padding: 15, backgroundColor: '#fff' },
//   heading: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
//   blaCard: { backgroundColor: '#f8f9fa', padding: 15, marginBottom: 15, borderRadius: 8, position: 'relative' },
//   removeBtn: { position: 'absolute', top: 5, right: 5, zIndex: 1 },
//   crossText: { fontSize: 22, color: 'red', fontWeight: 'bold' },
//   input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 8, fontSize: 14, marginBottom: 10, backgroundColor: '#fff' },
//   row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
//   label: { marginRight: 10, fontWeight: 'bold', fontSize: 14 },
//   option: { borderWidth: 1, borderColor: '#ccc', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, marginHorizontal: 4 },
//   selectedOption: { backgroundColor: '#007bff', borderColor: '#007bff' },
//   optionText: { color: '#333' },
//   selectedText: { color: '#fff', fontWeight: 'bold' },
//   addMoreBtn: { backgroundColor: '#28a745', padding: 12, borderRadius: 6, alignItems: 'center', marginBottom: 10 },
//   addMoreText: { color: '#fff', fontWeight: 'bold' },
//   nextButton: { backgroundColor: "#007AFF", paddingVertical: 14, paddingHorizontal: 40, borderRadius: 10, marginTop: 10, marginBottom: 40 },
//   nextButtonText: { color: "#fff", fontSize: 16, fontWeight: "600", textAlign: "center" },
// });

// export default Question21;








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

const Question21 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [blas, setBlas] = useState([
    { name: "", gender: "", age: "", community: "", mobile: "", important: "", pol: "", impact: "" },
  ]);
  const [hasExistingData, setHasExistingData] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion21";

  // --- SQLite: create table ---
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question21 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        payload TEXT,
        synced INTEGER
      );
    `);
  };

  // --- SQLite: insert/update record ---
  const upsertLocalRecord = async (locId, researcherMobile, payload, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question21 (id, loc_id, researcher_mobile, payload, synced)
       VALUES (
         (SELECT id FROM tbl_question21 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?
       );`,
      [locId, researcherMobile, locId, researcherMobile, JSON.stringify(payload), synced]
    );
  };

  // --- SQLite: get cached record ---
  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question21 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  // --- Sync offline data ---
  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question21 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        const payload = JSON.parse(record.payload);
        await saveToServer(payload, true); // true = silent sync
        await upsertLocalRecord(record.loc_id, record.researcher_mobile, payload, 1);
        console.log("Synced offline record:", record);
      } catch (err) {
        console.log("Failed to sync record:", err.message);
      }
    }
  };

  // --- Fetch existing data ---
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

            // Parse CSV-like strings into array of objects
            const names = record.name_of_the_person?.split(",").map(x => x.trim()) || [""];
            const genders = record.gender?.split(",").map(x => x.trim()) || [""];
            const ages = record.age?.split(",").map(x => x.trim()) || [""];
            const communities = record.community?.split(",").map(x => x.trim()) || [""];
            const mobiles = record.mobile?.toString().split(",").map(x => x.trim()) || [""];
            const importants = record.why_imp?.split(",").map(x => x.trim()) || [""];
            const pols = record.pol_leaning?.split(",").map(x => x.trim()) || [""];
            const impacts = record.impact?.split(",").map(x => x.trim()) || [""];

            const max = Math.max(
              names.length,
              genders.length,
              ages.length,
              communities.length,
              mobiles.length,
              importants.length,
              pols.length,
              impacts.length
            );

            const allBlas = [];
            for (let i = 0; i < max; i++) {
              allBlas.push({
                name: names[i] || "",
                gender: genders[i] || "",
                age: ages[i] || "",
                community: communities[i] || "",
                mobile: mobiles[i] || "",
                important: importants[i] || "",
                pol: pols[i] || "",
                impact: impacts[i] || "",
              });
            }

            setBlas(allBlas);

            // Cache to SQLite as synced
            await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, allBlas, 1);
          }
        }
      } else {
        // Offline: get from local DB
        const local = await getCachedRecord(locationData.LOC_ID, locationData.Researcher_mobile);
        if (local) {
          setBlas(JSON.parse(local.payload));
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

  // --- Save data to server ---
  const saveToServer = async (blasData, silent = false) => {
    const names = blasData.map(b => b.name.trim()).filter(Boolean);
    const genders = blasData.map(b => b.gender.trim()).filter(Boolean);
    const ages = blasData.map(b => b.age.trim()).filter(Boolean);
    const communities = blasData.map(b => b.community.trim()).filter(Boolean);
    const mobiles = blasData.map(b => b.mobile.trim()).filter(Boolean);
    const importants = blasData.map(b => b.important.trim()).filter(Boolean);
    const pols = blasData.map(b => b.pol.trim()).filter(Boolean);
    const impacts = blasData.map(b => b.impact.trim()).filter(Boolean);

    const payload = {
      name_of_the_person: names.join(", "),
      gender: genders.join(", "),
      age: ages.join(", "),
      community: communities.join(", "),
      mobile: mobiles.join(", "),
      why_imp: importants.join(", "),
      pol_leaning: pols.join(", "),
      impact: impacts.join(", "),
      pc_name: locationData.PC_Name,
      ac_name: locationData.AC_Name,
      village_name: locationData.Village_Name,
      loc_id: locationData.LOC_ID,
      researcher_mobile: parseInt(locationData.Researcher_mobile),
    };

    const res = hasExistingData
      ? await axios.post(`${API_BASE_URL}/update`, payload)
      : await axios.post(API_BASE_URL, payload);

    if (!silent) {
      if (res.data.success) {
        Alert.alert("Success", hasExistingData ? "Data updated" : "Data saved", [
          { text: "OK", onPress: () => navigation.navigate("Question22") },
        ]);
      } else {
        Alert.alert("Error", res.data.message || "Save failed");
      }
    }
    return res.data;
  };

  // --- Save with offline-first logic ---
  const saveData = async () => {
    // Validate inputs
    for (let i = 0; i < blas.length; i++) {
      const b = blas[i];
      if (!b.name.trim() || !b.gender.trim() || !b.age.trim() || !b.community.trim() ||
        !b.mobile.trim() || !b.important.trim() || !b.pol.trim() || !b.impact.trim()) {
        Alert.alert("Error", `Please fill all fields for worker ${i + 1}`);
        return;
      }
      const mobileRegex = /^[0-9]{10}$/;
      if (!mobileRegex.test(b.mobile.trim())) {
        Alert.alert("Error", `Invalid mobile for worker ${i + 1}`);
        return;
      }
    }

    try {
      setIsLoading(true);
      const net = await NetInfo.fetch();
      if (net.isConnected) {
        await saveToServer(blas);
        await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, blas, 1);
      } else {
        await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, blas, 0);
        Alert.alert("Offline", "Data saved locally. It will sync when online.");
        navigation.navigate("Question22");
      }
    } catch (err) {
      console.log("Save error:", err.message);
      Alert.alert("Error", "Failed to save data.");
    } finally {
      setIsLoading(false);
    }
  };

  const addBla = () =>
    setBlas([...blas, { name: "", gender: "", age: "", community: "", mobile: "", important: "", pol: "", impact: "" }]);

  const removeBla = (i) =>
    setBlas(
      blas.filter((_, idx) => idx !== i).length
        ? blas.filter((_, idx) => idx !== i)
        : [{ name: "", gender: "", age: "", community: "", mobile: "", important: "", pol: "", impact: "" }]
    );

  const updateBlaField = (i, field, val) => {
    const copy = [...blas];
    copy[i][field] = val;
    setBlas(copy);
  };

  return (
    <ScrollView style={styles.container}>
      {isLoading && <ActivityIndicator size="large" color="#007AFF" style={{ marginVertical: 10 }} />}

      <Text style={styles.heading}>
        Panchayat members, Ward members, Other elected persons and Important Local People
      </Text>

      {blas.map((bla, i) => (
        <View key={i} style={styles.blaCard}>
          {blas.length > 1 && (
            <TouchableOpacity style={styles.removeBtn} onPress={() => removeBla(i)}>
              <Text style={styles.crossText}>❌</Text>
            </TouchableOpacity>
          )}

          <TextInput
            style={styles.input}
            placeholder="Name of the person"
            placeholderTextColor="black"
            value={bla.name}
            onChangeText={(t) => updateBlaField(i, "name", t)}
          />

          <View style={styles.row}>
            <Text style={styles.label}>Gender:</Text>
            {["M", "F", "T"].map((g) => (
              <TouchableOpacity
                key={g}
                style={[styles.option, bla.gender === g && styles.selectedOption]}
                onPress={() => updateBlaField(i, "gender", g)}
              >
                <Text style={[styles.optionText, bla.gender === g && styles.selectedText]}>{g}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={styles.input}
            placeholder="Age"
            placeholderTextColor="black"
            keyboardType="numeric"
            value={bla.age}
            onChangeText={(t) => updateBlaField(i, "age", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Community"
            placeholderTextColor="black"
            value={bla.community}
            onChangeText={(t) => updateBlaField(i, "community", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Mobile"
            placeholderTextColor="black"
            keyboardType="phone-pad"
            value={bla.mobile}
            onChangeText={(t) => updateBlaField(i, "mobile", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Why Imp?"
            placeholderTextColor="black"
            value={bla.important}
            onChangeText={(t) => updateBlaField(i, "important", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Pol Leaning"
            placeholderTextColor="black"
            value={bla.pol}
            onChangeText={(t) => updateBlaField(i, "pol", t)}
          />

          <View style={styles.row}>
            <Text style={styles.label}>Impact:</Text>
            {["High", "Med", "Low"].map((status) => (
              <TouchableOpacity
                key={status}
                style={[styles.option, bla.impact === status && styles.selectedOption]}
                onPress={() => updateBlaField(i, "impact", status)}
              >
                <Text style={[styles.optionText, bla.impact === status && styles.selectedText]}>{status}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.addMoreBtn} onPress={addBla}>
        <Text style={styles.addMoreText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.nextButton, isLoading && { backgroundColor: "#ccc" }]}
        onPress={saveData}
        disabled={isLoading}
      >
        <Text style={styles.nextButtonText}>{isLoading ? "Saving..." : "Save & Next"}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: "#fff" },
  heading: { fontSize: 18, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  blaCard: { backgroundColor: "#f8f9fa", padding: 15, marginBottom: 15, borderRadius: 8, position: "relative" },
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
  option: { borderWidth: 1, borderColor: "#ccc", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, marginHorizontal: 4 },
  selectedOption: { backgroundColor: "#007bff", borderColor: "#007bff" },
  optionText: { color: "#333" },
  selectedText: { color: "#fff", fontWeight: "bold" },
  addMoreBtn: { backgroundColor: "#28a745", padding: 12, borderRadius: 6, alignItems: "center", marginBottom: 10 },
  addMoreText: { color: "#fff", fontWeight: "bold" },
  nextButton: { backgroundColor: "#007AFF", paddingVertical: 14, paddingHorizontal: 40, borderRadius: 10, marginTop: 10, marginBottom: 40 },
  nextButtonText: { color: "#fff", fontSize: 16, fontWeight: "600", textAlign: "center" },
});

export default Question21;
