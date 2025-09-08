//// ------- UI STRUCTURE --------////

// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   ActivityIndicator,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";

// const Dashboard = ({ route }) => {
//   const navigation = useNavigation();

//   const [questionTiles, setQuestionTiles] = useState(
//     Array.from({ length: 28 }, (_, i) => ({
//       id: `Q${i + 1}`,
//       count: 0, // Random count for demo
//     }))
//   );

//   const [loading, setLoading] = useState(true);

//   // Simulate API loading delay
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 1500); // 1.5 sec delay for demo
//     return () => clearTimeout(timer);
//   }, []);

//   const handleBoxClick = (questionId) => {
//     const screenName = `Question${questionId.replace("Q", "")}`;
//     navigation.navigate(screenName, {
//       ...route.params,
//     });
//   };

//   if (loading) {
//     return (
//       <View style={[styles.container, { justifyContent: "center", flex: 1 }]}>
//         <ActivityIndicator size="large" color="#007AFF" />
//       </View>
//     );
//   }

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <View style={styles.topHeader}>
//         <Text style={styles.headingmain}>Assam LocalityMapping</Text>
//         <View style={styles.underline} />
//       </View>

//       <Text style={styles.header}>Dashboard</Text>

//       <View style={styles.grid}>
//         {questionTiles.map(({ id, count }) => {
//           const bgColor = count > 0 ? "#16a34a" : "#dc2626";
//           return (
//             <TouchableOpacity
//               key={id}
//               style={[styles.box, { backgroundColor: bgColor }]}
//               onPress={() => handleBoxClick(id)}
//             >
//               <Text style={styles.boxTitle}>{id}</Text>
//               <Text style={styles.boxCount}>{count}</Text>
//             </TouchableOpacity>
//           );
//         })}
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     alignItems: "center",
//   },
//   topHeader: {
//     alignItems: "center",
//     marginBottom: 40,
//   },
//   headingmain: {
//     fontSize: 40,
//     fontWeight: "bold",
//     color: "#007AFF",
//     textAlign: "center",
//     textShadowColor: "rgba(0, 0, 0, 0.2)",
//     textShadowOffset: { width: 1, height: 1 },
//     textShadowRadius: 4,
//   },
//   underline: {
//     marginTop: 8,
//     height: 3,
//     width: 140,
//     backgroundColor: "#007AFF",
//     borderRadius: 10,
//   },
//   header: {
//     fontSize: 24,
//     fontWeight: "bold",
//     color: "#1d4ed8",
//     marginBottom: 20,
//     textAlign: "center",
//     width: "100%",
//   },
//   grid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "center",
//     marginTop: 16,
//   },
//   box: {
//     width: 90,
//     height: 90,
//     margin: 6,
//     borderRadius: 8,
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 4,
//   },
//   boxTitle: {
//     fontSize: 14,
//     color: "white",
//     textAlign: "center",
//   },
//   boxCount: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "white",
//     marginTop: 4,
//   },
// });

// export default Dashboard;








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext, useCallback } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   ActivityIndicator,
//   Alert,
//   BackHandler,
// } from "react-native";
// import { useNavigation, useFocusEffect  } from "@react-navigation/native";

// // Import the LocationContext
// import { LocationContext } from "../context/LocationContext"; // Adjust path if needed
// import LoginScreen from "./LoginScreen";

// const Dashboard = ({ route }) => {
//   const navigation = useNavigation();


//   useFocusEffect(
//   useCallback(() => {
//     const onBackPress = () => true; // ⬅️ Block hardware back

//     const subscription = BackHandler.addEventListener(
//       "hardwareBackPress",
//       onBackPress
//     );

//     return () => subscription.remove(); // ✅ Proper cleanup
//   }, [])
// );


//   // Access context
//   const { locationData, updateLocationData } = useContext(LocationContext);

//   const [questionTiles, setQuestionTiles] = useState(
//     Array.from({ length: 28 }, (_, i) => ({
//       id: `Q${i + 1}`,
//       count: 0,
//     }))
//   );

//   const [loading, setLoading] = useState(true);

//   // Function to fetch data from API
//   const fetchQuestionData = async () => {
//     try {
//       setLoading(true);

