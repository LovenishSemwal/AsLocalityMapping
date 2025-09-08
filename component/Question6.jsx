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

// const Question6 = () => {
//     const navigation = useNavigation();
//     const [officials, setOfficials] = useState([
//         { name: '', community: '',designation: '', gender: '', age: '', mobile: '', active: '' }
//     ]);

//     const handleAddOfficials = () => {
//         setOfficials([
//             ...officials,
//             { name: '', community: '', designation: '', gender: '', age: '', mobile: '', active: '' }
//         ]);
//     };

//     const handleRemoveOfficials = (index) => {
//         const updatedOfficials = officials.filter((_, i) => i !== index);
//         setOfficials(updatedOfficials);
//     };

//     const handleInputChange = (index, field, value) => {
//         const updatedOfficials = [...officials];
//         updatedOfficials[index][field] = value;
//         setOfficials(updatedOfficials);
//     };

//     const handleNext = () => {
//         navigation.navigate("Question7");
//     };

//     return (
//         <ScrollView style={styles.container}>
//             <Text style={styles.heading}>Sarpanch Name/ Secretary and Other Elected Officials</Text>

//             {officials.map((officials, index) => (
//                 <View key={index} style={styles.officialCard}>
//                     {/* Cross Button (Manual) */}
//                     {officials.length > 1 && (
//                         <TouchableOpacity
//                             style={styles.removeBtn}
//                             onPress={() => handleRemoveOfficials(index)}
//                         >
//                             <Text style={styles.crossText}>×</Text>
//                         </TouchableOpacity>
//                     )}

//                     {/* Name */}
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Name"
//                         placeholderTextColor="black"
//                         value={officials.name}
//                         onChangeText={(text) => handleInputChange(index, 'name', text)}
//                     />

//                     {/* Community */}
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Community"
//                         placeholderTextColor="black"
//                         value={officials.community}
//                         onChangeText={(text) => handleInputChange(index, 'community', text)}
//                     />

//                     {/* Designation */}
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Designation"
//                         placeholderTextColor="black"
//                         value={officials.designation}
//                         onChangeText={(text) => handleInputChange(index, 'designation', text)}
//                     />

//                     {/* Gender */}
//                     <View style={styles.row}>
//                         <Text style={styles.label}>Gender:</Text>
//                         {['M', 'F', 'T'].map((g) => (
//                             <TouchableOpacity
//                                 key={g}
//                                 style={[
//                                     styles.option,
//                                     officials.gender === g && styles.selectedOption
//                                 ]}
//                                 onPress={() => handleInputChange(index, 'gender', g)}
//                             >
//                                 <Text
//                                     style={[
//                                         styles.optionText,
//                                         officials.gender === g && styles.selectedText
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
//                         placeholderTextColor="black"
//                         value={officials.age}
//                         onChangeText={(text) => handleInputChange(index, 'age', text)}
//                     />

//                     {/* Mobile */}
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Mobile"
//                         placeholderTextColor="black"
//                         keyboardType="phone-pad"
//                         value={officials.mobile}
//                         onChangeText={(text) => handleInputChange(index, 'mobile', text)}
//                     />



//                     {/* Active */}
//                     <View style={styles.row}>
//                         <Text style={styles.label}>Active:</Text>
//                         {['Yes', 'No'].map((status) => (
//                             <TouchableOpacity
//                                 key={status}
//                                 style={[
//                                     styles.option,
//                                     officials.active === status && styles.selectedOption
//                                 ]}
//                                 onPress={() => handleInputChange(index, 'active', status)}
//                             >
//                                 <Text
//                                     style={[
//                                         styles.optionText,
//                                         officials.active === status && styles.selectedText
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
//             <TouchableOpacity style={styles.addMoreBtn} onPress={handleAddOfficials}>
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
//     officialCard: {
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
//         top:0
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

// export default Question6;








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
// import { LocationContext } from '../context/LocationContext'; // adjust path

// const Question6 = () => {
//     const navigation = useNavigation();
//     const { locationData } = useContext(LocationContext);
//     const [officials, setOfficials] = useState([
//         { name: '', community: '', designation: '', gender: '', age: '', mobile: '' }
//     ]);
//     const [existingRecords, setExistingRecords] = useState([]);
//     const [isLoading, setIsLoading] = useState(false);
//     const [hasExistingData, setHasExistingData] = useState(false);

