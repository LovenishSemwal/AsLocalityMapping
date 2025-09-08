//// ------- UI STRUCTURE --------////

// import React, { useState } from 'react';
// import {
//     View,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     StyleSheet,
//     ScrollView,
// } from 'react-native';
// import { useNavigation } from "@react-navigation/native"

// const Question7 = () => {
//     const navigation = useNavigation();
//     const [workers, setWorkers] = useState([
//         { name: '', community: '', gender: '', age: '', mobile: '', impact: '', active: '' }
//     ]);

//     const handleAddWorker = () => {
//         setWorkers([
//             ...workers,
//             { name: '', community: '', gender: '', age: '', mobile: '', impact: '', active: '' }
//         ]);
//     };

//     const handleRemoveWorker = (index) => {
//         const updatedWorkers = workers.filter((_, i) => i !== index);
//         setWorkers(updatedWorkers);
//     };

//     const handleInputChange = (index, field, value) => {
//         const updatedWorkers = [...workers];
//         updatedWorkers[index][field] = value;
//         setWorkers(updatedWorkers);
//     };

//     const handleNext = () => {
//         navigation.navigate("Question8");
//     };

//     return (
//         <ScrollView style={styles.container}>
//             <Text style={styles.heading}>Key Congress Workers in the Area</Text>

//             {workers.map((worker, index) => (
//                 <View key={index} style={styles.workerCard}>
//                     {/* Cross Button (Manual) */}
//                     {workers.length > 1 && (
//                         <TouchableOpacity
//                             style={styles.removeBtn}
//                             onPress={() => handleRemoveWorker(index)}
//                         >
//                             <Text style={styles.crossText}>×</Text>
//                         </TouchableOpacity>
//                     )}

//                     {/* Name */}
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Worker Name"
//                         value={worker.name}
//                         onChangeText={(text) => handleInputChange(index, 'name', text)}
//                     />

//                     {/* Community */}
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Community"
//                         value={worker.community}
//                         onChangeText={(text) => handleInputChange(index, 'community', text)}
//                     />

//                     {/* Gender */}
//                     <View style={styles.row}>
//                         <Text style={styles.label}>Gender:</Text>
//                         {['M', 'F', 'T'].map((g) => (
//                             <TouchableOpacity
//                                 key={g}
//                                 style={[
//                                     styles.option,
//                                     worker.gender === g && styles.selectedOption
//                                 ]}
//                                 onPress={() => handleInputChange(index, 'gender', g)}
//                             >
//                                 <Text
//                                     style={[
//                                         styles.optionText,
//                                         worker.gender === g && styles.selectedText
//                                     ]}
//                                 >
//                                     {g}
//                                 </Text>
//                             </TouchableOpacity>
//                         ))}
//                     </View>

//                     {/* Age */}
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Age"
//                         keyboardType="numeric"
//                         value={worker.age}
//                         onChangeText={(text) => handleInputChange(index, 'age', text)}
//                     />

//                     {/* Mobile */}
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Mobile"
//                         keyboardType="phone-pad"
//                         value={worker.mobile}
//                         onChangeText={(text) => handleInputChange(index, 'mobile', text)}
//                     />

//                     {/* Impact */}
//                     <View style={styles.row}>
//                         <Text style={styles.label}>Impact:</Text>
//                         {['L', 'M', 'G'].map((imp) => (
//                             <TouchableOpacity
//                                 key={imp}
//                                 style={[
//                                     styles.option,
//                                     worker.impact === imp && styles.selectedOption
//                                 ]}
//                                 onPress={() => handleInputChange(index, 'impact', imp)}
//                             >
//                                 <Text
//                                     style={[
//                                         styles.optionText,
//                                         worker.impact === imp && styles.selectedText
//                                     ]}
//                                 >
//                                     {imp}
//                                 </Text>
//                             </TouchableOpacity>
//                         ))}
//                     </View>

