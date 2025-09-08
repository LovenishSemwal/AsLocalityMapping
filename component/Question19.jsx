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

// const Question19 = () => {
//   const navigation = useNavigation();
//   const [blas, setBlas] = useState([
//     { party: '', name: '', community: '', gender: '', age: '', mobile: '', impact: '' }
//   ]);

//   const handleAddBla = () => {
//     setBlas([
//       ...blas,
//       { party: '', name: '', community: '', gender: '', age: '', mobile: '', impact: '' }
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
//     navigation.navigate("Question20");
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.heading}>Main workers of Other political parties</Text>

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

//           {/* Party */}
//           <TextInput
//             style={styles.input}
//             placeholder="Party"
//             placeholderTextColor="black"
//             value={bla.party}
//             onChangeText={(text) => handleInputChange(index, 'party', text)}
//           />

//           {/* Name of the Worker */}
//           <TextInput
//             style={styles.input}
//             placeholder="Name of the Worker"
//             placeholderTextColor="black"
//             value={bla.name}
//             onChangeText={(text) => handleInputChange(index, 'name', text)}
//           />

//           {/* Community */}
//           <TextInput
//             style={styles.input}
//             placeholder="Community"
//             placeholderTextColor="black"
//             value={bla.community}
//             onChangeText={(text) => handleInputChange(index, 'community', text)}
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

//           {/* Mobile */}
//           <TextInput
//             style={styles.input}
//             placeholder="Mobile"
//             placeholderTextColor="black"
//             keyboardType="phone-pad"
//             value={bla.mobile}
//             onChangeText={(text) => handleInputChange(index, 'mobile', text)}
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

// export default Question19;








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   Alert
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { LocationContext } from "../context/LocationContext";

// const Question19 = () => {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);

//   const [blas, setBlas] = useState([
//     { party: "", name: "", community: "", gender: "", age: "", mobile: "", impact: "" }
//   ]);
//   const [hasExistingData, setHasExistingData] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion19";

//   // Fetch existing records on load
//   useEffect(() => {
//     if (locationData.Researcher_mobile && locationData.LOC_ID) {
//       fetchExistingData();
//     }
//   }, [locationData.Researcher_mobile, locationData.LOC_ID]);

//   const fetchExistingData = async () => {
//     try {
//       setIsLoading(true);
//       const res = await axios.get(
//         `${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`
//       );

//       if (res.data.success && res.data.data.length > 0) {
//         const currentRecords = res.data.data.filter(
//           (r) => r.loc_id === locationData.LOC_ID
//         );

//         if (currentRecords.length > 0) {
//           setHasExistingData(true);

//           const allForms = [];
//           currentRecords.forEach((record) => {
//             const parties = record.party?.split(",").map((x) => x.trim()) || [""];
//             const names = record.name_of_the_worker?.split(",").map((x) => x.trim()) || [""];
//             const communities = record.community?.split(",").map((x) => x.trim()) || [""];
//             const genders = record.gender?.split(",").map((x) => x.trim()) || [""];
//             const ages = record.age?.toString().split(",").map((x) => x.trim()) || [""];
//             const mobiles = record.mobile?.split(",").map((x) => x.trim()) || [""];
//             const impacts = record.impact?.split(",").map((x) => x.trim()) || [""];

//             const max = Math.max(
//               parties.length,
//               names.length,
//               communities.length,
//               genders.length,
//               ages.length,
//               mobiles.length,
//               impacts.length
//             );

//             for (let i = 0; i < max; i++) {
//               allForms.push({
//                 party: parties[i] || "",
//                 name: names[i] || "",
//                 community: communities[i] || "",
//                 gender: genders[i] || "",
//                 age: ages[i] || "",
//                 mobile: mobiles[i] || "",
//                 impact: impacts[i] || ""
//               });
//             }
//           });