//     const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion6";

//     // Fetch existing data when component mounts
//     useEffect(() => {
//         if (locationData.Researcher_mobile) {
//             fetchExistingData();
//         }
//     }, [locationData.Researcher_mobile]);

//     const fetchExistingData = async () => {
//         try {
//             setIsLoading(true);
//             const response = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);

//             if (response.data.success && response.data.data.length > 0) {
//                 const currentLocationRecords = response.data.data.filter(
//                     record => record.loc_id === locationData.LOC_ID
//                 );

//                 if (currentLocationRecords.length > 0) {
//                     setExistingRecords(currentLocationRecords);
//                     setHasExistingData(true);

//                     const firstRecord = currentLocationRecords[0];

//                     // Split comma-separated fields into arrays
//                     const names = firstRecord.name?.split(',').map(s => s.trim()) || [''];
//                     const communities = firstRecord.community?.split(',').map(s => s.trim()) || [''];
//                     const designations = firstRecord.designation?.split(',').map(s => s.trim()) || [''];
//                     const genders = firstRecord.gender?.split(',').map(s => s.trim()) || [''];
//                     const ages = firstRecord.age?.split(',').map(s => s.trim()) || [''];
//                     const mobiles = firstRecord.mobile?.split(',').map(s => s.trim()) || [''];

//                     // Determine the maximum length
//                     const maxLength = Math.max(names.length, communities.length, designations.length, genders.length, ages.length, mobiles.length);

//                     // Build array of objects for each official
//                     const formattedOfficials = [];
//                     for (let i = 0; i < maxLength; i++) {
//                         formattedOfficials.push({
//                             name: names[i] || '',
//                             community: communities[i] || '',
//                             designation: designations[i] || '',
//                             gender: genders[i] || '',
//                             age: ages[i] || '',
//                             mobile: mobiles[i] || '',
//                         });
//                     }

//                     setOfficials(formattedOfficials);
//                 }
//             }
//         } catch (error) {
//             console.log("No existing data found or error:", error.response?.data?.message || error.message);
//             setHasExistingData(false);
//         } finally {
//             setIsLoading(false);
//         }
//     };


//     const handleAddOfficials = () => {
//         setOfficials([
//             ...officials,
//             { name: '', community: '', designation: '', gender: '', age: '', mobile: '' }
//         ]);
//     };

//     const handleRemoveOfficials = (index) => {
//         const updatedOfficials = officials.filter((_, i) => i !== index);
//         setOfficials(updatedOfficials.length > 0 ? updatedOfficials : [
//             { name: '', community: '', designation: '', gender: '', age: '', mobile: '' }
//         ]);
//     };

//     const handleInputChange = (index, field, value) => {
//         const updatedOfficials = [...officials];
//         updatedOfficials[index][field] = value;
//         setOfficials(updatedOfficials);
//     };

//     const createRecord = async (combinedData) => {
//         try {
//             const payload = {
//                 ...combinedData,
//                 pc_name: locationData.PC_Name,
//                 ac_name: locationData.AC_Name,
//                 village_name: locationData.Village_Name,
//                 loc_id: locationData.LOC_ID,
//                 researcher_mobile: parseInt(locationData.Researcher_mobile)
//             };
//             const response = await axios.post(API_BASE_URL, payload);
//             return response.data;
//         } catch (error) {
//             throw error;
//         }
//     };

//     const updateRecord = async (combinedData) => {
//         try {
//             const payload = {
//                 ...combinedData,
//                 pc_name: locationData.PC_Name,
//                 ac_name: locationData.AC_Name,
//                 village_name: locationData.Village_Name,
//                 loc_id: locationData.LOC_ID,
//                 researcher_mobile: parseInt(locationData.Researcher_mobile)
//             };
//             const response = await axios.post(`${API_BASE_URL}/update`, payload);
//             return response.data;
//         } catch (error) {
//             throw error;
//         }
//     };

//     const handleNext = async () => {
//     if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
//         Alert.alert("Error", "Researcher mobile and Location ID are required.");
//         return;
//     }

//     // Check every official entry has all required fields filled
//     for (let i = 0; i < officials.length; i++) {
//         const o = officials[i];