//                     {/* Active */}
//                     <View style={styles.row}>
//                         <Text style={styles.label}>Active:</Text>
//                         {['Yes', 'No'].map((status) => (
//                             <TouchableOpacity
//                                 key={status}
//                                 style={[
//                                     styles.option,
//                                     worker.active === status && styles.selectedOption
//                                 ]}
//                                 onPress={() => handleInputChange(index, 'active', status)}
//                             >
//                                 <Text
//                                     style={[
//                                         styles.optionText,
//                                         worker.active === status && styles.selectedText
//                                     ]}
//                                 >
//                                     {status}
//                                 </Text>
//                             </TouchableOpacity>
//                         ))}
//                     </View>
//                 </View>
//             ))}

//             {/* Add More Button */}
//             <TouchableOpacity style={styles.addMoreBtn} onPress={handleAddWorker}>
//                 <Text style={styles.addMoreText}>+ Add More</Text>
//             </TouchableOpacity>

//             {/* Next Button */}
//             <TouchableOpacity
//                 style={styles.nextButton}
//                 onPress={handleNext}
//             >
//                 <Text style={styles.nextButtonText}>Next</Text>
//             </TouchableOpacity>
//         </ScrollView>
//     );
// };
// export default Question7;

// const styles = StyleSheet.create({
//     container: {
//         padding: 15,
//         backgroundColor: '#fff',
//     },
//     heading: {
//         fontSize: 18,
//         fontWeight: 'bold',
//         marginBottom: 15,
//         textAlign:"center"
//     },
//     workerCard: {
//         backgroundColor: '#f8f9fa',
//         padding: 15,
//         marginBottom: 15,
//         borderRadius: 8,
//         position: 'relative',
//     },
//     removeBtn: {
//         position: 'absolute',
//         top: 5,
//         right: 5,
//         zIndex: 1,
//     },
//     crossText: {
//         fontSize: 22,
//         color: 'red',
//         fontWeight: 'bold',
//     },
//     input: {
//         borderWidth: 1,
//         borderColor: '#ccc',
//         borderRadius: 6,
//         paddingHorizontal: 10,
//         paddingVertical: 8,
//         fontSize: 14,
//         marginBottom: 10,
//         backgroundColor: '#fff',
//         color:"black"
//     },
//     row: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         marginBottom: 10,
//     },
//     label: {
//         marginRight: 10,
//         fontWeight: 'bold',
//         fontSize: 14,
//     },
//     option: {
//         borderWidth: 1,
//         borderColor: '#ccc',
//         paddingHorizontal: 12,
//         paddingVertical: 6,
//         borderRadius: 6,
//         marginHorizontal: 4,
//     },
//     selectedOption: {
//         backgroundColor: '#007bff',
//         borderColor: '#007bff',
//     },
//     optionText: {
//         color: '#333',
//     },
//     selectedText: {
//         color: '#fff',
//         fontWeight: 'bold',
//     },
//     addMoreBtn: {
//         backgroundColor: '#28a745',
//         padding: 12,
//         borderRadius: 6,
//         alignItems: 'center',
//     },
//     addMoreText: {
//         color: '#fff',
//         fontWeight: 'bold',
//     },
//     nextButton: {
//         backgroundColor: "#007AFF",
//         paddingVertical: 14,
//         paddingHorizontal: 40,
//         borderRadius: 10,
//         marginTop:10
//     },
//     nextButtonText: {
//         color: "#fff",
//         fontSize: 16,
//         fontWeight: "600",
//         textAlign:"center"
//     },
// });








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from 'react';
// import {
//     View,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     StyleSheet,
//     ScrollView,
//     Alert,
// } from 'react-native';
// import { useNavigation } from "@react-navigation/native";
// import axios from 'axios';
// import { LocationContext } from '../context/LocationContext';

// const Question7 = () => {
//     const navigation = useNavigation();
//     const { locationData } = useContext(LocationContext);

//     const [workers, setWorkers] = useState([
//         { name: '', community: '', gender: '', age: '', mobile: '', impact: '', active: '' }
//     ]);
//     const [hasExistingData, setHasExistingData] = useState(false);
//     const [isLoading, setIsLoading] = useState(false);

//     const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion7";