//       // Construct the API URL using locationData from context
//       // Changed loc_id to LOC_ID to match the context
//       const apiUrl = `https://aslocality.pollfirst.in/api/AsDataCheck/CheckAll?loc_id=${locationData.LOC_ID}&researcher_mobile=${locationData.Researcher_mobile}`;

//       console.log('Fetching data from:', apiUrl);

//       const response = await fetch(apiUrl);

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();
//       console.log('API Response:', data);

//       // Update question tiles with the fetched data
//       const updatedTiles = questionTiles.map((tile, index) => {
//         // Find the corresponding data for this question (as_question_1, as_question_2, etc.)
//         const questionNumber = index + 1;
//         const questionData = data.find(item => item.table === `as_question_${questionNumber}`);

//         return {
//           ...tile,
//           count: questionData ? questionData.count : 0
//         };
//       });

//       setQuestionTiles(updatedTiles);

//     } catch (error) {
//       console.error('Error fetching question data:', error);
//       Alert.alert(
//         'Error', 
//         'Failed to fetch question data. Please check your internet connection and try again.',
//         [
//           {
//             text: 'Retry',
//             onPress: () => fetchQuestionData()
//           },
//           {
//             text: 'Cancel',
//             style: 'cancel'
//           }
//         ]
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch data when component mounts or when locationData changes
//   useEffect(() => {
//     // Changed loc_id to LOC_ID to match the context
//     if (locationData && locationData.LOC_ID && locationData.Researcher_mobile) {
//       fetchQuestionData();
//     } else {
//       // If locationData is not available, stop loading but show warning
//       setLoading(false);
//       console.warn('LocationData not available or missing required fields');
//       console.log('Current locationData:', locationData);
//       console.log('LOC_ID:', locationData?.LOC_ID);
//       console.log('Researcher_mobile:', locationData?.Researcher_mobile);
//     }
//   }, [locationData]);

//   // Function to refresh data
//   const handleRefresh = () => {
//     fetchQuestionData();
//   };

//   const handleBoxClick = (questionId) => {
//     const screenName = `Question${questionId.replace("Q", "")}`;
//     navigation.navigate(screenName, {
//       ...route.params,
//       locationData, // Passing location data to next screen if needed
//     });
//   };

//   const handleback= () =>{
//     navigation.navigate(LoginScreen)
//   }

//   if (loading) {
//     return (
//       <View style={[styles.container, { justifyContent: "center", flex: 1 }]}>
//         <ActivityIndicator size="large" color="#007AFF" />
//         <Text style={styles.loadingText}>Loading question data...</Text>
//       </View>
//     );
//   }

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <View style={styles.topHeader}>
//         <Text style={styles.headingmain}>Assam LocalityMapping</Text>
//         <View style={styles.underline} />
//       </View>

//       <Text style={styles.header}>Dashboard</Text>

//       {/* Location info and refresh button */}
//       <View style={styles.infoContainer}>
//         <Text style={styles.infoText}>Researcher: {locationData?.Researcher_mobile || 'N/A'}</Text>
//         <Text style={styles.infoText}>State: {locationData?.State_Name || 'N/A'}</Text>
//         <Text style={styles.infoText}>PC: {locationData?.PC_Name || 'N/A'}</Text>
//         <Text style={styles.infoText}>AC: {locationData?.AC_Name || 'N/A'}</Text>
//         <Text style={styles.infoText}>Village: {locationData?.Village_Name || 'N/A'}</Text>
//         {/* Changed loc_id to LOC_ID to match the context */}
//         <Text style={styles.infoText}>Location ID: {locationData?.LOC_ID || 'N/A'}</Text>

//         <TouchableOpacity style={styles.refreshButton} onPress={handleRefresh}>
//           <Text style={styles.refreshButtonText}>Refresh Data</Text>
//         </TouchableOpacity>
//       </View>

//       <View style={styles.grid}>
//         {questionTiles.map(({ id, count }) => {
//           // Green if count > 0, Red if count = 0
//           const bgColor = count > 0 ? "#16a34a" : "#dc2626";
//           return (
//             <TouchableOpacity
//               key={id}
//               style={[styles.box, { backgroundColor: bgColor }]}
//               onPress={() => handleBoxClick(id)}
//             >
//               <Text style={styles.boxTitle}>{id}</Text>
//               <Text style={styles.boxCount}>{count}</Text>
//             </TouchableOpacity>
//           );
//         })}
//       </View>