//         if (
//             !o.name.trim() ||
//             !o.community.trim() ||
//             !o.designation.trim() ||
//             !o.gender.trim() ||
//             !o.age.trim() ||
//             !o.mobile.trim()
//         ) {
//             Alert.alert("Error", `Please fill all fields for Official ${i + 1}.`);
//             return;
//         }

//         // Mobile number must be exactly 10 digits (numeric only)
//         const mobileRegex = /^[0-9]{10}$/;
//         if (!mobileRegex.test(o.mobile.trim())) {
//             Alert.alert("Error", `Please enter a valid 10-digit mobile number for Form ${i + 1}.`);
//             return;
//         }
//     }

//     setIsLoading(true);
//     try {
//         // Prepare combined data
//         const combinedData = officials.map(o => ({
//             name: o.name.trim(),
//             community: o.community.trim(),
//             designation: o.designation.trim(),
//             gender: o.gender.trim(),
//             age: o.age.trim(),
//             mobile: o.mobile.trim(),
//         }));

//         const payload = {
//             name: combinedData.map(o => o.name).join(', '),
//             community: combinedData.map(o => o.community).join(', '),
//             designation: combinedData.map(o => o.designation).join(', '),
//             gender: combinedData.map(o => o.gender).join(', '),
//             age: combinedData.map(o => o.age).join(', '),
//             mobile: combinedData.map(o => o.mobile).join(', '),
//         };

//         let result;
//         if (hasExistingData) {
//             result = await updateRecord(payload);
//         } else {
//             result = await createRecord(payload);
//         }

//         if (result.success) {
//             Alert.alert(
//                 "Success",
//                 hasExistingData ? "Data updated successfully!" : "Data saved successfully!",
//                 [{ text: "OK", onPress: () => navigation.navigate("Question7") }]
//             );
//         } else {
//             Alert.alert("Error", result.message || "Failed to save data.");
//         }
//     } catch (error) {
//         console.error("Error saving data:", error);
//         Alert.alert("Error", error.response?.data?.message || "Failed to save data. Please try again.");
//     } finally {
//         setIsLoading(false);
//     }
// };



//     return (
//         <ScrollView style={styles.container}>
//             <Text style={styles.heading}>Sarpanch Name/ Secretary and Other Elected Officials</Text>

//             {isLoading && <Text style={{ textAlign: 'center', marginVertical: 10 }}>Loading...</Text>}

//             {officials.map((official, index) => (
//                 <View key={index} style={styles.officialCard}>
//                     {officials.length > 1 && (
//                         <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemoveOfficials(index)}>
//                             <Text style={styles.crossText}>×</Text>
//                         </TouchableOpacity>
//                     )}
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Name"
//                         placeholderTextColor="black"
//                         value={official.name}
//                         onChangeText={(text) => handleInputChange(index, 'name', text)}
//                     />
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Community"
//                         placeholderTextColor="black"
//                         value={official.community}
//                         onChangeText={(text) => handleInputChange(index, 'community', text)}
//                     />
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Designation"
//                         placeholderTextColor="black"
//                         value={official.designation}
//                         onChangeText={(text) => handleInputChange(index, 'designation', text)}
//                     />
//                     <View style={styles.row}>
//                         <Text style={styles.label}>Gender:</Text>
//                         {['M', 'F', 'T'].map((g) => (
//                             <TouchableOpacity
//                                 key={g}
//                                 style={[styles.option, official.gender === g && styles.selectedOption]}
//                                 onPress={() => handleInputChange(index, 'gender', g)}
//                             >
//                                 <Text style={[styles.optionText, official.gender === g && styles.selectedText]}>{g}</Text>
//                             </TouchableOpacity>
//                         ))}
//                     </View>
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Age"
//                         keyboardType="numeric"
//                         placeholderTextColor="black"
//                         value={official.age}
//                         onChangeText={(text) => handleInputChange(index, 'age', text)}
//                     />
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Mobile"
//                         placeholderTextColor="black"
//                         keyboardType="phone-pad"
//                         value={official.mobile}
//                         onChangeText={(text) => handleInputChange(index, 'mobile', text)}
//                     />
//                 </View>
//             ))}