//     // Fetch existing data on load
//     useEffect(() => {
//         if (locationData.Researcher_mobile && locationData.LOC_ID) {
//             fetchExistingData();
//         }
//     }, [locationData.Researcher_mobile, locationData.LOC_ID]);

//     const fetchExistingData = async () => {
//         try {
//             setIsLoading(true);
//             const res = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);

//             if (res.data.success && res.data.data.length > 0) {
//                 const currentRecords = res.data.data.filter(r => r.loc_id === locationData.LOC_ID);

//                 if (currentRecords.length > 0) {
//                     setHasExistingData(true);

//                     const allWorkers = [];
//                     currentRecords.forEach(record => {
//                         const names = record.worker_name?.split(",").map(x => x.trim()) || [""];
//                         const communities = record.community?.split(",").map(x => x.trim()) || [""];
//                         const genders = record.gender?.split(",").map(x => x.trim()) || [""];
//                         const ages = record.age?.split(",").map(x => x.trim()) || [""];
//                         const mobiles = record.mobile?.split(",").map(x => x.trim()) || [""];
//                         const impacts = record.impact?.split(",").map(x => x.trim()) || [""];
//                         const actives = record.active?.split(",").map(x => x.trim()) || [""];

//                         const max = Math.max(names.length, communities.length, genders.length, ages.length, mobiles.length, impacts.length, actives.length);

//                         for (let i = 0; i < max; i++) {
//                             allWorkers.push({
//                                 name: names[i] || "",
//                                 community: communities[i] || "",
//                                 gender: genders[i] || "",
//                                 age: ages[i] || "",
//                                 mobile: mobiles[i] || "",
//                                 impact: impacts[i] || "",
//                                 active: actives[i] || ""
//                             });
//                         }
//                     });

