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




////-------main code --------///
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
import { useNavigation, useFocusEffect  } from "@react-navigation/native";

// Import the LocationContext
import { LocationContext } from "../context/LocationContext"; // Adjust path if needed
import LoginScreen from "./LoginScreen";

const Dashboard = ({ route }) => {
  const navigation = useNavigation();


  useFocusEffect(
  useCallback(() => {
    const onBackPress = () => true; // ⬅️ Block hardware back

    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      onBackPress
    );

    return () => subscription.remove(); // ✅ Proper cleanup
  }, [])
);


  // Access context
  const { locationData, updateLocationData } = useContext(LocationContext);

  const [questionTiles, setQuestionTiles] = useState(
    Array.from({ length: 28 }, (_, i) => ({
      id: `Q${i + 1}`,
      count: 0,
    }))
  );

  const [loading, setLoading] = useState(true);

  // Function to fetch data from API
  const fetchQuestionData = async () => {
    try {
      setLoading(true);
      
      // Construct the API URL using locationData from context
      // Changed loc_id to LOC_ID to match the context
      const apiUrl = `https://aslocality.pollfirst.in/api/AsDataCheck/CheckAll?loc_id=${locationData.LOC_ID}&researcher_mobile=${locationData.Researcher_mobile}`;
      
      console.log('Fetching data from:', apiUrl);
      
      const response = await fetch(apiUrl);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('API Response:', data);
      
      // Update question tiles with the fetched data
      const updatedTiles = questionTiles.map((tile, index) => {
        // Find the corresponding data for this question (as_question_1, as_question_2, etc.)
        const questionNumber = index + 1;
        const questionData = data.find(item => item.table === `as_question_${questionNumber}`);
        
        return {
          ...tile,
          count: questionData ? questionData.count : 0
        };
      });
      
      setQuestionTiles(updatedTiles);
      
    } catch (error) {
      console.error('Error fetching question data:', error);
      Alert.alert(
        'Error', 
        'Failed to fetch question data. Please check your internet connection and try again.',
        [
          {
            text: 'Retry',
            onPress: () => fetchQuestionData()
          },
          {
            text: 'Cancel',
            style: 'cancel'
          }
        ]
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch data when component mounts or when locationData changes
  useEffect(() => {
    // Changed loc_id to LOC_ID to match the context
    if (locationData && locationData.LOC_ID && locationData.Researcher_mobile) {
      fetchQuestionData();
    } else {
      // If locationData is not available, stop loading but show warning
      setLoading(false);
      console.warn('LocationData not available or missing required fields');
      console.log('Current locationData:', locationData);
      console.log('LOC_ID:', locationData?.LOC_ID);
      console.log('Researcher_mobile:', locationData?.Researcher_mobile);
    }
  }, [locationData]);

  // Function to refresh data
  const handleRefresh = () => {
    fetchQuestionData();
  };

  const handleBoxClick = (questionId) => {
    const screenName = `Question${questionId.replace("Q", "")}`;
    navigation.navigate(screenName, {
      ...route.params,
      locationData, // Passing location data to next screen if needed
    });
  };

  const handleback= () =>{
    navigation.navigate(LoginScreen)
  }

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

      {/* Location info and refresh button */}
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>Researcher: {locationData?.Researcher_mobile || 'N/A'}</Text>
        <Text style={styles.infoText}>State: {locationData?.State_Name || 'N/A'}</Text>
        <Text style={styles.infoText}>PC: {locationData?.PC_Name || 'N/A'}</Text>
        <Text style={styles.infoText}>AC: {locationData?.AC_Name || 'N/A'}</Text>
        <Text style={styles.infoText}>Village: {locationData?.Village_Name || 'N/A'}</Text>
        {/* Changed loc_id to LOC_ID to match the context */}
        <Text style={styles.infoText}>Location ID: {locationData?.LOC_ID || 'N/A'}</Text>
        
        <TouchableOpacity style={styles.refreshButton} onPress={handleRefresh}>
          <Text style={styles.refreshButtonText}>Refresh Data</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        {questionTiles.map(({ id, count }) => {
          // Green if count > 0, Red if count = 0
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

      {/* 🔹 Button to go to DataScreen */}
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
  container: {
    padding: 16,
    alignItems: "center",
  },
  topHeader: {
    alignItems: "center",
    marginBottom: 40,
  },
  headingmain: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#007AFF",
    textAlign: "center",
    textShadowColor: "rgba(0, 0, 0, 0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  underline: {
    marginTop: 8,
    height: 3,
    width: 140,
    backgroundColor: "#007AFF",
    borderRadius: 10,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1d4ed8",
    marginBottom: 20,
    textAlign: "center",
    width: "100%",
  },
  infoContainer: {
    marginBottom: 20,
    padding: 16,
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
    width: "100%",
  },
  infoText: {
    fontSize: 14,
    marginBottom: 4,
    color: "#374151",
  },
  refreshButton: {
    backgroundColor: "#007AFF",
    padding: 10,
    borderRadius: 6,
    marginTop: 10,
    alignItems: "center",
  },
  refreshButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 16,
  },
  box: {
    width: 90,
    height: 90,
    margin: 6,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    padding: 4,
  },
  boxTitle: {
    fontSize: 14,
    color: "white",
    textAlign: "center",
  },
  boxCount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    marginTop: 4,
  },
    dataButton: {
    backgroundColor: "#1d4ed8",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 30,
    alignSelf: "center",
    marginBottom:40
  },
  dataButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },

});

export default Dashboard;