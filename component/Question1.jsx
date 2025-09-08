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

// const Question1 = () => {
//   const navigation = useNavigation();
//   const [loading, setLoading] = useState(false);
//   const [totalBooths, setTotalBooths] = useState('');

//   const handleNext = () => {
//     navigation.navigate('Question2');
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       {/* Loader */}
//       {loading && (
//         <ActivityIndicator size="large" color="#007AFF" style={styles.loader} />
//       )}

//       {/* Question */}
//       <Text style={styles.questionText}>
//         Total Booths in the locality
//       </Text>

//       {/* Input */}
//       <TextInput
//         style={styles.input}
//         placeholder="Enter total booths"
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

// export default Question1;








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
// import { LocationContext } from '../context/LocationContext'; 

// // Configure your base URL
// const API_BASE_URL = 'https://aslocality.pollfirst.in/api'; 

// const Question1 = () => {
//   const navigation = useNavigation();
//   const { locationData, updateLocationData } = useContext(LocationContext);
//   const [loading, setLoading] = useState(false);
//   const [totalBooths, setTotalBooths] = useState('');
//   const [existingRecord, setExistingRecord] = useState(null);

//   // Check if record exists when component mounts
//   useEffect(() => {
//     if (locationData.Researcher_mobile && locationData.LOC_ID) {
//       checkExistingRecord();
//     }
//   }, [locationData.Researcher_mobile, locationData.LOC_ID]);

//   // API Functions
//   const createNewRecord = async (recordData) => {
//     try {
//       const response = await axios.post(`${API_BASE_URL}/AsQuestion1`, {
//         totalBooths: recordData.totalBooths,
//         pcName: recordData.pcName,
//         acName: recordData.acName,
//         villageName: recordData.villageName,
//         locId: recordData.locId,
//         researcherMobile: parseInt(recordData.researcherMobile)
//       });
//       return response.data;
//     } catch (error) {
//       throw error.response?.data || error.message;
//     }
//   };

//   const getRecordsByResearcher = async (mobile) => {
//     try {
//       const response = await axios.get(`${API_BASE_URL}/AsQuestion1/by-researcher/${mobile}`);
//       return response.data;
//     } catch (error) {
//       if (error.response?.status === 404) {
//         return { success: false, data: [] }; // No records found
//       }
//       throw error.response?.data || error.message;
//     }
//   };

//   const updateExistingRecord = async (recordData) => {
//     try {
//       const response = await axios.post(`${API_BASE_URL}/AsQuestion1/update`, {
//         totalBooths: recordData.totalBooths,
//         pcName: recordData.pcName,
//         acName: recordData.acName,
//         villageName: recordData.villageName,
//         locId: recordData.locId,
//         researcherMobile: parseInt(recordData.researcherMobile)
//       });
//       return response.data;
//     } catch (error) {
//       throw error.response?.data || error.message;
//     }
//   };

//   // Check if record already exists for this researcher and location
//   const checkExistingRecord = async () => {
//     try {
//       setLoading(true);
//       const result = await getRecordsByResearcher(locationData.Researcher_mobile);

//       if (result.success && result.data.length > 0) {
//         // Find record with matching LocId
//         const matchingRecord = result.data.find(
//           record => record.locId === locationData.LOC_ID
//         );

//         if (matchingRecord) {
//           setExistingRecord(matchingRecord);
//           setTotalBooths(matchingRecord.totalBooths || '');
//         }
//       }
//     } catch (error) {
//       console.error('Error checking existing record:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle save/update data
//   const saveData = async () => {
//     if (!totalBooths.trim()) {
//       Alert.alert('Error', 'Please enter total booths');
//       return false;
//     }

//     if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
//       Alert.alert('Error', 'Missing researcher mobile or location ID');
//       return false;
//     }

//     try {
//       setLoading(true);

//       const recordData = {
//         totalBooths: totalBooths.trim(),
//         pcName: locationData.PC_Name,
//         acName: locationData.AC_Name,
//         villageName: locationData.Village_Name,
//         locId: locationData.LOC_ID,
//         researcherMobile: locationData.Researcher_mobile
//       };

//       let result;

//       if (existingRecord) {
//         // Update existing record
//         result = await updateExistingRecord(recordData);
//         Alert.alert('Success', 'Data updated successfully!');
//       } else {
//         // Create new record
//         result = await createNewRecord(recordData);
//         Alert.alert('Success', 'Data saved successfully!');
//       }

//       // Update context with total booths
//       updateLocationData({
//         Total_Booths: totalBooths.trim()
//       });