//                     setWorkers(allWorkers);
//                 }
//             }
//         } catch (err) {
//             console.log("Fetch error:", err.response?.data || err.message);
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     const handleAddWorker = () => {
//         setWorkers([
//             ...workers,
//             { name: '', community: '', gender: '', age: '', mobile: '', impact: '', active: '' }
//         ]);
//     };

//     const handleRemoveWorker = (index) => {
//         const updatedWorkers = workers.filter((_, i) => i !== index);
//         setWorkers(updatedWorkers.length ? updatedWorkers : [
//             { name: '', community: '', gender: '', age: '', mobile: '', impact: '', active: '' }
//         ]);
//     };

//     const handleInputChange = (index, field, value) => {
//         const updatedWorkers = [...workers];
//         updatedWorkers[index][field] = value;
//         setWorkers(updatedWorkers);
//     };

//     const saveData = async () => {
//         if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
//             Alert.alert("Error", "Researcher mobile & Location ID required.");
//             return;
//         }

//         // Mandatory validation for all workers
//         for (let i = 0; i < workers.length; i++) {
//             const w = workers[i];
//             if (!w.name.trim() || !w.community.trim() || !w.gender.trim() || !w.age.trim() ||
//                 !w.mobile.trim() || !w.impact.trim() || !w.active.trim()) {
//                 Alert.alert("Error", `Please fill all fields for worker ${i + 1}.`);
//                 return;
//             }
//             // Mobile number must be exactly 10 digits (numeric only)
//             const mobileRegex = /^[0-9]{10}$/;
//             if (!mobileRegex.test(w.mobile.trim())) {
//                 Alert.alert("Error", `Please enter a valid 10-digit mobile number for Form ${i + 1}.`);
//                 return;
//             }
//         }

//         setIsLoading(true);
//         try {
//             const payload = {
//                 worker_name: workers.map(w => w.name.trim()).join(","),
//                 community: workers.map(w => w.community.trim()).join(","),
//                 gender: workers.map(w => w.gender.trim()).join(","),
//                 age: workers.map(w => w.age.trim()).join(","),
//                 mobile: workers.map(w => w.mobile.trim()).join(","),
//                 impact: workers.map(w => w.impact.trim()).join(","),
//                 active: workers.map(w => w.active.trim()).join(","),
//                 pc_name: locationData.PC_Name,
//                 ac_name: locationData.AC_Name,
//                 village_name: locationData.Village_Name,
//                 loc_id: locationData.LOC_ID,
//                 researcher_mobile: parseInt(locationData.Researcher_mobile)
//             };

//             const res = hasExistingData
//                 ? await axios.post(`${API_BASE_URL}/update`, payload)
//                 : await axios.post(API_BASE_URL, payload);

//             if (res.data.success) {
//                 Alert.alert("Success", hasExistingData ? "Data updated" : "Data saved", [
//                     { text: "OK", onPress: () => navigation.navigate("Question8") }
//                 ]);
//             } else {
//                 Alert.alert("Error", res.data.message || "Save failed");
//             }
//         } catch (err) {
//             console.error("Save error:", err.response?.data || err.message);
//             Alert.alert("Error", err.response?.data?.message || "Save failed");
//         } finally {
//             setIsLoading(false);
//         }
//     };


//     return (
//         <ScrollView style={styles.container}>
//             <Text style={styles.heading}>Key Congress Workers in the Area</Text>

//             {workers.map((worker, index) => (
//                 <View key={index} style={styles.workerCard}>
//                     {workers.length > 1 && (
//                         <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemoveWorker(index)}>
//                             <Text style={styles.crossText}>×</Text>
//                         </TouchableOpacity>
//                     )}

//                     <TextInput
//                         style={styles.input}
//                         placeholder="Worker Name"
//                         value={worker.name}
//                         onChangeText={(text) => handleInputChange(index, 'name', text)}
//                     />
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Community"
//                         value={worker.community}
//                         onChangeText={(text) => handleInputChange(index, 'community', text)}
//                     />

//                     {/* Gender */}
//                     <View style={styles.row}>
//                         <Text style={styles.label}>Gender:</Text>
//                         {['M', 'F', 'T'].map((g) => (
//                             <TouchableOpacity
//                                 key={g}
//                                 style={[styles.option, worker.gender === g && styles.selectedOption]}
//                                 onPress={() => handleInputChange(index, 'gender', g)}
//                             >
//                                 <Text style={[styles.optionText, worker.gender === g && styles.selectedText]}>{g}</Text>
//                             </TouchableOpacity>
//                         ))}
//                     </View>

//                     {/* Age */}
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Age"
//                         keyboardType="numeric"
//                         value={worker.age}
//                         onChangeText={(text) => handleInputChange(index, 'age', text)}
//                     />

//                     {/* Mobile */}
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Mobile"
//                         keyboardType="phone-pad"
//                         value={worker.mobile}
//                         onChangeText={(text) => handleInputChange(index, 'mobile', text)}
//                     />

//                     {/* Impact */}
//                     <View style={styles.row}>
//                         <Text style={styles.label}>Impact:</Text>
//                         {['L', 'M', 'G'].map((imp) => (
//                             <TouchableOpacity
//                                 key={imp}
//                                 style={[styles.option, worker.impact === imp && styles.selectedOption]}
//                                 onPress={() => handleInputChange(index, 'impact', imp)}
//                             >
//                                 <Text style={[styles.optionText, worker.impact === imp && styles.selectedText]}>{imp}</Text>
//                             </TouchableOpacity>
//                         ))}
//                     </View>

//                     {/* Active */}
//                     <View style={styles.row}>
//                         <Text style={styles.label}>Active:</Text>
//                         {['Yes', 'No'].map((status) => (
//                             <TouchableOpacity
//                                 key={status}
//                                 style={[styles.option, worker.active === status && styles.selectedOption]}
//                                 onPress={() => handleInputChange(index, 'active', status)}
//                             >
//                                 <Text style={[styles.optionText, worker.active === status && styles.selectedText]}>{status}</Text>
//                             </TouchableOpacity>
//                         ))}
//                     </View>
//                 </View>
//             ))}

//             <TouchableOpacity style={styles.addMoreBtn} onPress={handleAddWorker}>
//                 <Text style={styles.addMoreText}>+ Add More</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//                 style={[styles.nextButton, isLoading && { backgroundColor: '#ccc' }]}
//                 onPress={saveData}
//                 disabled={isLoading}
//             >
//                 <Text style={styles.nextButtonText}>{isLoading ? "Saving..." : "Next"}</Text>
//             </TouchableOpacity>
//         </ScrollView>
//     );
// };

// export default Question7;

// const styles = StyleSheet.create({
//     container: {
//         padding: 15,
//         backgroundColor: '#fff',
//     },
//     heading: {
//         fontSize: 18,
//         fontWeight: 'bold',
//         marginBottom: 15,
//         textAlign: "center"
//     },
//     workerCard: {
//         backgroundColor: '#f8f9fa',
//         padding: 15,
//         marginBottom: 15,
//         borderRadius: 8,
//         position: 'relative',
//     },
//     removeBtn: {
//         position: 'absolute',
//         top: 5,
//         right: 5,
//         zIndex: 1,
//     },
//     crossText: {
//         fontSize: 22,
//         color: 'red',
//         fontWeight: 'bold',
//     },
//     input: {
//         borderWidth: 1,
//         borderColor: '#ccc',
//         borderRadius: 6,
//         paddingHorizontal: 10,
//         paddingVertical: 8,
//         fontSize: 14,
//         marginBottom: 10,
//         backgroundColor: '#fff',
//         color: "black"
//     },
//     row: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         marginBottom: 10,
//     },
//     label: {
//         marginRight: 10,
//         fontWeight: 'bold',
//         fontSize: 14,
//     },
//     option: {
//         borderWidth: 1,
//         borderColor: '#ccc',
//         paddingHorizontal: 12,
//         paddingVertical: 6,
//         borderRadius: 6,
//         marginHorizontal: 4,
//     },
//     selectedOption: {
//         backgroundColor: '#007bff',
//         borderColor: '#007bff',
//     },
//     optionText: {
//         color: '#333',
//     },
//     selectedText: {
//         color: '#fff',
//         fontWeight: 'bold',
//     },
//     addMoreBtn: {
//         backgroundColor: '#28a745',
//         padding: 12,
//         borderRadius: 6,
//         alignItems: 'center',
//     },
//     addMoreText: {
//         color: '#fff',
//         fontWeight: 'bold',
//     },
//     nextButton: {
//         backgroundColor: "#007AFF",
//         paddingVertical: 14,
//         paddingHorizontal: 40,
//         borderRadius: 10,
//         marginTop: 10,
//         marginBottom: 40
//     },
//     nextButtonText: {
//         color: "#fff",
//         fontSize: 16,
//         fontWeight: "600",
//         textAlign: "center"
//     },
// });







////// ------ CODE WITH OFFLINE LOGIC --------//////

import React, { useState, useEffect, useContext } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Alert,
} from 'react-native';
import { useNavigation } from "@react-navigation/native";
import NetInfo from "@react-native-community/netinfo";
import axios from 'axios';
import { LocationContext } from '../context/LocationContext';
import { getDB } from '../utils/Sqlite';