//           setBlas(allForms);
//         }
//       }
//     } catch (err) {
//       console.log("Fetch error:", err.response?.data || err.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Handlers
//   const handleAddBla = () => {
//     setBlas([...blas, { party: "", name: "", community: "", gender: "", age: "", mobile: "", impact: "" }]);
//   };

//   const handleRemoveBla = (index) => {
//     const updatedBlas = blas.filter((_, i) => i !== index);
//     setBlas(updatedBlas.length ? updatedBlas : [{ party: "", name: "", community: "", gender: "", age: "", mobile: "", impact: "" }]);
//   };

//   const handleInputChange = (index, field, value) => {
//     const updatedBlas = [...blas];
//     updatedBlas[index][field] = value;
//     setBlas(updatedBlas);
//   };

//   // Save Data
//   const saveData = async () => {
//     if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
//       Alert.alert("Error", "Researcher mobile & Location ID required.");
//       return;
//     }

//     // ✅ Require all fields
//     const invalidEntry = blas.some(
//       (b) =>
//         !b.party.trim() ||
//         !b.name.trim() ||
//         !b.community.trim() ||
//         !b.gender.trim() ||
//         !b.age.trim() ||
//         !b.mobile.trim() ||
//         !b.impact.trim()
//     );

//     if (invalidEntry) {
//       Alert.alert("Error", "All fields are mandatory. Please fill every field.");
//       return;
//     }

//     setIsLoading(true);
//     try {
//       const parties = blas.map((b) => b.party.trim());
//       const names = blas.map((b) => b.name.trim());
//       const communities = blas.map((b) => b.community.trim());
//       const genders = blas.map((b) => b.gender.trim());
//       const ages = blas.map((b) => b.age.trim());
//       const mobiles = blas.map((b) => b.mobile.trim());
//       const impacts = blas.map((b) => b.impact.trim());

//       const payload = {
//         party: parties.join(", "),
//         name_of_the_worker: names.join(", "),
//         community: communities.join(", "),
//         gender: genders.join(", "),
//         age: ages.join(", "),
//         mobile: mobiles.join(", "),
//         impact: impacts.join(", "),
//         pc_name: locationData.PC_Name,
//         ac_name: locationData.AC_Name,
//         village_name: locationData.Village_Name,
//         loc_id: locationData.LOC_ID,
//         researcher_mobile: parseInt(locationData.Researcher_mobile),
//       };

//       const res = hasExistingData
//         ? await axios.post(`${API_BASE_URL}/update`, payload)
//         : await axios.post(API_BASE_URL, payload);

//       if (res.data.success) {
//         Alert.alert("Success", hasExistingData ? "Data updated" : "Data saved", [
//           { text: "OK", onPress: () => navigation.navigate("Question20") }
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
//       <Text style={styles.heading}>Main workers of Other political parties</Text>

//       {blas.map((bla, index) => (
//         <View key={index} style={styles.blaCard}>
//           {/* Remove */}
//           {blas.length > 1 && (
//             <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemoveBla(index)}>
//               <Text style={styles.crossText}>×</Text>
//             </TouchableOpacity>
//           )}

//           <TextInput style={styles.input} placeholder="Party" value={bla.party} onChangeText={(t) => handleInputChange(index, "party", t)} />
//           <TextInput style={styles.input} placeholder="Name of the Worker" value={bla.name} onChangeText={(t) => handleInputChange(index, "name", t)} />
//           <TextInput style={styles.input} placeholder="Community" value={bla.community} onChangeText={(t) => handleInputChange(index, "community", t)} />

//           {/* Gender */}
//           <View style={styles.row}>
//             <Text style={styles.label}>Gender:</Text>
//             {["M", "F", "T"].map((g) => (
//               <TouchableOpacity
//                 key={g}
//                 style={[styles.option, bla.gender === g && styles.selectedOption]}
//                 onPress={() => handleInputChange(index, "gender", g)}
//               >
//                 <Text style={[styles.optionText, bla.gender === g && styles.selectedText]}>{g}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           <TextInput style={styles.input} placeholder="Age" keyboardType="numeric" value={bla.age} onChangeText={(t) => handleInputChange(index, "age", t)} />

