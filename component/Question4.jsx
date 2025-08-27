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


import React, { useState, useContext, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { LocationContext } from '../context/LocationContext'; // Adjust path as needed

const Question4 = ({ navigation }) => {
  const [earlierVidhanSabha, setEarlierVidhanSabha] = useState('');
  const [presentVidhanSabha, setPresentVidhanSabha] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [recordExists, setRecordExists] = useState(false);

  const { locationData } = useContext(LocationContext);

  // Your API base URL - update this to your actual backend URL
  const API_BASE_URL = 'https://aslocality.pollfirst.in/api/AsQuestion4';

  // Check for existing data when component mounts
  useEffect(() => {
    const checkExistingData = async () => {
      if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
        setInitialLoading(false);
        return;
      }

      try {
        const response = await axios.get(
          `${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`
        );

        if (response.data.success && response.data.data) {
          // Find record with matching loc_id
          const existingRecord = response.data.data.find(
            record => record.loc_id === locationData.LOC_ID
          );

          if (existingRecord) {
            // Populate fields with existing data
            setEarlierVidhanSabha(existingRecord.earlier_vidhan_sabha || '');
            setPresentVidhanSabha(existingRecord.present_vidhan_sabha || '');
            setRecordExists(true);
            console.log('Existing data loaded:', existingRecord);
          } else {
            // No record found for this loc_id, fields remain empty
            setRecordExists(false);
            console.log('No existing record found for this location');
          }
        }
      } catch (error) {
        console.error('Error checking existing data:', error);

        // If error is 404 (no records found), that's expected for new records
        if (error.response?.status === 404) {
          setRecordExists(false);
        } else {
          // Show error only for actual network/server errors
          Alert.alert(
            'Warning',
            'Could not check for existing data. You can still proceed to enter new data.'
          );
        }
      } finally {
        setInitialLoading(false);
      }
    };

    checkExistingData();
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  const handleNext = async () => {
    if (!earlierVidhanSabha || !presentVidhanSabha) {
      Alert.alert('Validation Error', 'Please fill all fields');
      return;
    }

    // Validate required context data
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert('Error', 'Researcher mobile and Location ID are required from previous steps');
      return;
    }

    setLoading(true);

    try {
      // Prepare the data object
      const apiData = {
        earlier_vidhan_sabha: earlierVidhanSabha,
        present_vidhan_sabha: presentVidhanSabha,
        pc_name: locationData.PC_Name || null,
        ac_name: locationData.AC_Name || null,
        village_name: locationData.Village_Name || null,
        loc_id: locationData.LOC_ID,
        researcher_mobile: parseInt(locationData.Researcher_mobile)
      };

      let response;

      if (recordExists) {
        // Update existing record
        response = await axios.post(`${API_BASE_URL}/update`, apiData);

        if (response.data.success) {
          Alert.alert('Success', 'Data updated successfully!', [
            { text: 'OK', onPress: () => navigation.navigate('Question5') }
          ]);
        }
      } else {
        // Create new record
        response = await axios.post(API_BASE_URL, apiData);

        if (response.data.success) {
          Alert.alert('Success', 'Data saved successfully!', [
            { text: 'OK', onPress: () => navigation.navigate('Question5') }
          ]);
        }
      }

    } catch (error) {
      console.error('API Error:', error);

      let errorMessage = 'An error occurred while saving data';

      if (error.response) {
        // Server responded with error status
        errorMessage = error.response.data?.message || `Server Error: ${error.response.status}`;
      } else if (error.request) {
        // Network error
        errorMessage = 'Network error. Please check your internet connection.';
      }

      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Show loading spinner while checking for existing data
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

      {/* Show status indicator */}
      {/* <View style={styles.statusContainer}>
        <Text style={[styles.statusText, recordExists ? styles.existingData : styles.newData]}>
          {recordExists ? '📝 Existing data found - You can update it' : '✨ New entry - Enter data below'}
        </Text>
      </View> */}

      {/* Earlier Vidhan Sabha */}
      <Text style={styles.label}>Earlier Vidhan Sabha</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Earlier Vidhan Sabha"
        placeholderTextColor="black"
        value={earlierVidhanSabha}
        onChangeText={setEarlierVidhanSabha}
        editable={!loading}
      />

      {/* Present Vidhan Sabha */}
      <Text style={styles.label}>Present Vidhan Sabha</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Present Vidhan Sabha"
        placeholderTextColor="black"
        value={presentVidhanSabha}
        onChangeText={setPresentVidhanSabha}
        editable={!loading}
      />

      {/* Next Button */}
      <TouchableOpacity
        style={[styles.button,
        (loading || !earlierVidhanSabha || !presentVidhanSabha) && styles.disabledButton]}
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
  statusContainer: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
  },
  existingData: {
    color: '#28a745',
  },
  newData: {
    color: '#007AFF',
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
    color: 'black'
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