const Question7 = () => {
    const navigation = useNavigation();
    const { locationData } = useContext(LocationContext);

    const [workers, setWorkers] = useState([
        { name: '', community: '', gender: '', age: '', mobile: '', impact: '', active: '' }
    ]);
    const [hasExistingData, setHasExistingData] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion7";

    // Create local table for offline
    const createTable = async () => {
        const db = await getDB();
        await db.executeSql(
            `CREATE TABLE IF NOT EXISTS tbl_question7 (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                loc_id TEXT,
                researcher_mobile TEXT,
                worker_name TEXT,
                community TEXT,
                gender TEXT,
                age TEXT,
                mobile TEXT,
                impact TEXT,
                active TEXT,
                pc_name TEXT,
                ac_name TEXT,
                village_name TEXT,
                synced INTEGER
            );`
        );
    };

    // Save record locally
    const upsertLocalRecord = async (payload, synced) => {
        const db = await getDB();
        await db.executeSql(
            `INSERT OR REPLACE INTO tbl_question7 
            (id, loc_id, researcher_mobile, worker_name, community, gender, age, mobile, impact, active, pc_name, ac_name, village_name, synced)
            VALUES (
                (SELECT id FROM tbl_question7 WHERE loc_id = ? AND researcher_mobile = ?),
                ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
            )`,
            [
                payload.loc_id,
                payload.researcher_mobile,
                payload.loc_id,
                payload.researcher_mobile,
                payload.worker_name,
                payload.community,
                payload.gender,
                payload.age,
                payload.mobile,
                payload.impact,
                payload.active,
                payload.pc_name,
                payload.ac_name,
                payload.village_name,
                synced
            ]
        );
    };

    // Get cached local record
    const getCachedRecord = async () => {
        const db = await getDB();
        const res = await db.executeSql(
            `SELECT * FROM tbl_question7 WHERE loc_id = ? AND researcher_mobile = ?`,
            [locationData.LOC_ID, locationData.Researcher_mobile]
        );
        if (res[0].rows.length > 0) {
            return res[0].rows.item(0);
        }
        return null;
    };

    // Sync unsynced local records to server
    const syncOfflineRecords = async () => {
        const db = await getDB();
        const res = await db.executeSql(
            `SELECT * FROM tbl_question7 WHERE synced = 0`
        );
        const unsynced = res[0].rows.raw();

        for (let record of unsynced) {
            try {
                const payload = {
                    worker_name: record.worker_name,
                    community: record.community,
                    gender: record.gender,
                    age: record.age,
                    mobile: record.mobile,
                    impact: record.impact,
                    active: record.active,
                    pc_name: record.pc_name,
                    ac_name: record.ac_name,
                    village_name: record.village_name,
                    loc_id: record.loc_id,
                    researcher_mobile: parseInt(record.researcher_mobile)
                };

                await axios.post(`${API_BASE_URL}`, payload);

                await db.executeSql(
                    `UPDATE tbl_question7 SET synced = 1 WHERE id = ?`,
                    [record.id]
                );
            } catch (err) {
                console.log("Sync failed for record:", record.id, err.message);
            }
        }
    };

    // Fetch existing data (API or cache)
    const fetchExistingData = async () => {
        try {
            setIsLoading(true);
            await createTable();

            const state = await NetInfo.fetch();
            if (state.isConnected) {
                await syncOfflineRecords();
                const res = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);

                if (res.data.success && res.data.data.length > 0) {
                    const currentRecords = res.data.data.filter(r => r.loc_id === locationData.LOC_ID);

                    if (currentRecords.length > 0) {
                        setHasExistingData(true);

                        const record = currentRecords[0];

                        const names = record.worker_name?.split(",").map(x => x.trim()) || [""];
                        const communities = record.community?.split(",").map(x => x.trim()) || [""];
                        const genders = record.gender?.split(",").map(x => x.trim()) || [""];
                        const ages = record.age?.split(",").map(x => x.trim()) || [""];
                        const mobiles = record.mobile?.split(",").map(x => x.trim()) || [""];
                        const impacts = record.impact?.split(",").map(x => x.trim()) || [""];
                        const actives = record.active?.split(",").map(x => x.trim()) || [""];

                        const allWorkers = [];
                        const max = Math.max(names.length, communities.length, genders.length, ages.length, mobiles.length, impacts.length, actives.length);

                        for (let i = 0; i < max; i++) {
                            allWorkers.push({
                                name: names[i] || "",
                                community: communities[i] || "",
                                gender: genders[i] || "",
                                age: ages[i] || "",
                                mobile: mobiles[i] || "",
                                impact: impacts[i] || "",
                                active: actives[i] || ""
                            });
                        }

                        setWorkers(allWorkers);

                        await upsertLocalRecord(record, 1);
                    }
                }
            } else {
                const cached = await getCachedRecord();
                if (cached) {
                    setHasExistingData(true);

                    const names = cached.worker_name?.split(",").map(x => x.trim()) || [""];
                    const communities = cached.community?.split(",").map(x => x.trim()) || [""];
                    const genders = cached.gender?.split(",").map(x => x.trim()) || [""];
                    const ages = cached.age?.split(",").map(x => x.trim()) || [""];
                    const mobiles = cached.mobile?.split(",").map(x => x.trim()) || [""];
                    const impacts = cached.impact?.split(",").map(x => x.trim()) || [""];
                    const actives = cached.active?.split(",").map(x => x.trim()) || [""];

                    const allWorkers = [];
                    const max = Math.max(names.length, communities.length, genders.length, ages.length, mobiles.length, impacts.length, actives.length);

                    for (let i = 0; i < max; i++) {
                        allWorkers.push({
                            name: names[i] || "",
                            community: communities[i] || "",
                            gender: genders[i] || "",
                            age: ages[i] || "",
                            mobile: mobiles[i] || "",
                            impact: impacts[i] || "",
                            active: actives[i] || ""
                        });
                    }

                    setWorkers(allWorkers);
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

    const handleAddWorker = () => {
        setWorkers([
            ...workers,
            { name: '', community: '', gender: '', age: '', mobile: '', impact: '', active: '' }
        ]);
    };

    const handleRemoveWorker = (index) => {
        const updatedWorkers = workers.filter((_, i) => i !== index);
        setWorkers(updatedWorkers.length ? updatedWorkers : [
            { name: '', community: '', gender: '', age: '', mobile: '', impact: '', active: '' }
        ]);
    };

    const handleInputChange = (index, field, value) => {
        const updatedWorkers = [...workers];
        updatedWorkers[index][field] = value;
        setWorkers(updatedWorkers);
    };

    const saveData = async () => {
        if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
            Alert.alert("Error", "Researcher mobile & Location ID required.");
            return;
        }

        // Mandatory validation for all workers
        for (let i = 0; i < workers.length; i++) {
            const w = workers[i];
            if (!w.name.trim() || !w.community.trim() || !w.gender.trim() || !w.age.trim() ||
                !w.mobile.trim() || !w.impact.trim() || !w.active.trim()) {
                Alert.alert("Error", `Please fill all fields for worker ${i + 1}.`);
                return;
            }
            const mobileRegex = /^[0-9]{10}$/;
            if (!mobileRegex.test(w.mobile.trim())) {
                Alert.alert("Error", `Please enter a valid 10-digit mobile number for Form ${i + 1}.`);
                return;
            }
        }

        setIsLoading(true);
        try {
            const payload = {
                worker_name: workers.map(w => w.name.trim()).join(","),
                community: workers.map(w => w.community.trim()).join(","),
                gender: workers.map(w => w.gender.trim()).join(","),
                age: workers.map(w => w.age.trim()).join(","),
                mobile: workers.map(w => w.mobile.trim()).join(","),
                impact: workers.map(w => w.impact.trim()).join(","),
                active: workers.map(w => w.active.trim()).join(","),
                pc_name: locationData.PC_Name,
                ac_name: locationData.AC_Name,
                village_name: locationData.Village_Name,
                loc_id: locationData.LOC_ID,
                researcher_mobile: parseInt(locationData.Researcher_mobile)
            };

            const state = await NetInfo.fetch();
            if (state.isConnected) {
                const res = hasExistingData
                    ? await axios.post(`${API_BASE_URL}/update`, payload)
                    : await axios.post(API_BASE_URL, payload);

                if (res.data.success) {
                    await upsertLocalRecord(payload, 1);
                    Alert.alert("Success", hasExistingData ? "Data updated" : "Data saved", [
                        { text: "OK", onPress: () => navigation.navigate("Question8") }
                    ]);
                } else {
                    Alert.alert("Error", res.data.message || "Save failed");
                }
            } else {
                await upsertLocalRecord(payload, 0);
                Alert.alert("Saved Offline", "Data stored locally. Will sync when online.", [
                    { text: "OK", onPress: () => navigation.navigate("Question8") }
                ]);
            }
        } catch (err) {
            console.error("Save error:", err.message);
            Alert.alert("Error", "Save failed");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.heading}>Key Congress Workers in the Area</Text>

            {workers.map((worker, index) => (
                <View key={index} style={styles.workerCard}>
                    {workers.length > 1 && (
                        <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemoveWorker(index)}>
                            <Text style={styles.crossText}>×</Text>
                        </TouchableOpacity>
                    )}

                    <TextInput
                        style={styles.input}
                        placeholder="Worker Name"
                        placeholderTextColor="black"
                        value={worker.name}
                        onChangeText={(text) => handleInputChange(index, 'name', text)}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Community"
                        placeholderTextColor="black"
                        value={worker.community}
                        onChangeText={(text) => handleInputChange(index, 'community', text)}
                    />

                    {/* Gender */}
                    <View style={styles.row}>
                        <Text style={styles.label}>Gender:</Text>
                        {['M', 'F', 'T'].map((g) => (
                            <TouchableOpacity
                                key={g}
                                style={[styles.option, worker.gender === g && styles.selectedOption]}
                                onPress={() => handleInputChange(index, 'gender', g)}
                            >
                                <Text style={[styles.optionText, worker.gender === g && styles.selectedText]}>{g}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Age */}
                    <TextInput
                        style={styles.input}
                        placeholder="Age"
                        placeholderTextColor="black"
                        keyboardType="numeric"
                        value={worker.age}
                        onChangeText={(text) => handleInputChange(index, 'age', text)}
                    />

                    {/* Mobile */}
                    <TextInput
                        style={styles.input}
                        placeholder="Mobile"
                        placeholderTextColor="black"
                        keyboardType="phone-pad"
                        value={worker.mobile}
                        onChangeText={(text) => handleInputChange(index, 'mobile', text)}
                    />

                    {/* Impact */}
                    <View style={styles.row}>
                        <Text style={styles.label}>Impact:</Text>
                        {['L', 'M', 'G'].map((imp) => (
                            <TouchableOpacity
                                key={imp}
                                style={[styles.option, worker.impact === imp && styles.selectedOption]}
                                onPress={() => handleInputChange(index, 'impact', imp)}
                            >
                                <Text style={[styles.optionText, worker.impact === imp && styles.selectedText]}>{imp}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Active */}
                    <View style={styles.row}>
                        <Text style={styles.label}>Active:</Text>
                        {['Yes', 'No'].map((status) => (
                            <TouchableOpacity
                                key={status}
                                style={[styles.option, worker.active === status && styles.selectedOption]}
                                onPress={() => handleInputChange(index, 'active', status)}
                            >
                                <Text style={[styles.optionText, worker.active === status && styles.selectedText]}>{status}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            ))}

            <TouchableOpacity style={styles.addMoreBtn} onPress={handleAddWorker}>
                <Text style={styles.addMoreText}>+ Add More</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.nextButton, isLoading && { backgroundColor: '#ccc' }]}
                onPress={saveData}
                disabled={isLoading}
            >
                <Text style={styles.nextButtonText}>{isLoading ? "Saving..." : "Next"}</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

export default Question7;

const styles = StyleSheet.create({
    container: {
        padding: 15,
        backgroundColor: '#fff',
    },
    heading: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: "center"
    },
    workerCard: {
        backgroundColor: '#f8f9fa',
        padding: 15,
        marginBottom: 15,
        borderRadius: 8,
        position: 'relative',
    },
    removeBtn: {
        position: 'absolute',
        top: 5,
        right: 5,
        zIndex: 1,
    },
    crossText: {
        fontSize: 22,
        color: 'red',
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 6,
        paddingHorizontal: 10,
        paddingVertical: 8,
        fontSize: 14,
        marginBottom: 10,
        backgroundColor: '#fff',
        color: "black"
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    label: {
        marginRight: 10,
        fontWeight: 'bold',
        fontSize: 14,
    },
    option: {
        borderWidth: 1,
        borderColor: '#ccc',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
        marginHorizontal: 4,
    },
    selectedOption: {
        backgroundColor: '#007bff',
        borderColor: '#007bff',
    },
    optionText: {
        color: '#333',
    },
    selectedText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    addMoreBtn: {
        backgroundColor: '#28a745',
        padding: 12,
        borderRadius: 6,
        alignItems: 'center',
    },
    addMoreText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    nextButton: {
        backgroundColor: "#007AFF",
        paddingVertical: 14,
        paddingHorizontal: 40,
        borderRadius: 10,
        marginTop: 10,
        marginBottom: 40
    },
    nextButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
        textAlign: "center"
    },
});