//             <TouchableOpacity style={styles.addMoreBtn} onPress={handleAddOfficials}>
//                 <Text style={styles.addMoreText}>+ Add More</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
//                 <Text style={styles.nextButtonText}>{isLoading ? "Saving..." : "Next"}</Text>
//             </TouchableOpacity>
//         </ScrollView>
//     );
// };

// // Keep original styles from Question6
// const styles = StyleSheet.create({
//     container: { padding: 15, backgroundColor: '#fff' },
//     heading: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: "center" },
//     officialCard: { backgroundColor: '#f8f9fa', padding: 15, marginBottom: 15, borderRadius: 8, position: 'relative' },
//     removeBtn: { position: 'absolute', top: 5, right: 5, zIndex: 1 },
//     crossText: { fontSize: 22, color: 'red', fontWeight: 'bold', top: 0 },
//     input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 8, fontSize: 14, marginBottom: 10, backgroundColor: '#fff', color: "black" },
//     row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
//     label: { marginRight: 10, fontWeight: 'bold', fontSize: 14 },
//     option: { borderWidth: 1, borderColor: '#ccc', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, marginHorizontal: 4 },
//     selectedOption: { backgroundColor: '#007bff', borderColor: '#007bff' },
//     optionText: { color: '#333' },
//     selectedText: { color: '#fff', fontWeight: 'bold' },
//     addMoreBtn: { backgroundColor: '#28a745', padding: 12, borderRadius: 6, alignItems: 'center' },
//     addMoreText: { color: '#fff', fontWeight: 'bold' },
//     nextButton: { backgroundColor: "#007AFF", paddingVertical: 14, paddingHorizontal: 40, borderRadius: 10, marginTop: 10, marginBottom: 40 },
//     nextButtonText: { color: "#fff", fontSize: 16, fontWeight: "600", textAlign: "center" },
// });

// export default Question6;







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
    ActivityIndicator,
} from 'react-native';
import { useNavigation } from "@react-navigation/native";
import axios from 'axios';
import NetInfo from '@react-native-community/netinfo';
import { LocationContext } from '../context/LocationContext';
import { getDB } from '../utils/Sqlite';