//       {/* 🔹 Button to go to DataScreen */}
//       <TouchableOpacity 
//         style={styles.dataButton} 
//         onPress={() => navigation.navigate("DataScreen")}
//       >
//         <Text style={styles.dataButtonText}>Go to Data Screen</Text>
//       </TouchableOpacity>


//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     alignItems: "center",
//   },
//   topHeader: {
//     alignItems: "center",
//     marginBottom: 40,
//   },
//   headingmain: {
//     fontSize: 40,
//     fontWeight: "bold",
//     color: "#007AFF",
//     textAlign: "center",
//     textShadowColor: "rgba(0, 0, 0, 0.2)",
//     textShadowOffset: { width: 1, height: 1 },
//     textShadowRadius: 4,
//   },
//   underline: {
//     marginTop: 8,
//     height: 3,
//     width: 140,
//     backgroundColor: "#007AFF",
//     borderRadius: 10,
//   },
//   header: {
//     fontSize: 24,
//     fontWeight: "bold",
//     color: "#1d4ed8",
//     marginBottom: 20,
//     textAlign: "center",
//     width: "100%",
//   },
//   infoContainer: {
//     marginBottom: 20,
//     padding: 16,
//     backgroundColor: "#f8f9fa",
//     borderRadius: 8,
//     width: "100%",
//   },
//   infoText: {
//     fontSize: 14,
//     marginBottom: 4,
//     color: "#374151",
//   },
//   refreshButton: {
//     backgroundColor: "#007AFF",
//     padding: 10,
//     borderRadius: 6,
//     marginTop: 10,
//     alignItems: "center",
//   },
//   refreshButtonText: {
//     color: "white",
//     fontWeight: "bold",
//     fontSize: 14,
//   },
//   loadingText: {
//     marginTop: 10,
//     fontSize: 16,
//     color: "#666",
//   },
//   grid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "center",
//     marginTop: 16,
//   },
//   box: {
//     width: 90,
//     height: 90,
//     margin: 6,
//     borderRadius: 8,
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 4,
//   },
//   boxTitle: {
//     fontSize: 14,
//     color: "white",
//     textAlign: "center",
//   },
//   boxCount: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "white",
//     marginTop: 4,
//   },
//   dataButton: {
//   backgroundColor: "#1d4ed8",
//   paddingVertical: 12,
//   paddingHorizontal: 20,
//   borderRadius: 8,
//   marginTop: 30,
//   alignSelf: "center",
//   marginBottom:40
// },
// dataButtonText: {
//   color: "white",
//   fontSize: 16,
//   fontWeight: "bold",
//   textAlign: "center",
// },

// });

// export default Dashboard;







// ------ CODE WITH OFFLINE LOGIC --------//////

import React, { useState, useEffect, useContext, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  BackHandler,
} from "react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import NetInfo from "@react-native-community/netinfo";
import axios from 'axios';
import { LocationContext } from "../context/LocationContext";
import {
  getDB,
  createQuestionStatusTable,
  upsertQuestionStatus,
  getCachedQuestionStatus,
} from "../utils/Sqlite";

// Configure your base URL
const API_BASE_URL = 'https://aslocality.pollfirst.in/api';

