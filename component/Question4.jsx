//// ------- UI STRUCTURE --------////

// import React, { useState } from 'react';
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

// const Question4 = ({ navigation }) => {
//   const [earlierVidhanSabha, setEarlierVidhanSabha] = useState('');
//   const [presentVidhanSabha, setPresentVidhanSabha] = useState('');

//   const handleNext = () => {
//     if (!earlierVidhanSabha || !presentVidhanSabha) {
//       alert('Please fill all fields');
//       return;
//     }
//     // Yaha save / sync ka logic aayega
//     navigation.navigate('Question5'); 
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.heading}>Impact of Delimitation</Text>

//       {/* Earlier Vidhan Sabha */}
//       <Text style={styles.label}>Earlier Vidhan Sabha</Text>
//       <TextInput
//         style={styles.input}
//         placeholder="Enter Earlier Vidhan Sabha"
//         placeholderTextColor="black"
//         value={earlierVidhanSabha}
//         onChangeText={setEarlierVidhanSabha}
//       />

//       {/* Present Vidhan Sabha */}
//       <Text style={styles.label}>Present Vidhan Sabha</Text>
//       <TextInput
//         style={styles.input}
//         placeholder="Enter Present Vidhan Sabha"
//         placeholderTextColor="black"
//         value={presentVidhanSabha}
//         onChangeText={setPresentVidhanSabha}
//       />

//       {/* Next Button */}
//       <TouchableOpacity style={styles.button} onPress={handleNext}>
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
//   },
//   heading: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     textAlign: 'center',
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 6,
//     color: 'black',

//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     padding: 10,
//     marginBottom: 15,
//     fontSize: 15,
//     color:"black"
//   },
//   button: {
//     backgroundColor: '#007AFF',
//     padding: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   buttonText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
// });

// export default Question4;








//// ------- MAIN CODE ------- ////

// import React, { useState, useContext, useEffect } from 'react';
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
// import axios from 'axios';
// import { LocationContext } from '../context/LocationContext'; // Adjust path as needed

// const Question4 = ({ navigation }) => {
//   const [earlierVidhanSabha, setEarlierVidhanSabha] = useState('');
//   const [presentVidhanSabha, setPresentVidhanSabha] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [initialLoading, setInitialLoading] = useState(true);
//   const [recordExists, setRecordExists] = useState(false);

//   const { locationData } = useContext(LocationContext);

//   // Your API base URL - update this to your actual backend URL
//   const API_BASE_URL = 'https://aslocality.pollfirst.in/api/AsQuestion4';

//   // Check for existing data when component mounts
//   useEffect(() => {
//     const checkExistingData = async () => {
//       if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
//         setInitialLoading(false);
//         return;
//       }

//       try {
//         const response = await axios.get(
//           `${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`
//         );

//         if (response.data.success && response.data.data) {
//           // Find record with matching loc_id
//           const existingRecord = response.data.data.find(
//             record => record.loc_id === locationData.LOC_ID
//           );

//           if (existingRecord) {
//             // Populate fields with existing data
//             setEarlierVidhanSabha(existingRecord.earlier_vidhan_sabha || '');
//             setPresentVidhanSabha(existingRecord.present_vidhan_sabha || '');
//             setRecordExists(true);
//             console.log('Existing data loaded:', existingRecord);
//           } else {
//             // No record found for this loc_id, fields remain empty
//             setRecordExists(false);
//             // console.log('No existing record found for this location');
//           }
//         }
//       } catch (error) {
//         // console.error('Error checking existing data:', error);

//         // If error is 404 (no records found), that's expected for new records
//         if (error.response?.status === 404) {
//           setRecordExists(false);
//         } else {
//           // Show error only for actual network/server errors
//           // Alert.alert(
//           //   'Warning',
//           //   'Could not check for existing data. You can still proceed to enter new data.'
//           // );
//         }
//       } finally {
//         setInitialLoading(false);
//       }
//     };

//     checkExistingData();
//   }, [locationData.Researcher_mobile, locationData.LOC_ID]);

