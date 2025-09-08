//// ------- UI STRUCTURE --------////

// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   ScrollView,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// const Question2 = () => {
//   const navigation = useNavigation();
//   const [loading, setLoading] = useState(false);
//   const [totalBooths, setTotalBooths] = useState('');

//   const handleNext = () => {
//     navigation.navigate('Question3');
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       {/* Loader */}
//       {loading && (
//         <ActivityIndicator size="large" color="#007AFF" style={styles.loader} />
//       )}

//       {/* Question */}
//       <Text style={styles.questionText}>
//         Total Voters in All booths
//       </Text>

//       {/* Input */}
//       <TextInput
//         style={styles.input}
//         placeholder="Total Voters in All booths"
//         placeholderTextColor="black"
//         keyboardType="numeric"
//         value={totalBooths}
//         onChangeText={setTotalBooths}
//       />

//       {/* Next Button */}
//       <TouchableOpacity
//         style={[styles.button, styles.nextButton]}
//         onPress={handleNext}
//       >
//         <Text style={styles.buttonText}>Next</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexGrow: 1,
//     padding: 20,
//     backgroundColor: '#fff',
//     justifyContent: 'center',
//   },
//   loader: {
//     marginBottom: 20,
//   },
//   questionText: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 15,
//     color: '#333',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//     marginBottom: 30,
//     color:"black"
//   },
//   button: {
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   nextButton: {
//     backgroundColor: '#007bff',
//   },
//   buttonText: {
//     color: '#fff',
//     fontWeight: '600',
//     fontSize: 16,
//   },
// });

// export default Question2;









//// ------- MAIN CODE ------- ////

// import React, { useState, useContext, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   ScrollView,
//   Alert,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import axios from 'axios';
// import { LocationContext } from '../context/LocationContext'; // Adjust path as needed

// const Question2 = () => {
//   const navigation = useNavigation();
//   const { locationData, updateLocationData } = useContext(LocationContext);
//   const [loading, setLoading] = useState(false);
//   const [totalBooths, setTotalBooths] = useState('');

//   // Your API base URL - update this to your actual API endpoint
//   const API_BASE_URL = 'https://aslocality.pollfirst.in/api/AsQuestion2';

//   useEffect(() => {
//     // Load existing data when component mounts
//     loadExistingData();
//   }, []);

//   const loadExistingData = async () => {
//     if (!locationData.Researcher_mobile) {
//       console.log('No researcher mobile found in context');
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await axios.get(
//         `${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`
//       );

//       if (response.data.success && response.data.data.length > 0) {
//         // ✅ Only use the record that matches current LOC_ID
//         const existingRecord = response.data.data.find(
//           record => record.loc_Id === locationData.LOC_ID
//         );

//         if (existingRecord) {
//           setTotalBooths(existingRecord.total_Voters || '');
//         } else {
//           // No record for this LOC_ID, clear the field
//           setTotalBooths('');
//         }
//       }

//     } catch (error) {
//       // Handle 404 or other errors silently for first-time users
//       if (error.response?.status === 404) {
//         console.log('No existing data found for researcher - this is normal for first-time users');
//       } else {
//         console.log('Error loading existing data:', error.response?.data?.message || error.message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const createNewRecord = async (recordData) => {
//     try {
//       const response = await axios.post(API_BASE_URL, recordData, {
//         headers: {
//           'Content-Type': 'application/json',
//         },
//       });

//       if (response.data.success) {
//         console.log('Record created successfully:', response.data.message);
//         return true;
//       } else {
//         throw new Error(response.data.message);
//       }
//     } catch (error) {
//       console.error('Error creating record:', error);
//       Alert.alert(
//         'Error',
//         error.response?.data?.message || 'Failed to create record'
//       );
//       return false;
//     }
//   };

//   const updateExistingRecord = async (recordData) => {
//     try {
//       const response = await axios.post(`${API_BASE_URL}/update`, recordData, {
//         headers: {
//           'Content-Type': 'application/json',
//         },
//       });

//       if (response.data.message) {
//         console.log('Record updated successfully:', response.data.message);
//         return true;
//       } else {
//         throw new Error('Update failed');
//       }
//     } catch (error) {
//       console.error('Error updating record:', error);

//       if (error.response?.status === 404) {
//         // Record doesn't exist, create new one
//         console.log('Record not found, creating new record...');
//         return await createNewRecord(recordData);
//       } else {
//         Alert.alert(
//           'Error',
//           error.response?.data?.message || 'Failed to update record'
//         );
//         return false;
//       }
//     }
//   };

//   const saveData = async () => {
//     if (!totalBooths.trim()) {
//       Alert.alert('Validation Error', 'Please enter total voters');
//       return false;
//     }

//     if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
//       Alert.alert('Error', 'Missing researcher mobile or location ID');
//       return false;
//     }

//     const recordData = {
//       total_Voters: totalBooths.trim(),
//       pc_Name: locationData.PC_Name || '',
//       ac_Name: locationData.AC_Name || '',
//       village_Name: locationData.Village_Name || '',
//       loc_Id: locationData.LOC_ID,
//       researcher_Mobile: parseInt(locationData.Researcher_mobile),
//     };

//     setLoading(true);

//     try {
//       // First check if record exists by trying to fetch it
//       let recordExists = false;
//       try {
//         const checkResponse = await axios.get(
//           `${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`
//         );

//         if (checkResponse.data.success && checkResponse.data.data.length > 0) {
//           // Check if record with same LOC_ID exists
//           recordExists = checkResponse.data.data.some(
//             record => record.loc_Id === locationData.LOC_ID
//           );
//         }
//       } catch (checkError) {
//         // If 404, record doesn't exist, which is fine
//         recordExists = false;
//       }

//       let success = false;

//       if (recordExists) {
//         // Record exists, try to update
//         success = await updateExistingRecord(recordData);
//       } else {
//         // Record doesn't exist, create new one
//         success = await createNewRecord(recordData);
//       }

//       if (success) {
//         // Update context with the new data
//         updateLocationData({
//           Total_Voters: totalBooths.trim()
//         });

//         Alert.alert('Success', 'Data saved successfully!');
//         return true;
//       }
//       return false;
//     } catch (error) {
//       console.error('Error saving data:', error);
//       Alert.alert('Error', 'Failed to save data');
//       return false;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleNext = async () => {
//     const success = await saveData();
//     if (success) {
//       navigation.navigate('Question3');
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       {/* Loader */}
//       {loading && (
//         <View style={styles.loaderContainer}>
//           <ActivityIndicator size="large" color="#007AFF" />
//           <Text style={styles.loaderText}>
//             {loading ? 'Saving data...' : 'Loading...'}
//           </Text>
//         </View>
//       )}

//       {/* Question */}
//       <Text style={styles.questionText}>
//         Total Voters in All booths
//       </Text>

//       {/* Input */}
//       <TextInput
//         style={styles.input}
//         placeholder="Total Voters in All booths"
//         placeholderTextColor="black"
//         keyboardType="numeric"
//         value={totalBooths}
//         onChangeText={setTotalBooths}
//         editable={!loading}
//       />

//       {/* Save Button (Optional - for manual save) */}
//       {/* <TouchableOpacity
//         style={[styles.button, styles.saveButton, loading && styles.disabledButton]}
//         onPress={saveData}
//         disabled={loading}
//       >
//         <Text style={styles.buttonText}>Save Data</Text>
//       </TouchableOpacity> */}

//       {/* Next Button */}
//       <TouchableOpacity
//         style={[styles.button, styles.nextButton, loading && styles.disabledButton ]}
//         onPress={handleNext}
//         disabled={!totalBooths.trim() || loading}
//       >
//         <Text style={styles.buttonText}>Save & Next</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#f5f5f5',
//   },
//   loaderContainer: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: 'rgba(0,0,0,0.3)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     zIndex: 1000,
//   },
//   loaderText: {
//     marginTop: 10,
//     color: '#007AFF',
//     fontSize: 16,
//     fontWeight: '500',
//   },
//   questionText: {
//     fontSize: 18,
//     fontWeight: '600',
//     marginBottom: 20,
//     color: '#333',
//     textAlign: 'center',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 8,
//     padding: 15,
//     fontSize: 16,
//     backgroundColor: '#fff',
//     marginBottom: 20,
//     color: '#333',
//   },
//   button: {
//     borderRadius: 8,
//     padding: 15,
//     alignItems: 'center',
//     marginBottom: 10,
//   },
//   saveButton: {
//     backgroundColor: '#28a745',
//   },
//   nextButton: {
//     backgroundColor: '#007AFF',
//   },
//   disabledButton: {
//     opacity: 0.6,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });

// export default Question2;










// ------ CODE WITH OFFLINE LOGIC --------//////

import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import NetInfo from '@react-native-community/netinfo';
import { LocationContext } from '../context/LocationContext';
import { getDB } from '../utils/Sqlite'; // ✅ reuse DB util

const Question2 = () => {
  const navigation = useNavigation();
  const { locationData, updateLocationData } = useContext(LocationContext);
  const [loading, setLoading] = useState(false);
  const [totalVoters, setTotalVoters] = useState('');
  const [existingRecord, setExistingRecord] = useState(null);

  // Your API base URL
  const API_BASE_URL = 'https://aslocality.pollfirst.in/api/AsQuestion2';

  // --- Create table ---
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question2 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        total_voters TEXT,
        synced INTEGER
      );
    `);
  };

  // --- Insert/Update local ---
  const upsertLocalRecord = async (locId, researcherMobile, totalVoters, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question2 (id, loc_id, researcher_mobile, total_voters, synced)
       VALUES (
         (SELECT id FROM tbl_question2 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?
       );`,
      [locId, researcherMobile, locId, researcherMobile, totalVoters, synced]
    );
  };

  // --- Get cached ---
  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question2 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  // --- Sync unsynced when online ---
  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question2 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        await createNewRecord({
          total_Voters: record.total_voters,
          pc_Name: locationData.PC_Name,
          ac_Name: locationData.AC_Name,
          village_Name: locationData.Village_Name,
          loc_Id: record.loc_id,
          researcher_Mobile: parseInt(record.researcher_mobile),
        });
        // mark synced
        await upsertLocalRecord(record.loc_id, record.researcher_mobile, record.total_voters, 1);
        console.log('Synced offline record (Q2):', record);
      } catch (err) {
        console.log('Failed to sync record (Q2):', err);
      }
    }
  };

  // --- API functions ---
  const createNewRecord = async (recordData) => {
    const response = await axios.post(API_BASE_URL, recordData, {
      headers: { 'Content-Type': 'application/json' },
    });
    return response.data;
  };

  const updateExistingRecord = async (recordData) => {
    const response = await axios.post(`${API_BASE_URL}/update`, recordData, {
      headers: { 'Content-Type': 'application/json' },
    });
    return response.data;
  };

  // --- Load existing (API or local) ---
  const loadExistingData = async () => {
    if (!locationData.Researcher_mobile) return;

    try {
      setLoading(true);
      await createTable();

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        // first sync
        await syncOfflineRecords();

        const response = await axios.get(
          `${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`
        );

        if (response.data.success && response.data.data.length > 0) {
          const existing = response.data.data.find(
            record => record.loc_Id === locationData.LOC_ID
          );
          if (existing) {
            setExistingRecord(existing);
            setTotalVoters(existing.total_Voters || '');
            await upsertLocalRecord(
              locationData.LOC_ID,
              locationData.Researcher_mobile,
              existing.total_Voters,
              1
            );
          }
        }
      } else {
        // offline
        const local = await getCachedRecord(locationData.LOC_ID, locationData.Researcher_mobile);
        if (local) {
          setExistingRecord(local);
          setTotalVoters(local.total_voters || '');
        }
      }
    } catch (err) {
      console.log('Error loading existing Q2:', err);
    } finally {
      setLoading(false);
    }
  };

  // --- Save Data ---
  const saveData = async () => {
    if (!totalVoters.trim()) {
      Alert.alert('Validation Error', 'Please enter total voters');
      return false;
    }
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert('Error', 'Missing researcher mobile or location ID');
      return false;
    }

    const recordData = {
      total_Voters: totalVoters.trim(),
      pc_Name: locationData.PC_Name || '',
      ac_Name: locationData.AC_Name || '',
      village_Name: locationData.Village_Name || '',
      loc_Id: locationData.LOC_ID,
      researcher_Mobile: parseInt(locationData.Researcher_mobile),
    };

    try {
      setLoading(true);
      const net = await NetInfo.fetch();

      if (net.isConnected) {
        if (existingRecord) {
          await updateExistingRecord(recordData);
          Alert.alert('Success', 'Data updated successfully!');
        } else {
          await createNewRecord(recordData);
          Alert.alert('Success', 'Data saved successfully!');
        }
        await upsertLocalRecord(recordData.loc_Id, recordData.researcher_Mobile, recordData.total_Voters, 1);
      } else {
        await upsertLocalRecord(recordData.loc_Id, recordData.researcher_Mobile, recordData.total_Voters, 0);
        Alert.alert('Offline', 'Data saved locally and will sync when online.');
      }

      updateLocationData({ Total_Voters: totalVoters.trim() });
      return true;
    } catch (err) {
      console.error('Error saving Q2:', err);
      Alert.alert('Error', err.message || 'Failed to save data.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    const success = await saveData();
    if (success) {
      navigation.navigate('Question3');
    }
  };

  useEffect(() => {
    if (locationData?.Researcher_mobile && locationData?.LOC_ID) {
      loadExistingData();
    }
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {loading && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loaderText}>
            {existingRecord ? 'Updating...' : 'Saving...'}
          </Text>
        </View>
      )}

      <Text style={styles.questionText}>Total Voters in All booths</Text>

      <TextInput
        style={styles.input}
        placeholder="Total Voters in All booths"
        placeholderTextColor="black"
        keyboardType="numeric"
        value={totalVoters}
        onChangeText={setTotalVoters}
        editable={!loading}
      />

      <TouchableOpacity
        style={[styles.button, styles.nextButton, (!totalVoters.trim() || loading) && styles.disabledButton]}
        onPress={handleNext}
        disabled={!totalVoters.trim() || loading}
      >
        <Text style={styles.buttonText}>
          {existingRecord ? 'Update & Next' : 'Save & Next'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  loaderContainer: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center', zIndex: 1000,
  },
  loaderText: { marginTop: 10, color: '#007AFF', fontSize: 16, fontWeight: '500' },
  questionText: { fontSize: 18, fontWeight: '600', marginBottom: 20, color: '#333', textAlign: 'center' },
  input: {
    borderWidth: 1, borderColor: '#ddd', borderRadius: 8,
    padding: 15, fontSize: 16, backgroundColor: '#fff', marginBottom: 20, color: '#333',
  },
  button: { borderRadius: 8, padding: 15, alignItems: 'center', marginBottom: 10 },
  nextButton: { backgroundColor: '#007AFF' },
  disabledButton: { opacity: 0.6 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

export default Question2;