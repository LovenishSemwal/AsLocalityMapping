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
import { LocationContext } from '../context/LocationContext'; // Adjust path as needed

// Configure your base URL
const API_BASE_URL = 'https://aslocality.pollfirst.in/api'; // Replace with your actual API URL

const Question1 = () => {
  const navigation = useNavigation();
  const { locationData, updateLocationData } = useContext(LocationContext);
  const [loading, setLoading] = useState(false);
  const [totalBooths, setTotalBooths] = useState('');
  const [existingRecord, setExistingRecord] = useState(null);

  // Check if record exists when component mounts
  useEffect(() => {
    if (locationData.Researcher_mobile && locationData.LOC_ID) {
      checkExistingRecord();
    }
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  // API Functions
  const createNewRecord = async (recordData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/AsQuestion1`, {
        totalBooths: recordData.totalBooths,
        pcName: recordData.pcName,
        acName: recordData.acName,
        villageName: recordData.villageName,
        locId: recordData.locId,
        researcherMobile: parseInt(recordData.researcherMobile)
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  };

  const getRecordsByResearcher = async (mobile) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/AsQuestion1/by-researcher/${mobile}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        return { success: false, data: [] }; // No records found
      }
      throw error.response?.data || error.message;
    }
  };

  const updateExistingRecord = async (recordData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/AsQuestion1/update`, {
        totalBooths: recordData.totalBooths,
        pcName: recordData.pcName,
        acName: recordData.acName,
        villageName: recordData.villageName,
        locId: recordData.locId,
        researcherMobile: parseInt(recordData.researcherMobile)
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  };

  // Check if record already exists for this researcher and location
  const checkExistingRecord = async () => {
    try {
      setLoading(true);
      const result = await getRecordsByResearcher(locationData.Researcher_mobile);

      if (result.success && result.data.length > 0) {
        // Find record with matching LocId
        const matchingRecord = result.data.find(
          record => record.locId === locationData.LOC_ID
        );

        if (matchingRecord) {
          setExistingRecord(matchingRecord);
          setTotalBooths(matchingRecord.totalBooths || '');
        }
      }
    } catch (error) {
      console.error('Error checking existing record:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle save/update data
  const saveData = async () => {
    if (!totalBooths.trim()) {
      Alert.alert('Error', 'Please enter total booths');
      return false;
    }

    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert('Error', 'Missing researcher mobile or location ID');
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
        researcherMobile: locationData.Researcher_mobile
      };

      let result;

      if (existingRecord) {
        // Update existing record
        result = await updateExistingRecord(recordData);
        Alert.alert('Success', 'Data updated successfully!');
      } else {
        // Create new record
        result = await createNewRecord(recordData);
        Alert.alert('Success', 'Data saved successfully!');
      }

      // Update context with total booths
      updateLocationData({
        Total_Booths: totalBooths.trim()
      });

      return true;
    } catch (error) {
      console.error('Error saving data:', error);
      Alert.alert(
        'Error',
        error.message || 'Failed to save data. Please try again.'
      );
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

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Loader */}
      {loading && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>
            {existingRecord ? 'Updating...' : 'Saving...'}
          </Text>
        </View>
      )}

      {/* Status Indicator */}
      {existingRecord && (
        <View style={styles.statusContainer}>
          <Text style={styles.statusText}>
            ✓ Existing data found - You can update it
          </Text>
        </View>
      )}

      {/* Question */}
      <Text style={styles.questionText}>
        Total Booths in the locality
      </Text>

      {/* Input */}
      <TextInput
        style={styles.input}
        placeholder="Enter total booths"
        placeholderTextColor="black"
        keyboardType="numeric"
        value={totalBooths}
        onChangeText={setTotalBooths}
        editable={!loading}
      />

      {/* Debug Info (Remove in production) */}
      {/* {__DEV__ && (
        <View style={styles.debugInfo}>
          <Text style={styles.debugText}>
            Researcher: {locationData.Researcher_mobile}
          </Text>
          <Text style={styles.debugText}>
            Location ID: {locationData.LOC_ID}
          </Text>
        </View>
      )} */}

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        {/* Save Button */}
        {/* <TouchableOpacity
          style={[styles.button, styles.saveButton]}
          onPress={saveData}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {existingRecord ? 'Update' : 'Save'}
          </Text>
        </TouchableOpacity> */}

        {/* Next Button */}
        <TouchableOpacity
          style={[
            styles.button,
            styles.nextButton,
            (!totalBooths.trim() || loading) && { backgroundColor: '#ccc' } // grey out if empty
          ]}
          onPress={handleNext}
          disabled={!totalBooths.trim() || loading} // disables button if no input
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
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  loaderContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  loadingText: {
    marginTop: 10,
    color: '#007AFF',
    fontSize: 14,
  },
  statusContainer: {
    backgroundColor: '#d4edda',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
    borderLeft: 4,
    borderLeftColor: '#28a745',
  },
  statusText: {
    color: '#155724',
    fontSize: 14,
    fontWeight: '500',
  },
  questionText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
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
  debugInfo: {
    backgroundColor: '#f8f9fa',
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  debugText: {
    fontSize: 12,
    color: '#6c757d',
    marginBottom: 2,
  },
  buttonContainer: {
    gap: 10,
  },
  button: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#28a745',
  },
  nextButton: {
    backgroundColor: '#007bff',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default Question1;