const Question6 = () => {
    const navigation = useNavigation();
    const { locationData } = useContext(LocationContext);
    const [officials, setOfficials] = useState([
        { name: '', community: '', designation: '', gender: '', age: '', mobile: '' }
    ]);
    const [existingRecord, setExistingRecord] = useState(null);
    const [loading, setLoading] = useState(false);

    const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion6";

    //  Create local table for offline storage (same structure as Question1)
    const createTable = async () => {
        const db = await getDB();
        await db.executeSql(`
            CREATE TABLE IF NOT EXISTS tbl_question6 (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                loc_id TEXT,
                researcher_mobile TEXT,
                name TEXT,
                community TEXT,
                designation TEXT,
                gender TEXT,
                age TEXT,
                mobile TEXT,
                synced INTEGER
            );
        `);
    };

    // Insert or update locally (fixed logic - same as Question1 pattern)
    const upsertLocalRecord = async (locId, researcherMobile, combinedData, synced) => {
        const db = await getDB();
        await db.executeSql(
            `INSERT OR REPLACE INTO tbl_question6 (id, loc_id, researcher_mobile, name, community, designation, gender, age, mobile, synced)
             VALUES (
               (SELECT id FROM tbl_question6 WHERE loc_id=? AND researcher_mobile=?),
               ?,?,?,?,?,?,?,?,?
             );`,
            [
                locId, researcherMobile, 
                locId, researcherMobile,
                combinedData.name, 
                combinedData.community, 
                combinedData.designation, 
                combinedData.gender, 
                combinedData.age, 
                combinedData.mobile, 
                synced
            ]
        );
    };

    // Get cached record (same as Question1)
    const getCachedRecord = async (locId, researcherMobile) => {
        const db = await getDB();
        const [result] = await db.executeSql(
            `SELECT * FROM tbl_question6 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
            [locId, researcherMobile]
        );
        return result.rows.length > 0 ? result.rows.item(0) : null;
    };

    // Sync unsynced records when online (same pattern as Question1)
    const syncOfflineRecords = async () => {
        const db = await getDB();
        const [result] = await db.executeSql(`SELECT * FROM tbl_question6 WHERE synced=0;`);
        const unsynced = result.rows.raw();

        for (let record of unsynced) {
            try {
                const combinedData = {
                    name: record.name,
                    community: record.community,
                    designation: record.designation,
                    gender: record.gender,
                    age: record.age,
                    mobile: record.mobile,
                };

                await createRecord(combinedData);
                // Mark as synced
                await upsertLocalRecord(record.loc_id, record.researcher_mobile, combinedData, 1);
                console.log('Synced offline record:', record);
            } catch (err) {
                console.log('Failed to sync record:', err);
            }
        }
    };

    // --- API functions (unchanged) ---
    const createRecord = async (combinedData) => {
        const payload = {
            ...combinedData,
            pc_name: locationData.PC_Name,
            ac_name: locationData.AC_Name,
            village_name: locationData.Village_Name,
            loc_id: locationData.LOC_ID,
            researcher_mobile: locationData.Researcher_mobile
        };
        const response = await axios.post(API_BASE_URL, payload);
        return response.data;
    };

    const updateRecord = async (combinedData) => {
        const payload = {
            ...combinedData,
            pc_name: locationData.PC_Name,
            ac_name: locationData.AC_Name,
            village_name: locationData.Village_Name,
            loc_id: locationData.LOC_ID,
            researcher_mobile: locationData.Researcher_mobile
        };
        const response = await axios.post(`${API_BASE_URL}/update`, payload);
        return response.data;
    };

    // Check if record exists on server or local cache (same pattern as Question1)
    const checkExistingRecord = async () => {
        try {
            setLoading(true);
            await createTable();

            const net = await NetInfo.fetch();
            if (net.isConnected) {
                // First, sync unsynced records (THIS WAS MISSING!)
                await syncOfflineRecords();

                // Load from API
                const response = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);
                if (response.data.success && response.data.data.length > 0) {
                    const matchingRecord = response.data.data.find(
                        (r) => r.loc_id === locationData.LOC_ID
                    );
                    
                    if (matchingRecord) {
                        setExistingRecord(matchingRecord);
                        
                        // Parse comma-separated data back to array format
                        const names = matchingRecord.name?.split(',').map(s => s.trim()) || [''];
                        const communities = matchingRecord.community?.split(',').map(s => s.trim()) || [''];
                        const designations = matchingRecord.designation?.split(',').map(s => s.trim()) || [''];
                        const genders = matchingRecord.gender?.split(',').map(s => s.trim()) || [''];
                        const ages = matchingRecord.age?.split(',').map(s => s.trim()) || [''];
                        const mobiles = matchingRecord.mobile?.split(',').map(s => s.trim()) || [''];

                        const maxLength = Math.max(names.length, communities.length, designations.length, genders.length, ages.length, mobiles.length);
                        const formattedOfficials = [];
                        for (let i = 0; i < maxLength; i++) {
                            formattedOfficials.push({
                                name: names[i] || '',
                                community: communities[i] || '',
                                designation: designations[i] || '',
                                gender: genders[i] || '',
                                age: ages[i] || '',
                                mobile: mobiles[i] || '',
                            });
                        }
                        setOfficials(formattedOfficials);

                        // Cache to DB as synced
                        const combinedData = {
                            name: matchingRecord.name,
                            community: matchingRecord.community,
                            designation: matchingRecord.designation,
                            gender: matchingRecord.gender,
                            age: matchingRecord.age,
                            mobile: matchingRecord.mobile,
                        };
                        await upsertLocalRecord(
                            locationData.LOC_ID,
                            locationData.Researcher_mobile,
                            combinedData,
                            1
                        );
                    }
                }
            } else {
                // Offline → load from SQLite
                const local = await getCachedRecord(
                    locationData.LOC_ID,
                    locationData.Researcher_mobile
                );
                if (local) {
                    setExistingRecord(local);
                    
                    // Parse cached data
                    const names = local.name?.split(',').map(s => s.trim()) || [''];
                    const communities = local.community?.split(',').map(s => s.trim()) || [''];
                    const designations = local.designation?.split(',').map(s => s.trim()) || [''];
                    const genders = local.gender?.split(',').map(s => s.trim()) || [''];
                    const ages = local.age?.split(',').map(s => s.trim()) || [''];
                    const mobiles = local.mobile?.split(',').map(s => s.trim()) || [''];

                    const maxLength = Math.max(names.length, communities.length, designations.length, genders.length, ages.length, mobiles.length);
                    const formattedOfficials = [];
                    for (let i = 0; i < maxLength; i++) {
                        formattedOfficials.push({
                            name: names[i] || '',
                            community: communities[i] || '',
                            designation: designations[i] || '',
                            gender: genders[i] || '',
                            age: ages[i] || '',
                            mobile: mobiles[i] || '',
                        });
                    }
                    setOfficials(formattedOfficials);
                }
            }
        } catch (error) {
            console.error('Error checking record:', error);
        } finally {
            setLoading(false);
        }
    };

    // Save Data with offline logic (same pattern as Question1)
    const saveData = async () => {
        // Validation
        for (let i = 0; i < officials.length; i++) {
            const o = officials[i];
            if (!o.name.trim() || !o.community.trim() || !o.designation.trim() || !o.gender.trim() || !o.age.trim() || !o.mobile.trim()) {
                Alert.alert("Error", `Please fill all fields for Official ${i + 1}.`);
                return false;
            }
            const mobileRegex = /^[0-9]{10}$/;
            if (!mobileRegex.test(o.mobile.trim())) {
                Alert.alert("Error", `Please enter a valid 10-digit mobile number for Official ${i + 1}.`);
                return false;
            }
        }

        try {
            setLoading(true);
            
            const combinedData = {
                name: officials.map(o => o.name.trim()).join(', '),
                community: officials.map(o => o.community.trim()).join(', '),
                designation: officials.map(o => o.designation.trim()).join(', '),
                gender: officials.map(o => o.gender.trim()).join(', '),
                age: officials.map(o => o.age.trim()).join(', '),
                mobile: officials.map(o => o.mobile.trim()).join(', '),
            };

            const net = await NetInfo.fetch();
            if (net.isConnected) {
                if (existingRecord) {
                    await updateRecord(combinedData);
                    Alert.alert('Success', 'Data updated successfully!');
                } else {
                    await createRecord(combinedData);
                    Alert.alert('Success', 'Data saved successfully!');
                }
                await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, combinedData, 1);
            } else {
                // Offline → just cache locally
                await upsertLocalRecord(locationData.LOC_ID, locationData.Researcher_mobile, combinedData, 0);
                Alert.alert('Offline', 'Data saved locally and will sync when online.');
            }

            return true;
        } catch (error) {
            console.error('Error saving data:', error);
            Alert.alert('Error', error.message || 'Failed to save data.');
            return false;
        } finally {
            setLoading(false);
        }
    };

    const handleNext = async () => {
        const success = await saveData();
        if (success) {
            navigation.navigate('Question7');
        }
    };

    useEffect(() => {
        if (locationData?.Researcher_mobile && locationData?.LOC_ID) {
            checkExistingRecord();
        }
    }, [locationData.Researcher_mobile, locationData.LOC_ID]);

    // --- UI Helper Functions ---
    const handleAddOfficials = () => {
        setOfficials([...officials, { name: '', community: '', designation: '', gender: '', age: '', mobile: '' }]);
    };

    const handleRemoveOfficials = (index) => {
        const updatedOfficials = officials.filter((_, i) => i !== index);
        setOfficials(updatedOfficials.length > 0 ? updatedOfficials : [
            { name: '', community: '', designation: '', gender: '', age: '', mobile: '' }
        ]);
    };

    const handleInputChange = (index, field, value) => {
        const updatedOfficials = [...officials];
        updatedOfficials[index][field] = value;
        setOfficials(updatedOfficials);
    };

    return (
        <ScrollView style={styles.container}>
            {loading && (
                <View style={styles.loaderContainer}>
                    <ActivityIndicator size="large" color="#007AFF" />
                    <Text style={styles.loadingText}>
                        {existingRecord ? 'Updating...' : 'Saving...'}
                    </Text>
                </View>
            )}

            {existingRecord && (
                <View style={styles.statusContainer}>
                    <Text style={styles.statusText}>✓ Existing data found - You can update it</Text>
                </View>
            )}

            <Text style={styles.heading}>Sarpanch Name/ Secretary and Other Elected Officials</Text>

            {officials.map((official, index) => (
                <View key={index} style={styles.officialCard}>
                    {officials.length > 1 && (
                        <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemoveOfficials(index)}>
                            <Text style={styles.crossText}>×</Text>
                        </TouchableOpacity>
                    )}
                    <TextInput style={styles.input} placeholder="Name" placeholderTextColor="black"
                        value={official.name} onChangeText={(text) => handleInputChange(index, 'name', text)}
                        editable={!loading} />
                    <TextInput style={styles.input} placeholder="Community" placeholderTextColor="black"
                        value={official.community} onChangeText={(text) => handleInputChange(index, 'community', text)}
                        editable={!loading} />
                    <TextInput style={styles.input} placeholder="Designation" placeholderTextColor="black"
                        value={official.designation} onChangeText={(text) => handleInputChange(index, 'designation', text)}
                        editable={!loading} />
                    <View style={styles.row}>
                        <Text style={styles.label}>Gender:</Text>
                        {['M', 'F', 'T'].map((g) => (
                            <TouchableOpacity key={g} 
                                style={[styles.option, official.gender === g && styles.selectedOption]}
                                onPress={() => !loading && handleInputChange(index, 'gender', g)}>
                                <Text style={[styles.optionText, official.gender === g && styles.selectedText]}>{g}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                    <TextInput style={styles.input} placeholder="Age" keyboardType="numeric" placeholderTextColor="black"
                        value={official.age} onChangeText={(text) => handleInputChange(index, 'age', text)}
                        editable={!loading} />
                    <TextInput style={styles.input} placeholder="Mobile" placeholderTextColor="black" keyboardType="phone-pad"
                        value={official.mobile} onChangeText={(text) => handleInputChange(index, 'mobile', text)}
                        editable={!loading} />
                </View>
            ))}

            <TouchableOpacity style={styles.addMoreBtn} onPress={handleAddOfficials} disabled={loading}>
                <Text style={styles.addMoreText}>+ Add More</Text>
            </TouchableOpacity>

            <TouchableOpacity 
                style={[styles.nextButton, loading && { backgroundColor: '#ccc' }]} 
                onPress={handleNext}
                disabled={loading}>
                <Text style={styles.nextButtonText}>
                    {existingRecord ? 'Update & Next' : 'Save & Next'}
                </Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { padding: 15, backgroundColor: '#fff' },
    loaderContainer: { alignItems: 'center', marginBottom: 20 },
    loadingText: { marginTop: 10, color: '#007AFF', fontSize: 14 },
    statusContainer: {
        backgroundColor: '#d4edda',
        padding: 10,
        borderRadius: 8,
        marginBottom: 15,
        borderLeftWidth: 4,
        borderLeftColor: '#28a745',
    },
    statusText: { color: '#155724', fontSize: 14, fontWeight: '500' },
    heading: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: "center" },
    officialCard: { backgroundColor: '#f8f9fa', padding: 15, marginBottom: 15, borderRadius: 8, position: 'relative' },
    removeBtn: { position: 'absolute', top: 5, right: 5, zIndex: 1 },
    crossText: { fontSize: 22, color: 'red', fontWeight: 'bold', top: 0 },
    input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 8, fontSize: 14, marginBottom: 10, backgroundColor: '#fff', color: "black" },
    row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
    label: { marginRight: 10, fontWeight: 'bold', fontSize: 14 },
    option: { borderWidth: 1, borderColor: '#ccc', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, marginHorizontal: 4 },
    selectedOption: { backgroundColor: '#007bff', borderColor: '#007bff' },
    optionText: { color: '#333' },
    selectedText: { color: '#fff', fontWeight: 'bold' },
    addMoreBtn: { backgroundColor: '#28a745', padding: 12, borderRadius: 6, alignItems: 'center' },
    addMoreText: { color: '#fff', fontWeight: 'bold' },
    nextButton: { backgroundColor: "#007AFF", paddingVertical: 14, paddingHorizontal: 40, borderRadius: 10, marginTop: 10, marginBottom: 40 },
    nextButtonText: { color: "#fff", fontSize: 16, fontWeight: "600", textAlign: "center" },
});

export default Question6;