//           <TextInput
//             style={styles.input}
//             placeholder="Mobile"
//             keyboardType="phone-pad"
//             value={bla.mobile}
//             maxLength={10}   // ✅ restrict to 10 digits
//             onChangeText={(t) => handleInputChange(index, "mobile", t)}
//           />

//           {/* Impact */}
//           <View style={styles.row}>
//             <Text style={styles.label}>Impact:</Text>
//             {["High", "Med", "Low"].map((status) => (
//               <TouchableOpacity
//                 key={status}
//                 style={[styles.option, bla.impact === status && styles.selectedOption]}
//                 onPress={() => handleInputChange(index, "impact", status)}
//               >
//                 <Text style={[styles.optionText, bla.impact === status && styles.selectedText]}>{status}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </View>
//       ))}

//       <TouchableOpacity style={styles.addMoreBtn} onPress={handleAddBla}>
//         <Text style={styles.addMoreText}>+ Add More</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={styles.nextButton} onPress={saveData} disabled={isLoading}>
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
//   nextButton: { backgroundColor: "#007AFF", paddingVertical: 14, borderRadius: 10, marginTop: 10, alignItems: "center", marginBottom: 40 },
//   nextButtonText: { color: "#fff", fontSize: 16, fontWeight: "600", }
// });

// export default Question19;







////// ------ CODE WITH OFFLINE LOGIC --------//////

import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import { LocationContext } from "../context/LocationContext";
import { getDB } from "../utils/Sqlite";

