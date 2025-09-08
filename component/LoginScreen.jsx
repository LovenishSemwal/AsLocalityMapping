//// ------- UI STRUCTURE --------////

// import React from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';
// import { useForm, Controller } from 'react-hook-form';

// const LoginScreen = ({ navigation }) => {
//   const { control, handleSubmit } = useForm();

//   const onSubmit = data => {
//     const { phone } = data;
//     if (phone.length === 10) {
//       navigation.navigate('DataScreen');
//     } else {
//       Alert.alert('Invalid number', 'Please enter a 10-digit phone number');
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//       style={styles.container}
//     >
//       {/* Main heading*/}
//       <View style={styles.topHeader}>
//         <Text style={styles.headingmain}>Assam LocalityMapping</Text>
//         <View style={styles.underline} />
//       </View>

//       {/* Login section */}
//       <View style={styles.innerContainer}>
//         <Text style={styles.heading}>Login</Text>

//         <View style={styles.inputContainer}>
//           <Controller
//             control={control}
//             name="phone"
//             rules={{ required: true }}
//             render={({ field: { onChange, value } }) => (
//               <TextInput
//                 style={styles.input}
//                 placeholder="Enter phone number"
//                 placeholderTextColor="black"
//                 keyboardType="numeric"
//                 maxLength={10}
//                 value={value}
//                 onChangeText={onChange}
//               />
//             )}
//           />
//         </View>

//         <TouchableOpacity
//           style={styles.button}
//           onPress={handleSubmit(onSubmit)}
//         >
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </KeyboardAvoidingView>
//   );
// };

// export default LoginScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     paddingHorizontal: 24,
//     paddingTop: 60,
//   },
//   topHeader: {
//     alignItems: 'center',
//     marginBottom: 40,
//   },
//   headingmain: {
//     fontSize: 40,
//     fontWeight: 'bold',
//     color: '#007AFF',
//     textAlign: 'center',
//     textShadowColor: 'rgba(0, 0, 0, 0.2)',
//     textShadowOffset: { width: 1, height: 1 },
//     textShadowRadius: 4,
//   },
//   underline: {
//     marginTop: 8,
//     height: 3,
//     width: 140,
//     backgroundColor: '#007AFF',
//     borderRadius: 10,
//   },
//   innerContainer: {
//     width: '100%',
//     alignItems: 'center',
//   },
//   heading: {
//     fontSize: 28,
//     fontWeight: '600',
//     marginBottom: 30,
//     color: '#333',
//   },
//   inputContainer: {
//     width: '100%',
//     marginBottom: 30,
//   },
//   input: {
//     width: '100%',
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 10,
//     padding: 14,
//     fontSize: 16,
//     backgroundColor: '#f9f9f9',
//     color:"black"
//   },
//   button: {
//     width: '100%',
//     backgroundColor: '#007AFF',
//     paddingVertical: 16,
//     borderRadius: 10,
//     alignItems: 'center',
//     elevation: 2,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 17,
//     fontWeight: '600',
//   },
// });


// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
//   ActivityIndicator,
// } from 'react-native';
// import { useForm, Controller } from 'react-hook-form';
// import axios from 'axios';

// const API_BASE_URL = "https://aslocality.pollfirst.in/api/location"; 
// const LoginScreen = ({ navigation }) => {
//   const { control, handleSubmit } = useForm();
//   const [loading, setLoading] = useState(false);

//   const onSubmit = async (data) => {
//     const { phone } = data;