const Dashboard = ({ route }) => {
  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => true; // Block hardware back
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );
      return () => subscription.remove();
    }, [])
  );

  const { locationData } = useContext(LocationContext);

  const [questionTiles, setQuestionTiles] = useState(
    Array.from({ length: 28 }, (_, i) => ({
      id: `Q${i + 1}`,
      count: 0,
    }))
  );
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  // Enhanced function to build complete request payload for each question
  const buildRequestPayload = (questionNumber, record) => {
    const basePayload = {
      loc_id: record.loc_id,
      researcher_mobile: parseInt(record.researcher_mobile),
      pc_name: locationData.PC_Name,
      ac_name: locationData.AC_Name,
      village_name: locationData.Village_Name,
    };

    // Question-specific payload modifications
    switch (questionNumber) {
      case 1:
        // Q1 uses camelCase format
        return {
          locId: record.loc_id,
          researcherMobile: parseInt(record.researcher_mobile),
          pcName: locationData.PC_Name,
          acName: locationData.AC_Name,
          villageName: locationData.Village_Name,
          totalBooths: record.total_booths,
        };

      case 2:
        // Q2 uses snake_case format
        return {
          loc_Id: record.loc_id,
          researcher_Mobile: parseInt(record.researcher_mobile),
          pc_Name: locationData.PC_Name,
          ac_Name: locationData.AC_Name,
          village_Name: locationData.Village_Name,
          total_Voters: record.total_voters,
        };

      case 3:
        return {
          loc_Id: record.loc_id,
          researcher_Mobile: parseInt(record.researcher_mobile),
          pc_Name: locationData.PC_Name,
          ac_Name: locationData.AC_Name,
          village_Name: locationData.Village_Name,
          panchayat_ward: record.panchayat_ward,
        };

      case 4:
        return {
          loc_Id: record.loc_id,
          researcher_Mobile: parseInt(record.researcher_mobile),
          pc_Name: locationData.PC_Name,
          ac_Name: locationData.AC_Name,
          village_Name: locationData.Village_Name,
          earlier_vidhan_sabha: record.earlier_vidhan_sabha,
          present_vidhan_sabha: record.present_vidhan_sabha,
        };

      case 5:
        return {
          loc_Id: record.loc_id,
          researcher_Mobile: parseInt(record.researcher_mobile),
          pc_Name: locationData.PC_Name,
          ac_Name: locationData.AC_Name,
          village_Name: locationData.Village_Name,
          type_of_area: record.type_of_area,
        };

      case 6:
        return {
          name: record.name,
          community: record.community,
          designation: record.designation,
          gender: record.gender,
          age: record.age,
          mobile: record.mobile,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile)
        };

      case 7:
        return {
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
        }

      case 8:
        return {
          booth_no: record.booth_no,
          name_of_BLA: record.name_of_BLA,
          community: record.community,
          gender: record.gender,
          age: record.age,
          mobile: record.mobile,
          login_done: record.login_done,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile),
        };


      case 9:
        return {
          loc_id: record.loc_id,
          researcher_mobile: record.researcher_mobile,
          which_party_appears_stronger_in_the_area: record.answer,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
        };

      case 10:
        return {
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile),
          what_are_the_reasons: record.answer,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
        };

      case 11:
        return {
          community: record.community,
          voters: record.voters,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: record.researcher_mobile,
        }

      case 12:
        return {
          name_of_group_leader: record.names,
          community: record.communities,
          mobile: record.mobiles,
          leaning_to_which_party: record.leanings,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile),
        };

      case 13:
        return {
          party: record.party,
          condition_of_party_organization: record.condition,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: record.researcher_mobile,
        }
      case 14:
        return {
          ...basePayload,
          main_development_work_carried_out_by_MLA_or_MP_inthearea: record.works,
        };

      case 15:
        return {
          electricity_supply: record.electricity,
          condition_of_roads: record.roads,
          drinking_water: record.water,
          govt_hospitals_and_health_services: record.hospitals,
          govt_schools: record.schools,
          employment_opportunities: record.employment,
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile),
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
        };

      case 16:
        return {
          main_developmental_needs_of_the_people_of_the_area: record.needs,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: record.researcher_mobile,
        }

      case 17:
        return {
          segment: record.segment,
          community: record.community,
          families: record.families,
          voters: record.voters,
          imp_people_name: record.imp_people_name,
          mobile: record.mobile,
          political_leaning: record.political_leaning,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile)
        };


      case 18:
        return {
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile),
          other_imp_communities_in_the_area: record.answer,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
        };

      case 19:
        return {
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

      case 20: {
        // Parse JSON array (stored as data_json in SQLite)
        const workers = JSON.parse(record.data_json);

        const parties = workers.map((w) => w.party.trim());
        const names = workers.map((w) => w.name.trim());
        const communities = workers.map((w) => w.community.trim());
        const genders = workers.map((w) => w.gender.trim());
        const ages = workers.map((w) => w.age.trim());
        const mobiles = workers.map((w) => w.mobile.trim());
        const impacts = workers.map((w) => w.impact.trim());

        return {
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
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile),
        };
      }

      case 21:
        const blas = JSON.parse(record.payload); // stored as array in SQLite

        const names = blas.map(b => b.name.trim()).filter(Boolean);
        const genders = blas.map(b => b.gender.trim()).filter(Boolean);
        const ages = blas.map(b => b.age.trim()).filter(Boolean);
        const communities = blas.map(b => b.community.trim()).filter(Boolean);
        const mobiles = blas.map(b => b.mobile.trim()).filter(Boolean);
        const importants = blas.map(b => b.important.trim()).filter(Boolean);
        const pols = blas.map(b => b.pol.trim()).filter(Boolean);
        const impacts = blas.map(b => b.impact.trim()).filter(Boolean);

        return {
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

      case 22:
        return {
          name_of_organization: record.names,
          impact: record.impacts,
          impact_in_which_groups: record.groups,
          imp_person: record.persons,
          mobile: record.mobiles,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile),
        };

      case 23: {
        const forms = JSON.parse(record.data);

        return {
          name_of_the_person: forms.map(f => f.name.trim()).join(","),
          gender: forms.map(f => f.gender.trim()).join(","),
          age: forms.map(f => f.age.trim()).join(","),
          community: forms.map(f => f.community.trim()).join(","),
          party: forms.map(f => f.party.trim()).join(","),
          mobile: forms.map(f => f.mobile.trim()).join(","),
          whatsapp: forms.map(f => f.whatsapp.trim()).join(","),
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile),
        };
      }

      case 24:
        return {
          booth_no: record.booth_no,
          party: record.party,
          name_of_booth_agent: record.name,
          community: record.community,
          gender: record.gender,
          age: record.age,
          mobile: record.mobile,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile),
        };

      case 25:
        return {
          post: record.post,
          name_of_the_govt_employee: record.name,
          gender: record.gender,
          age: record.age,
          community: record.community,
          mobile: record.mobile,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile),
        };


      case 26:
        return {
          post: record.post,
          name_of_the_govt_employee: record.name,
          gender: record.gender,
          age: record.age,
          community: record.community,
          mobile: record.mobile,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile),
        };


      case 27:
        return {
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile),
          suggested_locality_or_booth_strategy: record.suggested_locality_or_booth_strategy,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
        };

      case 28:
        return {
          name_of_the_person: record.names,
          community: record.communities,
          mobile: record.mobiles,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: parseInt(record.researcher_mobile),
        };



      default:
        return basePayload;
    }
  };

  // Generic sync function for any question table
  const syncQuestionTable = async (questionNumber, tableName) => {
    const db = await getDB();

    try {
      // Get unsynced records for this question
      const [result] = await db.executeSql(
        `SELECT * FROM ${tableName} WHERE synced=0;`
      );
      const unsynced = result.rows.raw();

      console.log(`Found ${unsynced.length} unsynced records for ${tableName}`);

      let syncedCount = 0;
      for (let record of unsynced) {
        try {
          // Build complete request payload specific to this question
          const requestData = buildRequestPayload(questionNumber, record);

          // Determine API endpoint
          const apiEndpoint = `${API_BASE_URL}/AsQuestion${questionNumber}`;

          console.log(`Syncing Q${questionNumber} →`, requestData);

          // Try to create new record on server
          await axios.post(apiEndpoint, requestData);

          // Mark as synced locally
          await db.executeSql(
            `UPDATE ${tableName} SET synced=1 WHERE id=?;`,
            [record.id]
          );

          syncedCount++;
          console.log(`Synced record ${record.id} for ${tableName}`);

        } catch (apiError) {
          console.log(
            `Failed to sync record ${record.id} for ${tableName}:`,
            apiError.response?.data || apiError.message
          );
          // Continue with other records even if one fails
        }
      }

      return syncedCount;

    } catch (error) {
      console.error(`Error syncing ${tableName}:`, error);
      return 0;
    }
  };

  // Main sync all function
  const syncAllOfflineData = async () => {
    const net = await NetInfo.fetch();
    if (!net.isConnected) {
      Alert.alert('No Internet', 'Please check your internet connection and try again.');
      return;
    }

    setSyncing(true);
    let totalSynced = 0;
    let errors = [];

    try {
      // Define all your question tables
      const questionTables = [
        { number: 1, table: 'tbl_question1' },
        { number: 2, table: 'tbl_question2' },
        { number: 3, table: 'tbl_question3' },
        { number: 4, table: 'tbl_question4' },
        { number: 5, table: 'tbl_question5' },
        { number: 6, table: 'tbl_question6' },
        { number: 7, table: 'tbl_question7' },
        { number: 8, table: 'tbl_question8' },
        { number: 9, table: 'tbl_question9' },
        { number: 10, table: 'tbl_question10' },
        { number: 11, table: 'tbl_question11' },
        { number: 12, table: 'tbl_question12' },
        { number: 13, table: 'tbl_question13' },
        { number: 14, table: 'tbl_question14' },
        { number: 15, table: 'tbl_question15' },
        { number: 16, table: 'tbl_question16' },
        { number: 17, table: 'tbl_question17' },
        { number: 18, table: 'tbl_question18' },
        { number: 19, table: 'tbl_question19' },
        { number: 20, table: 'tbl_question20' },
        { number: 21, table: 'tbl_question21' },
        { number: 22, table: 'tbl_question22' },
        { number: 23, table: 'tbl_question23' },
        { number: 24, table: 'tbl_question24' },
        { number: 25, table: 'tbl_question25' },
        { number: 26, table: 'tbl_question26' },
        { number: 27, table: 'tbl_question27' },
        { number: 28, table: 'tbl_question28' },


      ];

      // Sync each question table
      for (let questionTable of questionTables) {
        try {
          const syncedCount = await syncQuestionTable(
            questionTable.number,
            questionTable.table
          );
          totalSynced += syncedCount;

          if (syncedCount > 0) {
            console.log(`Synced ${syncedCount} records for Question ${questionTable.number}`);
          }
        } catch (error) {
          errors.push(`Question ${questionTable.number}: ${error.message}`);
        }
      }

      // Show result to user
      if (totalSynced > 0) {
        Alert.alert(
          'Sync Complete',
          `Successfully synced ${totalSynced} records to server!${errors.length > 0 ? '\n\nSome errors occurred - check console for details.' : ''}`
        );

        // Refresh the dashboard to show updated counts
        await fetchQuestionData();
      } else {
        Alert.alert('Sync Complete', 'No offline data found to sync.');
      }

    } catch (error) {
      console.error('Sync all failed:', error);
      Alert.alert('Sync Error', 'Failed to sync data. Please try again.');
    } finally {
      setSyncing(false);
    }
  };

  // Existing functions remain the same
  const fetchQuestionData = async () => {
    const db = await getDB();
    await createQuestionStatusTable(db);

    const net = await NetInfo.fetch();

    if (net.isConnected) {
      try {
        setLoading(true);

        const apiUrl = `https://aslocality.pollfirst.in/api/AsDataCheck/CheckAll?loc_id=${locationData.LOC_ID}&researcher_mobile=${locationData.Researcher_mobile}`;
        console.log("Fetching online:", apiUrl);

        const response = await fetch(apiUrl);
        const data = await response.json();

        // Update SQLite with new counts
        for (let i = 0; i < 28; i++) {
          const questionNumber = i + 1;
          const questionData = data.find(
            (item) => item.table === `as_question_${questionNumber}`
          );
          const count = questionData ? questionData.count : 0;

          await upsertQuestionStatus(
            db,
            locationData.LOC_ID,
            locationData.Researcher_mobile,
            questionNumber,
            count
          );
        }

        // Refresh from DB
        const cached = await getCachedQuestionStatus(
          db,
          locationData.LOC_ID,
          locationData.Researcher_mobile
        );
        updateTilesFromCache(cached);

      } catch (error) {
        console.error("Online fetch failed:", error.message);
        Alert.alert("Error", "Could not fetch from server, loading offline data.");
        const cached = await getCachedQuestionStatus(
          db,
          locationData.LOC_ID,
          locationData.Researcher_mobile
        );
        updateTilesFromCache(cached);
      } finally {
        setLoading(false);
      }
    } else {
      console.log("Offline → loading cached question status");
      const cached = await getCachedQuestionStatus(
        db,
        locationData.LOC_ID,
        locationData.Researcher_mobile
      );
      updateTilesFromCache(cached);
      setLoading(false);
    }
  };

  // Update state from DB data
  const updateTilesFromCache = (cached) => {
    const updated = questionTiles.map((tile, index) => {
      const questionNumber = index + 1;
      const found = cached.find((c) => c.question_no === questionNumber);
      return { ...tile, count: found ? found.count : 0 };
    });
    setQuestionTiles(updated);
  };

  useEffect(() => {
    if (locationData?.LOC_ID && locationData?.Researcher_mobile) {
      fetchQuestionData();
    } else {
      setLoading(false);
    }
  }, [locationData]);

  const handleRefresh = () => {
    fetchQuestionData();
  };

  const handleBoxClick = (questionId) => {
    const screenName = `Question${questionId.replace("Q", "")}`;
    navigation.navigate(screenName, {
      ...route.params,
      locationData,
    });
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: "center", flex: 1 }]}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading question data...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.topHeader}>
        <Text style={styles.headingmain}>Assam LocalityMapping</Text>
        <View style={styles.underline} />
      </View>

      <Text style={styles.header}>Dashboard</Text>

      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          Researcher: {locationData?.Researcher_mobile || "N/A"}
        </Text>
        <Text style={styles.infoText}>
          State: {locationData?.State_Name || "N/A"}
        </Text>
        <Text style={styles.infoText}>
          PC: {locationData?.PC_Name || "N/A"}
        </Text>
        <Text style={styles.infoText}>
          AC: {locationData?.AC_Name || "N/A"}
        </Text>
        <Text style={styles.infoText}>
          Village: {locationData?.Village_Name || "N/A"}
        </Text>
        <Text style={styles.infoText}>
          Location ID: {locationData?.LOC_ID || "N/A"}
        </Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.actionButton, styles.refreshButton]}
            onPress={handleRefresh}
            disabled={syncing}
          >
            <Text style={styles.buttonText}>Refresh Data</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.syncButton]}
            onPress={syncAllOfflineData}
            disabled={syncing || loading}
          >
            {syncing ? (
              <View style={styles.syncingContainer}>
                <ActivityIndicator size="small" color="white" />
                <Text style={styles.buttonText}>Syncing...</Text>
              </View>
            ) : (
              <Text style={styles.buttonText}>Sync All Data</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.grid}>
        {questionTiles.map(({ id, count }) => {
          const bgColor = count > 0 ? "#16a34a" : "#dc2626";
          return (
            <TouchableOpacity
              key={id}
              style={[styles.box, { backgroundColor: bgColor }]}
              onPress={() => handleBoxClick(id)}
            >
              <Text style={styles.boxTitle}>{id}</Text>
              <Text style={styles.boxCount}>{count}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Button to go to DataScreen */}
      <TouchableOpacity
        style={styles.dataButton}
        onPress={() => navigation.navigate("DataScreen")}
      >
        <Text style={styles.dataButtonText}>Go to Data Screen</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: "center" },
  topHeader: { alignItems: "center", marginBottom: 40 },
  headingmain: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#007AFF",
    textAlign: "center",
  },
  underline: {
    marginTop: 8,
    height: 3,
    width: 140,
    backgroundColor: "#007AFF",
    borderRadius: 10,
  },
  header: { fontSize: 24, fontWeight: "bold", color: "#1d4ed8", marginBottom: 20 },
  infoContainer: {
    marginBottom: 20,
    padding: 16,
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
    width: "100%",
  },
  infoText: { fontSize: 14, marginBottom: 4, color: "#374151" },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    gap: 10,
  },
  actionButton: {
    flex: 1,
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 5,
  },
  refreshButton: {
    backgroundColor: "#007AFF",
  },
  syncButton: {
    backgroundColor: "#10b981", // Green color for sync
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
    textAlign: "center",
  },
  syncingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  loadingText: { marginTop: 10, fontSize: 16, color: "#666" },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", marginTop: 16 },
  box: {
    width: 90,
    height: 90,
    margin: 6,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    padding: 4,
  },
  boxTitle: { fontSize: 14, color: "white", textAlign: "center" },
  boxCount: { fontSize: 18, fontWeight: "bold", color: "white", marginTop: 4 },
  dataButton: {
    backgroundColor: "#1d4ed8",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 30,
    alignSelf: "center",
    marginBottom: 40
  },
  dataButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default Dashboard;