const Question19 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [blas, setBlas] = useState([
    { party: "", name: "", community: "", gender: "", age: "", mobile: "", impact: "" }
  ]);
  const [hasExistingData, setHasExistingData] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion19";

  // --- SQLite Setup ---
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question19 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        party TEXT,
        name TEXT,
        community TEXT,
        gender TEXT,
        age TEXT,
        mobile TEXT,
        impact TEXT,
        synced INTEGER
      );
    `);
  };

  const upsertLocalRecord = async (locId, researcherMobile, data, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question19 
       (id, loc_id, researcher_mobile, party, name, community, gender, age, mobile, impact, synced)
       VALUES (
         (SELECT id FROM tbl_question19 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?,?,?,?,?,?,?
       );`,
      [
        locId,
        researcherMobile,
        locId,
        researcherMobile,
        data.party,
        data.name_of_the_worker,
        data.community,
        data.gender,
        data.age,
        data.mobile,
        data.impact,
        synced,
      ]
    );
  };

  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question19 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  // --- Save to Server (reusable for sync + online save) ---
  const saveToServer = async (payload) => {
    if (hasExistingData) {
      await axios.post(`${API_BASE_URL}/update`, payload);
    } else {
      await axios.post(API_BASE_URL, payload);
    }
  };

  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question19 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        const payload = {
          party: record.party,
          name_of_the_worker: record.name,
          community: record.community,
          gender: record.gender,
          age: record.age,
          mobile: record.mobile,
          impact: record.impact,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile),
        };
        await saveToServer(payload);
        await upsertLocalRecord(record.loc_id, record.researcher_mobile, payload, 1);
        console.log("Synced offline record:", record);
      } catch (err) {
        console.log("Failed to sync record:", err.message);
      }
    }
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
            const payload = {
              party: record.party || "",
              name_of_the_worker: record.name_of_the_worker || "",
              community: record.community || "",
              gender: record.gender || "",
              age: record.age || "",
              mobile: record.mobile || "",
              impact: record.impact || "",
            };

            await upsertLocalRecord(
              locationData.LOC_ID,
              locationData.Researcher_mobile,
              payload,
              1
            );

            // --- safer array handling ---
            const maxLen = Math.max(
              payload.party.split(",").length,
              payload.name_of_the_worker.split(",").length,
              payload.community.split(",").length,
              payload.gender.split(",").length,
              payload.age.split(",").length,
              payload.mobile.split(",").length,
              payload.impact.split(",").length
            );

            setBlas(
              Array.from({ length: maxLen }).map((_, i) => ({
                party: payload.party.split(",")[i]?.trim() || "",
                name: payload.name_of_the_worker.split(",")[i]?.trim() || "",
                community: payload.community.split(",")[i]?.trim() || "",
                gender: payload.gender.split(",")[i]?.trim() || "",
                age: payload.age.split(",")[i]?.trim() || "",
                mobile: payload.mobile.split(",")[i]?.trim() || "",
                impact: payload.impact.split(",")[i]?.trim() || "",
              }))
            );
          }
        }
      } else {
        const local = await getCachedRecord(locationData.LOC_ID, locationData.Researcher_mobile);
        if (local) {
          setHasExistingData(true);
          const maxLen = Math.max(
            local.party.split(",").length,
            local.name.split(",").length,
            local.community.split(",").length,
            local.gender.split(",").length,
            local.age.split(",").length,
            local.mobile.split(",").length,
            local.impact.split(",").length
          );
          setBlas(
            Array.from({ length: maxLen }).map((_, i) => ({
              party: local.party.split(",")[i]?.trim() || "",
              name: local.name.split(",")[i]?.trim() || "",
              community: local.community.split(",")[i]?.trim() || "",
              gender: local.gender.split(",")[i]?.trim() || "",
              age: local.age.split(",")[i]?.trim() || "",
              mobile: local.mobile.split(",")[i]?.trim() || "",
              impact: local.impact.split(",")[i]?.trim() || "",
            }))
          );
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

  // --- Handlers ---
  const handleAddBla = () => {
    setBlas([...blas, { party: "", name: "", community: "", gender: "", age: "", mobile: "", impact: "" }]);
  };

  const handleRemoveBla = (index) => {
    const updatedBlas = blas.filter((_, i) => i !== index);
    setBlas(updatedBlas.length ? updatedBlas : [{ party: "", name: "", community: "", gender: "", age: "", mobile: "", impact: "" }]);
  };

  const handleInputChange = (index, field, value) => {
    const updatedBlas = [...blas];
    updatedBlas[index][field] = value;
    setBlas(updatedBlas);
  };

  // --- Save Data (Offline First) ---
  const saveData = async () => {
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert("Error", "Researcher mobile & Location ID required.");
      return;
    }

    for (let b of blas) {
      if (!b.party.trim() || !b.name.trim() || !b.community.trim() || !b.gender.trim() || !b.age.trim() || !b.mobile.trim() || !b.impact.trim()) {
        Alert.alert("Error", "All fields are mandatory.");
        return;
      }
      if (isNaN(b.age) || parseInt(b.age) <= 0) {
        Alert.alert("Error", "Age must be a valid number.");
        return;
      }
      if (!/^\d{10}$/.test(b.mobile)) {
        Alert.alert("Error", "Mobile must be a 10-digit number.");
        return;
      }
    }

    setIsLoading(true);
    try {
      const parties = blas.map((b) => b.party.trim());
      const names = blas.map((b) => b.name.trim());
      const communities = blas.map((b) => b.community.trim());
      const genders = blas.map((b) => b.gender.trim());
      const ages = blas.map((b) => b.age.trim());
      const mobiles = blas.map((b) => b.mobile.trim());
      const impacts = blas.map((b) => b.impact.trim());

      const payload = {
        party: parties.join(", "),
        name_of_the_worker: names.join(", "),
        community: communities.join(", "),
        gender: genders.join(", "),
        age: ages.join(", "),
        mobile: mobiles.join(", "),
        impact: impacts.join(", "),
        pc_name: locationData.PC_Name,
        ac_name: locationData.AC_Name,
        village_name: locationData.Village_Name,
        loc_id: locationData.LOC_ID,
        researcher_mobile: parseInt(locationData.Researcher_mobile),
      };

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        await saveToServer(payload);
        Alert.alert("Success", hasExistingData ? "Data updated" : "Data saved");
        await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, payload, 1);
      } else {
        await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, payload, 0);
        Alert.alert("Offline", "Data saved locally. Will sync later.");
      }

      navigation.navigate("Question20");
    } catch (err) {
      console.error("Save error:", err.message);
      Alert.alert("Error", "Failed to save data.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Main workers of Other political parties</Text>

      {isLoading && (
        <View style={{ alignItems: "center", marginBottom: 10 }}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text>Loading...</Text>
        </View>
      )}

      {blas.map((bla, index) => (
        <View key={index} style={styles.blaCard}>
          {blas.length > 1 && (
            <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemoveBla(index)}>
              <Text style={styles.crossText}>×</Text>
            </TouchableOpacity>
          )}

          <TextInput style={styles.input}
            placeholder="Party"
            placeholderTextColor="black"
            value={bla.party}
            onChangeText={(t) => handleInputChange(index, "party", t)}
          />

          <TextInput style={styles.input}
            placeholder="Name of the Worker"
            placeholderTextColor="black"
            value={bla.name}
            onChangeText={(t) => handleInputChange(index, "name", t)}
          />

          <TextInput style={styles.input}
            placeholder="Community"
            placeholderTextColor="black"
            value={bla.community}
            onChangeText={(t) => handleInputChange(index, "community", t)}
          />

          <View style={styles.row}>
            <Text style={styles.label}>Gender:</Text>
            {["M", "F", "T"].map((g) => (
              <TouchableOpacity
                key={g}
                style={[styles.option, bla.gender === g && styles.selectedOption]}
                onPress={() => handleInputChange(index, "gender", g)}
              >
                <Text style={[styles.optionText, bla.gender === g && styles.selectedText]}>{g}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput style={styles.input}
            placeholder="Age"
            placeholderTextColor="black"
            keyboardType="numeric"
            value={bla.age}
            onChangeText={(t) => handleInputChange(index, "age", t)}
          />

          <TextInput style={styles.input}
            placeholder="Mobile"
            placeholderTextColor="black"
            keyboardType="phone-pad" maxLength={10}
            value={bla.mobile}
            onChangeText={(t) => handleInputChange(index, "mobile", t)}
          />

          <View style={styles.row}>
            <Text style={styles.label}>Impact:</Text>
            {["High", "Med", "Low"].map((status) => (
              <TouchableOpacity
                key={status}
                style={[styles.option, bla.impact === status && styles.selectedOption]}
                onPress={() => handleInputChange(index, "impact", status)}
              >
                <Text style={[styles.optionText, bla.impact === status && styles.selectedText]}>{status}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.addMoreBtn} onPress={handleAddBla}>
        <Text style={styles.addMoreText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.nextButton} onPress={saveData} disabled={isLoading}>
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
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, paddingHorizontal: 10, paddingVertical: 8, fontSize: 14, marginBottom: 10, backgroundColor: "#fff" },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  label: { marginRight: 10, fontWeight: "bold", fontSize: 14 },
  option: { borderWidth: 1, borderColor: "#ccc", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, marginHorizontal: 4 },
  selectedOption: { backgroundColor: "#007bff", borderColor: "#007bff" },
  optionText: { color: "#333" },
  selectedText: { color: "#fff", fontWeight: "bold" },
  addMoreBtn: { backgroundColor: "#28a745", padding: 12, borderRadius: 6, alignItems: "center" },
  addMoreText: { color: "#fff", fontWeight: "bold" },
  nextButton: { backgroundColor: "#007AFF", paddingVertical: 14, borderRadius: 10, marginTop: 10, alignItems: "center", marginBottom: 40 },
  nextButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" }
});

export default Question19;