//   const handleNext = async () => {
//     if (!earlierVidhanSabha || !presentVidhanSabha) {
//       Alert.alert('Validation Error', 'Please fill all fields');
//       return;
//     }

//     // Validate required context data
//     if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
//       Alert.alert('Error', 'Researcher mobile and Location ID are required from previous steps');
//       return;
//     }

//     setLoading(true);

//     try {
//       // Prepare the data object
//       const apiData = {
//         earlier_vidhan_sabha: earlierVidhanSabha,
//         present_vidhan_sabha: presentVidhanSabha,
//         pc_name: locationData.PC_Name || null,
//         ac_name: locationData.AC_Name || null,
//         village_name: locationData.Village_Name || null,
//         loc_id: locationData.LOC_ID,
//         researcher_mobile: parseInt(locationData.Researcher_mobile)
//       };

//       let response;

//       if (recordExists) {
//         // Update existing record
//         response = await axios.post(`${API_BASE_URL}/update`, apiData);

//         if (response.data.success) {
//           Alert.alert('Success', 'Data updated successfully!', [
//             { text: 'OK', onPress: () => navigation.navigate('Question5') }
//           ]);
//         }
//       } else {
//         // Create new record
//         response = await axios.post(API_BASE_URL, apiData);

//         if (response.data.success) {
//           Alert.alert('Success', 'Data saved successfully!', [
//             { text: 'OK', onPress: () => navigation.navigate('Question5') }
//           ]);
//         }
//       }

//     } catch (error) {
//       console.error('API Error:', error);

//       let errorMessage = 'An error occurred while saving data';

//       if (error.response) {
//         // Server responded with error status
//         errorMessage = error.response.data?.message || `Server Error: ${error.response.status}`;
//       } else if (error.request) {
//         // Network error
//         errorMessage = 'Network error. Please check your internet connection.';
//       }

//       Alert.alert('Error', errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Show loading spinner while checking for existing data
//   if (initialLoading) {
//     return (
//       <View style={[styles.container, styles.loadingContainer]}>
//         <ActivityIndicator size="large" color="#007AFF" />
//         <Text style={styles.loadingText}>Loading existing data...</Text>
//       </View>
//     );
//   }

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.heading}>Impact of Delimitation</Text>

//       {/* Show status indicator */}
//       {/* <View style={styles.statusContainer}>
//         <Text style={[styles.statusText, recordExists ? styles.existingData : styles.newData]}>
//           {recordExists ? '📝 Existing data found - You can update it' : '✨ New entry - Enter data below'}
//         </Text>
//       </View> */}

//       {/* Earlier Vidhan Sabha */}
//       <Text style={styles.label}>Earlier Vidhan Sabha</Text>
//       <TextInput
//         style={styles.input}
//         placeholder="Enter Earlier Vidhan Sabha"
//         placeholderTextColor="black"
//         value={earlierVidhanSabha}
//         onChangeText={setEarlierVidhanSabha}
//         editable={!loading}
//       />

//       {/* Present Vidhan Sabha */}
//       <Text style={styles.label}>Present Vidhan Sabha</Text>
//       <TextInput
//         style={styles.input}
//         placeholder="Enter Present Vidhan Sabha"
//         placeholderTextColor="black"
//         value={presentVidhanSabha}
//         onChangeText={setPresentVidhanSabha}
//         editable={!loading}
//       />