//       return true;
//     } catch (error) {
//       console.error('Error saving data:', error);
//       Alert.alert(
//         'Error',
//         error.message || 'Failed to save data. Please try again.'
//       );
//       return false;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleNext = async () => {
//     const success = await saveData();
//     if (success) {
//       navigation.navigate('Question2');
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       {/* Loader */}
//       {loading && (
//         <View style={styles.loaderContainer}>
//           <ActivityIndicator size="large" color="#007AFF" />
//           <Text style={styles.loadingText}>
//             {existingRecord ? 'Updating...' : 'Saving...'}
//           </Text>
//         </View>
//       )}

//       {/* Status Indicator */}
//       {existingRecord && (
//         <View style={styles.statusContainer}>
//           <Text style={styles.statusText}>
//             ✓ Existing data found - You can update it
//           </Text>
//         </View>
//       )}

//       {/* Question */}
//       <Text style={styles.questionText}>
//         Total Booths in the locality
//       </Text>

//       {/* Input */}
//       <TextInput
//         style={styles.input}
//         placeholder="Enter total booths"
//         placeholderTextColor="black"
//         keyboardType="numeric"
//         value={totalBooths}
//         onChangeText={setTotalBooths}
//         editable={!loading}
//       />

//       {/* Debug Info (Remove in production) */}
//       {/* {__DEV__ && (
//         <View style={styles.debugInfo}>
//           <Text style={styles.debugText}>
//             Researcher: {locationData.Researcher_mobile}
//           </Text>
//           <Text style={styles.debugText}>
//             Location ID: {locationData.LOC_ID}
//           </Text>
//         </View>
//       )} */}

//       {/* Action Buttons */}
//       <View style={styles.buttonContainer}>
//         {/* Save Button */}
//         {/* <TouchableOpacity
//           style={[styles.button, styles.saveButton]}
//           onPress={saveData}
//           disabled={loading}
//         >
//           <Text style={styles.buttonText}>
//             {existingRecord ? 'Update' : 'Save'}
//           </Text>
//         </TouchableOpacity> */}

//         {/* Next Button */}
//         <TouchableOpacity
//           style={[
//             styles.button,
//             styles.nextButton,
//             (!totalBooths.trim() || loading) && { backgroundColor: '#ccc' } // grey out if empty
//           ]}
//           onPress={handleNext}
//           disabled={!totalBooths.trim() || loading} // disables button if no input
//         >
//           <Text style={styles.buttonText}>
//             {existingRecord ? 'Update & Next' : 'Save & Next'}
//           </Text>
//         </TouchableOpacity>