//     if (phone.length !== 10) {
//       Alert.alert('Invalid number', 'Please enter a 10-digit phone number');
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await axios.post(`${API_BASE_URL}/login`, {
//         researcher_mobile: phone,
//       });

//       if (response.data.success) {
//         // ✅ Send the whole user object (from backend) to next screen
//         navigation.navigate("DataScreen", { userData: response.data.data });
//       } else {
//         Alert.alert("Login Failed", response.data.message || "Something went wrong");
//       }
//     } catch (error) {
//       console.error(error);
//       if (error.response) {
//         Alert.alert("Error", error.response.data.message || "Login failed");
//       } else {
//         Alert.alert("Error", "Unable to connect to server");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//       style={styles.container}
//     >
//       {/* Main heading*/}
//       <View style={styles.topHeader}>
//         <Text style={styles.headingmain}>Assam LocalityMapping</Text>
//         <View style={styles.underline} />
//       </View>

//       {/* Login section */}
//       <View style={styles.innerContainer}>
//         <Text style={styles.heading}>Login</Text>

//         <View style={styles.inputContainer}>
//           <Controller
//             control={control}
//             name="phone"
//             rules={{ required: true }}
//             render={({ field: { onChange, value } }) => (
//               <TextInput
//                 style={styles.input}
//                 placeholder="Enter phone number"
//                 placeholderTextColor="black"
//                 keyboardType="numeric"
//                 maxLength={10}
//                 value={value}
//                 onChangeText={onChange}
//               />
//             )}
//           />
//         </View>

//         <TouchableOpacity
//           style={styles.button}
//           onPress={handleSubmit(onSubmit)}
//           disabled={loading}
//         >
//           {loading ? (
//             <ActivityIndicator color="#fff" />
//           ) : (
//             <Text style={styles.buttonText}>Next</Text>
//           )}
//         </TouchableOpacity>
//       </View>
//     </KeyboardAvoidingView>
//   );
// };

// export default LoginScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     paddingHorizontal: 24,
//     paddingTop: 60,
//   },
//   topHeader: {
//     alignItems: 'center',
//     marginBottom: 40,
//   },
//   headingmain: {
//     fontSize: 40,
//     fontWeight: 'bold',
//     color: '#007AFF',
//     textAlign: 'center',
//     textShadowColor: 'rgba(0, 0, 0, 0.2)',
//     textShadowOffset: { width: 1, height: 1 },
//     textShadowRadius: 4,
//   },
//   underline: {
//     marginTop: 8,
//     height: 3,
//     width: 140,
//     backgroundColor: '#007AFF',
//     borderRadius: 10,
//   },
//   innerContainer: {
//     width: '100%',
//     alignItems: 'center',
//   },
//   heading: {
//     fontSize: 28,
//     fontWeight: '600',
//     marginBottom: 30,
//     color: '#333',
//   },
//   inputContainer: {
//     width: '100%',
//     marginBottom: 30,
//   },
//   input: {
//     width: '100%',
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 10,
//     padding: 14,
//     fontSize: 16,
//     backgroundColor: '#f9f9f9',
//     color:"black"
//   },
//   button: {
//     width: '100%',
//     backgroundColor: '#007AFF',
//     paddingVertical: 16,
//     borderRadius: 10,
//     alignItems: 'center',
//     elevation: 2,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 17,
//     fontWeight: '600',
//   },
// });








//// ------- MAIN CODE ------- ////

// import React, { useContext, useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
//   ActivityIndicator
// } from 'react-native';
// import { useForm, Controller } from 'react-hook-form';
// import axios from 'axios';
// import { LocationContext } from '../context/LocationContext';

// const API_BASE = 'https://aslocality.pollfirst.in/api/Location';

// const LoginScreen = ({ navigation }) => {
//   const { control, handleSubmit } = useForm();
//   const { updateLocationData, locationData } = useContext(LocationContext);
//   const [loading, setLoading] = useState(false);

//   const onSubmit = async (data) => {
//     const { phone } = data;
//     if (phone.length !== 10) {
//       Alert.alert('Invalid number', 'Please enter a 10-digit phone number');
//       return;
//     }

//     try {
//       setLoading(true);
//       console.log('Attempting login with phone:', phone);
      
//       const response = await axios.post(`${API_BASE}/login`, {
//         Researcher_mobile: phone
//       });

//       console.log('Login response:', response.data);

//       if (response.data.success) {
//         const userData = response.data.data;
//         console.log('User data received:', userData);
        
//         // Update context with the mobile number
//         const contextData = {
//           Researcher_mobile: phone, // Use the phone from input, not from response
//           State_Name: userData.State_Name || '',
//           PC_Name: userData.PC_Name || '',
//           AC_Name: userData.AC_Name || '',
//           Village_Name: userData.Village_Name || '',
//           LOC_ID: userData.LOC_ID || ''
//         };
        
//         console.log('Updating context with:', contextData);
//         updateLocationData(contextData);
        
//         // Wait a moment for context to update
//         setTimeout(() => {
//           console.log('Context after update:', locationData);
//           navigation.navigate('DataScreen');
//         }, 100);
        
//       } else {
//         Alert.alert('Login Failed', response.data.message);
//       }
//     } catch (error) {
//       console.log('Login error:', error.response?.data || error.message);
//       Alert.alert('Error', 'Something went wrong while logging in.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//       style={styles.container}
//     >
//       <View style={styles.topHeader}>
//         <Text style={styles.headingmain}>Assam LocalityMapping</Text>
//         <View style={styles.underline} />
//       </View>

//       <View style={styles.innerContainer}>
//         <Text style={styles.heading}>Login</Text>

//         {/* Debug info */}
//         <View style={styles.debugContainer}>
//           <Text style={styles.debugText}>Current Mobile of Researcher: {locationData.Researcher_mobile}</Text>
//         </View>

//         <View style={styles.inputContainer}>
//           <Controller
//             control={control}
//             name="phone"
//             rules={{ required: true }}
//             render={({ field: { onChange, value } }) => (
//               <TextInput
//                 style={styles.input}
//                 placeholder="Enter phone number"
//                 placeholderTextColor="black"
//                 keyboardType="numeric"
//                 maxLength={10}
//                 value={value}
//                 onChangeText={onChange}
//               />
//             )}
//           />
//         </View>

//         <TouchableOpacity
//           style={styles.button}
//           onPress={handleSubmit(onSubmit)}
//           disabled={loading}
//         >
//           {loading ? (
//             <ActivityIndicator color="#fff" />
//           ) : (
//             <Text style={styles.buttonText}>Next</Text>
//           )}
//         </TouchableOpacity>
//       </View>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     paddingHorizontal: 24,
//     paddingTop: 60,
//   },
//   topHeader: {
//     alignItems: 'center',
//     marginBottom: 40,
//   },
//   headingmain: {
//     fontSize: 40,
//     fontWeight: 'bold',
//     color: '#007AFF',
//     textAlign: 'center',
//     textShadowColor: 'rgba(0, 0, 0, 0.2)',
//     textShadowOffset: { width: 1, height: 1 },
//     textShadowRadius: 4,
//   },
//   underline: {
//     marginTop: 8,
//     height: 3,
//     width: 140,
//     backgroundColor: '#007AFF',
//     borderRadius: 10,
//   },
//   innerContainer: {
//     width: '100%',
//     alignItems: 'center',
//   },
//   heading: {
//     fontSize: 28,
//     fontWeight: '600',
//     marginBottom: 30,
//     color: '#333',
//   },
//   inputContainer: {
//     width: '100%',
//     marginBottom: 30,
//   },
//   input: {
//     width: '100%',
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 10,
//     padding: 14,
//     fontSize: 16,
//     backgroundColor: '#f9f9f9',
//     color: "black"
//   },
//   button: {
//     width: '100%',
//     backgroundColor: '#007AFF',
//     paddingVertical: 16,
//     borderRadius: 10,
//     alignItems: 'center',
//     elevation: 2,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 17,
//     fontWeight: '600',
//   },debugContainer: {
//     backgroundColor: '#f0f0f0',
//     padding: 10,
//     borderRadius: 5,
//     marginBottom: 10,
//   },
//   debugText: {
//     fontSize: 12,
//     color: '#666',
//   }
// });

// export default LoginScreen;







///// ------ CODE WITH OFFLINE LOGIC --------//////
import React, { useContext, useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import { LocationContext } from "../context/LocationContext";
import {
  getDB,
  createLoginTable,
  insertLogin,
  getUnsyncedLogins,
  markLoginAsSynced,
} from "../utils/Sqlite";

const API_BASE = "https://aslocality.pollfirst.in/api/Location";

const LoginScreen = ({ navigation }) => {
  const { control, handleSubmit } = useForm();
  const { updateLocationData, locationData } = useContext(LocationContext);
  const [loading, setLoading] = useState(false);

  // Setup DB + listener on mount
  useEffect(() => {
    const setup = async () => {
      const db = await getDB();
      await createLoginTable(db);
      const unsubscribe = startNetworkListener(db); // ✅ store unsubscribe
      return unsubscribe; // ✅ cleanup on unmount
    };
    setup();
  }, []);

  // Auto-sync when online
  const startNetworkListener = (db) => {
    return NetInfo.addEventListener(async (state) => {
      if (state.isConnected) {
        const unsynced = await getUnsyncedLogins(db);
        let navigated = false; // ✅ prevent multiple navigations
        for (const row of unsynced) {
          try {
            const response = await axios.post(`${API_BASE}/login`, {
              Researcher_mobile: row.mobile,
            });

            if (response.data.success) {
              const userData = response.data.data;

              const contextData = {
                Researcher_mobile: row.mobile,
                State_Name: userData.State_Name || "",
                PC_Name: userData.PC_Name || "",
                AC_Name: userData.AC_Name || "",
                Village_Name: userData.Village_Name || "",
                LOC_ID: userData.LOC_ID || "",
              };

              updateLocationData(contextData);
              await markLoginAsSynced(db, row.id);

              if (!navigated) {
                navigation.navigate("DataScreen"); // ✅ navigate once
                navigated = true;
              }
            }
          } catch (e) {
            console.log("Auto-sync failed:", e.message);
          }
        }
      }
    });
  };

  // Handle login click
  const onSubmit = async (data) => {
    const { phone } = data;
    if (phone.length !== 10) {
      Alert.alert("Invalid number", "Please enter a 10-digit phone number");
      return;
    }

    const db = await getDB();
    const net = await NetInfo.fetch();

    if (net.isConnected) {
      try {
        setLoading(true);
        const response = await axios.post(`${API_BASE}/login`, {
          Researcher_mobile: phone,
        });

        if (response.data.success) {
          const userData = response.data.data;

          const contextData = {
            Researcher_mobile: phone,
            State_Name: userData.State_Name || "",
            PC_Name: userData.PC_Name || "",
            AC_Name: userData.AC_Name || "",
            Village_Name: userData.Village_Name || "",
            LOC_ID: userData.LOC_ID || "",
          };

          updateLocationData(contextData);
          navigation.navigate("DataScreen");
        } else {
          Alert.alert("Login Failed", response.data.message);
        }
      } catch (err) {
        console.log("Login error:", err.message);
        Alert.alert("Login failed", "Please try again.");
      } finally {
        setLoading(false);
      }
    } else {
      // Offline → save login locally
      await insertLogin(db, phone);
      Alert.alert(
        "Offline Mode",
        "You are offline. Login will be processed once internet is back."
      );
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <View style={styles.topHeader}>
        <Text style={styles.headingmain}>Assam LocalityMapping</Text>
        <View style={styles.underline} />
      </View>

      <View style={styles.innerContainer}>
        <Text style={styles.heading}>Login</Text>

        <View style={styles.debugContainer}>
          <Text style={styles.debugText}>
            Current Mobile of Researcher: {locationData.Researcher_mobile}
          </Text>
        </View>

        <View style={styles.inputContainer}>
          <Controller
            control={control}
            name="phone"
            rules={{ required: true }}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.input}
                placeholder="Enter phone number"
                placeholderTextColor="black"
                keyboardType="numeric"
                maxLength={10}
                value={value}
                onChangeText={onChange}
              />
            )}
          />
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmit(onSubmit)}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Next</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  topHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  headingmain: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#007AFF',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  underline: {
    marginTop: 8,
    height: 3,
    width: 140,
    backgroundColor: '#007AFF',
    borderRadius: 10,
  },
  innerContainer: {
    width: '100%',
    alignItems: 'center',
  },
  heading: {
    fontSize: 28,
    fontWeight: '600',
    marginBottom: 30,
    color: '#333',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    color: "black"
  },
  button: {
    width: '100%',
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },debugContainer: {
    backgroundColor: '#f0f0f0',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  debugText: {
    fontSize: 12,
    color: '#666',
  }
});