//       {/* Next Button */}
//       <TouchableOpacity
//         style={[styles.button,
//         (loading || !earlierVidhanSabha || !presentVidhanSabha) && styles.disabledButton]}
//         onPress={handleNext}
//         disabled={loading || !earlierVidhanSabha || !presentVidhanSabha}
//       >
//         <Text style={styles.buttonText}>
//           {loading ? (recordExists ? 'Updating...' : 'Saving...') : 'Next'}
//         </Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexGrow: 1,
//     padding: 20,
//     backgroundColor: '#fff',
//   },
//   loadingContainer: {
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   loadingText: {
//     marginTop: 10,
//     fontSize: 16,
//     color: '#666',
//   },
//   heading: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     textAlign: 'center',
//   },
//   statusContainer: {
//     backgroundColor: '#f8f9fa',
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 20,
//     borderLeftWidth: 4,
//     borderLeftColor: '#007AFF',
//   },
//   statusText: {
//     fontSize: 14,
//     fontWeight: '500',
//   },
//   existingData: {
//     color: '#28a745',
//   },
//   newData: {
//     color: '#007AFF',
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 6,
//     color: 'black',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     padding: 10,
//     marginBottom: 15,
//     fontSize: 15,
//     color: 'black'
//   },
//   button: {
//     backgroundColor: '#007AFF',
//     padding: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   disabledButton: {
//     backgroundColor: '#cccccc',
//   },
//   buttonText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
// });

// export default Question4;








// ------ CODE WITH OFFLINE LOGIC --------//////

import React, { useState, useContext, useEffect } from 'react';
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
import axios from 'axios';
import NetInfo from '@react-native-community/netinfo';
import { LocationContext } from '../context/LocationContext';
import { getDB } from '../utils/Sqlite'; // reuse your DB util

const Question4 = ({ navigation }) => {
  const [earlierVidhanSabha, setEarlierVidhanSabha] = useState('');
  const [presentVidhanSabha, setPresentVidhanSabha] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [recordExists, setRecordExists] = useState(false);

  const { locationData } = useContext(LocationContext);

  const API_BASE_URL = 'https://aslocality.pollfirst.in/api/AsQuestion4';

  // --- SQLite setup ---
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question4 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        earlier_vidhan_sabha TEXT,
        present_vidhan_sabha TEXT,
        synced INTEGER
      );
    `);
  };

  const upsertLocalRecord = async (locId, researcherMobile, earlier, present, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question4 (id, loc_id, researcher_mobile, earlier_vidhan_sabha, present_vidhan_sabha, synced)
       VALUES (
         (SELECT id FROM tbl_question4 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?,?
       );`,
      [locId, researcherMobile, locId, researcherMobile, earlier, present, synced]
    );
  };

  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question4 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question4 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        await createNewRecord({
          earlier_vidhan_sabha: record.earlier_vidhan_sabha,
          present_vidhan_sabha: record.present_vidhan_sabha,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: record.researcher_mobile,
        });
        await upsertLocalRecord(
          record.loc_id,
          record.researcher_mobile,
          record.earlier_vidhan_sabha,
          record.present_vidhan_sabha,
          1
        );
        console.log('Synced offline record:', record);
      } catch (err) {
        console.log('Failed to sync record:', err);
      }
    }
  };

  // --- API functions ---
  const createNewRecord = async (record) => {
    const response = await axios.post(API_BASE_URL, {
      earlier_vidhan_sabha: record.earlier_vidhan_sabha,
      present_vidhan_sabha: record.present_vidhan_sabha,
      pc_name: record.pc_name,
      ac_name: record.ac_name,
      village_name: record.village_name,
      loc_id: record.loc_id,
      researcher_mobile: parseInt(record.researcher_mobile),
    });
    return response.data;
  };

  const updateExistingRecord = async (record) => {
    const response = await axios.post(`${API_BASE_URL}/update`, {
      earlier_vidhan_sabha: record.earlier_vidhan_sabha,
      present_vidhan_sabha: record.present_vidhan_sabha,
      pc_name: record.pc_name,
      ac_name: record.ac_name,
      village_name: record.village_name,
      loc_id: record.loc_id,
      researcher_mobile: parseInt(record.researcher_mobile),
    });
    return response.data;
  };

  // --- Check existing ---
  useEffect(() => {
    const checkExistingData = async () => {
      if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
        setInitialLoading(false);
        return;
      }

      try {
        await createTable();
        const net = await NetInfo.fetch();

        if (net.isConnected) {
          await syncOfflineRecords();

          const response = await axios.get(
            `${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`
          );

          if (response.data.success && response.data.data) {
            const existingRecord = response.data.data.find(
              (r) => r.loc_id === locationData.LOC_ID
            );

            if (existingRecord) {
              setEarlierVidhanSabha(existingRecord.earlier_vidhan_sabha || '');
              setPresentVidhanSabha(existingRecord.present_vidhan_sabha || '');
              setRecordExists(true);

              await upsertLocalRecord(
                locationData.LOC_ID,
                locationData.Researcher_mobile,
                existingRecord.earlier_vidhan_sabha,
                existingRecord.present_vidhan_sabha,
                1
              );
            } else {
              setRecordExists(false);
            }
          }
        } else {
          const local = await getCachedRecord(
            locationData.LOC_ID,
            locationData.Researcher_mobile
          );
          if (local) {
            setEarlierVidhanSabha(local.earlier_vidhan_sabha || '');
            setPresentVidhanSabha(local.present_vidhan_sabha || '');
            setRecordExists(true);
          }
        }
      } catch (error) {
        // console.error('Error checking existing data:', error);
      } finally {
        setInitialLoading(false);
      }
    };

    checkExistingData();
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  // --- Save data ---
  const handleNext = async () => {
    if (!earlierVidhanSabha || !presentVidhanSabha) {
      Alert.alert('Validation Error', 'Please fill all fields');
      return;
    }

    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert('Error', 'Researcher mobile and Location ID are required from previous steps');
      return;
    }

    setLoading(true);

    try {
      const record = {
        earlier_vidhan_sabha: earlierVidhanSabha,
        present_vidhan_sabha: presentVidhanSabha,
        pc_name: locationData.PC_Name,
        ac_name: locationData.AC_Name,
        village_name: locationData.Village_Name,
        loc_id: locationData.LOC_ID,
        researcher_mobile: locationData.Researcher_mobile,
      };

      const net = await NetInfo.fetch();

      if (net.isConnected) {
        if (recordExists) {
          await updateExistingRecord(record);
          Alert.alert('Success', 'Data updated successfully!', [
            { text: 'OK', onPress: () => navigation.navigate('Question5') },
          ]);
        } else {
          await createNewRecord(record);
          Alert.alert('Success', 'Data saved successfully!', [
            { text: 'OK', onPress: () => navigation.navigate('Question5') },
          ]);
        }

        await upsertLocalRecord(
          record.loc_id,
          record.researcher_mobile,
          record.earlier_vidhan_sabha,
          record.present_vidhan_sabha,
          1
        );
      } else {
        await upsertLocalRecord(
          record.loc_id,
          record.researcher_mobile,
          record.earlier_vidhan_sabha,
          record.present_vidhan_sabha,
          0
        );
        Alert.alert('Offline', 'Data saved locally and will sync when online.', [
          { text: 'OK', onPress: () => navigation.navigate('Question5') },
        ]);
      }
    } catch (error) {
      console.error('Error saving data:', error);
      Alert.alert('Error', 'Failed to save data');
    } finally {
      setLoading(false);
    }
  };

  // --- UI ---
  if (initialLoading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading existing data...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Impact of Delimitation</Text>

      <Text style={styles.label}>Earlier Vidhan Sabha</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Earlier Vidhan Sabha"
        placeholderTextColor="black"
        value={earlierVidhanSabha}
        onChangeText={setEarlierVidhanSabha}
        editable={!loading}
      />

      <Text style={styles.label}>Present Vidhan Sabha</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Present Vidhan Sabha"
        placeholderTextColor="black"
        value={presentVidhanSabha}
        onChangeText={setPresentVidhanSabha}
        editable={!loading}
      />

      <TouchableOpacity
        style={[
          styles.button,
          (loading || !earlierVidhanSabha || !presentVidhanSabha) &&
            styles.disabledButton,
        ]}
        onPress={handleNext}
        disabled={loading || !earlierVidhanSabha || !presentVidhanSabha}
      >
        <Text style={styles.buttonText}>
          {loading ? (recordExists ? 'Updating...' : 'Saving...') : 'Next'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
    color: 'black',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    fontSize: 15,
    color: 'black',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  disabledButton: {
    backgroundColor: '#cccccc',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default Question4;