//       </View>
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
//   loaderContainer: {
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   loadingText: {
//     marginTop: 10,
//     color: '#007AFF',
//     fontSize: 14,
//   },
//   statusContainer: {
//     backgroundColor: '#d4edda',
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 15,
//     borderLeft: 4,
//     borderLeftColor: '#28a745',
//   },
//   statusText: {
//     color: '#155724',
//     fontSize: 14,
//     fontWeight: '500',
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
//     marginBottom: 20,
//     color: 'black',
//   },
//   debugInfo: {
//     backgroundColor: '#f8f9fa',
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 20,
//     borderWidth: 1,
//     borderColor: '#dee2e6',
//   },
//   debugText: {
//     fontSize: 12,
//     color: '#6c757d',
//     marginBottom: 2,
//   },
//   buttonContainer: {
//     gap: 10,
//   },
//   button: {
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   saveButton: {
//     backgroundColor: '#28a745',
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

// export default Question1;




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
import { getDB } from '../utils/Sqlite'; //  reuse your DB util

// Configure your base URL
const API_BASE_URL = 'https://aslocality.pollfirst.in/api';

const Question1 = () => {
  const navigation = useNavigation();
  const { locationData, updateLocationData } = useContext(LocationContext);
  const [loading, setLoading] = useState(false);
  const [totalBooths, setTotalBooths] = useState('');
  const [existingRecord, setExistingRecord] = useState(null);

  //  Create local table for offline storage
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question1 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        total_booths TEXT,
        synced INTEGER
      );
    `);
  };

  //  Insert or update locally
  const upsertLocalRecord = async (locId, researcherMobile, totalBooths, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question1 (id, loc_id, researcher_mobile, total_booths, synced)
       VALUES (
         (SELECT id FROM tbl_question1 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?
       );`,
      [locId, researcherMobile, locId, researcherMobile, totalBooths, synced]
    );
  };

  //  Get cached record
  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question1 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  //  Sync unsynced records when online
  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question1 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        await createNewRecord({
          totalBooths: record.total_booths,
          pcName: locationData.PC_Name,
          acName: locationData.AC_Name,
          villageName: locationData.Village_Name,
          locId: record.loc_id,
          researcherMobile: record.researcher_mobile,
        });
        //  mark as synced
        await upsertLocalRecord(record.loc_id, record.researcher_mobile, record.total_booths, 1);
        console.log('Synced offline record:', record);
      } catch (err) {
        console.log('Failed to sync record:', err);
      }
    }
  };

  // --- API functions (unchanged) ---
  const createNewRecord = async (recordData) => {
    const response = await axios.post(`${API_BASE_URL}/AsQuestion1`, {
      totalBooths: recordData.totalBooths,
      pcName: recordData.pcName,
      acName: recordData.acName,
      villageName: recordData.villageName,
      locId: recordData.locId,
      researcherMobile: parseInt(recordData.researcherMobile),
    });
    return response.data;
  };

  const updateExistingRecord = async (recordData) => {
    const response = await axios.post(`${API_BASE_URL}/AsQuestion1/update`, {
      totalBooths: recordData.totalBooths,
      pcName: recordData.pcName,
      acName: recordData.acName,
      villageName: recordData.villageName,
      locId: recordData.locId,
      researcherMobile: parseInt(recordData.researcherMobile),
    });
    return response.data;
  };

  //  Check if record exists on server or local cache
  const checkExistingRecord = async () => {
    try {
      setLoading(true);
      await createTable();

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        // First, sync unsynced records
        await syncOfflineRecords();

        // Load from API
        const response = await axios.get(
          `${API_BASE_URL}/AsQuestion1/by-researcher/${locationData.Researcher_mobile}`
        );

        if (response.data.success && response.data.data.length > 0) {
          const matchingRecord = response.data.data.find(
            (r) => r.locId === locationData.LOC_ID
          );
          if (matchingRecord) {
            setExistingRecord(matchingRecord);
            setTotalBooths(matchingRecord.totalBooths || '');
            // Cache to DB as synced
            await upsertLocalRecord(
              locationData.LOC_ID,
              locationData.Researcher_mobile,
              matchingRecord.totalBooths,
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
          setTotalBooths(local.total_booths || '');
        }
      }
    } catch (error) {
      console.error('Error checking record:', error);
    } finally {
      setLoading(false);
    }
  };

  // --- Save Data with offline logic ---
  const saveData = async () => {
    if (!totalBooths.trim()) {
      Alert.alert('Error', 'Please enter total booths');
      return false;
    }

    try {
      setLoading(true);
      const recordData = {
        totalBooths: totalBooths.trim(),
        pcName: locationData.PC_Name,
        acName: locationData.AC_Name,
        villageName: locationData.Village_Name,
        locId: locationData.LOC_ID,
        researcherMobile: locationData.Researcher_mobile,
      };

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        if (existingRecord) {
          await updateExistingRecord(recordData);
          Alert.alert('Success', 'Data updated successfully!');
        } else {
          await createNewRecord(recordData);
          Alert.alert('Success', 'Data saved successfully!');
        }
        await upsertLocalRecord(recordData.locId, recordData.researcherMobile, recordData.totalBooths, 1);
      } else {
        // Offline → just cache locally
        await upsertLocalRecord(recordData.locId, recordData.researcherMobile, recordData.totalBooths, 0);
        Alert.alert('Offline', 'Data saved locally and will sync when online.');
      }

      updateLocationData({ Total_Booths: totalBooths.trim() });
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
      navigation.navigate('Question2');
    }
  };

  useEffect(() => {
    if (locationData?.Researcher_mobile && locationData?.LOC_ID) {
      checkExistingRecord();
    }
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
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

      <Text style={styles.questionText}>Total Booths in the locality</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter total booths"
        placeholderTextColor="black"
        keyboardType="numeric"
        value={totalBooths}
        onChangeText={setTotalBooths}
        editable={!loading}
      />

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.button,
            styles.nextButton,
            (!totalBooths.trim() || loading) && { backgroundColor: '#ccc' },
          ]}
          onPress={handleNext}
          disabled={!totalBooths.trim() || loading}
        >
          <Text style={styles.buttonText}>
            {existingRecord ? 'Update & Next' : 'Save & Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#fff', justifyContent: 'center' },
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
  questionText: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 20,
    color: 'black',
  },
  buttonContainer: { gap: 10 },
  button: { paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  nextButton: { backgroundColor: '#007bff' },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});

export default Question1;
