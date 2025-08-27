// import React, { useState } from "react";
// import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
// import { useNavigation } from "@react-navigation/native"

// const Question15 = () => {
//   const navigation = useNavigation();
//   const [answers, setAnswers] = useState({
//     electricity: "",
//     roads: "",
//     water: "",
//     hospitals: "",
//     schools: "",
//     employment: "",
//   });

//   const handleSelect = (field, value) => {
//     setAnswers({ ...answers, [field]: value });
//   };

//   const handleNext = () => {
//     navigation.navigate("Question16");
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.title}>Condition of Facilities</Text>

//       {/* Electricity */}
//       <Text style={styles.label}>Electricity Supply</Text>
//       <View style={styles.optionRow}>
//         {["22 Hours +", "12 to 22 Hours", "Below 12 Hours"].map((opt) => (
//           <TouchableOpacity
//             key={opt}
//             style={[
//               styles.optionButton,
//               answers.electricity === opt && styles.selected,
//             ]}
//             onPress={() => handleSelect("electricity", opt)}
//           >
//             <Text
//               style={[
//                 styles.optionText,
//                 answers.electricity === opt && styles.selectedText,
//               ]}
//             >
//               {opt}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       {/* Roads */}
//       <Text style={styles.label}>Condition of Roads</Text>
//       <View style={styles.optionRow}>
//         {["Good", "Average", "Poor"].map((opt) => (
//           <TouchableOpacity
//             key={opt}
//             style={[
//               styles.optionButton,
//               answers.roads === opt && styles.selected,
//             ]}
//             onPress={() => handleSelect("roads", opt)}
//           >
//             <Text
//               style={[
//                 styles.optionText,
//                 answers.roads === opt && styles.selectedText,
//               ]}
//             >
//               {opt}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       {/* Drinking Water */}
//       <Text style={styles.label}>Drinking Water</Text>
//       <View style={styles.optionRow}>
//         {["Good", "Average", "Poor"].map((opt) => (
//           <TouchableOpacity
//             key={opt}
//             style={[
//               styles.optionButton,
//               answers.water === opt && styles.selected,
//             ]}
//             onPress={() => handleSelect("water", opt)}
//           >
//             <Text
//               style={[
//                 styles.optionText,
//                 answers.water === opt && styles.selectedText,
//               ]}
//             >
//               {opt}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       {/* Hospitals */}
//       <Text style={styles.label}>Govt hospitals & health services</Text>
//       <View style={styles.optionRow}>
//         {["Good", "Average", "Poor"].map((opt) => (
//           <TouchableOpacity
//             key={opt}
//             style={[
//               styles.optionButton,
//               answers.hospitals === opt && styles.selected,
//             ]}
//             onPress={() => handleSelect("hospitals", opt)}
//           >
//             <Text
//               style={[
//                 styles.optionText,
//                 answers.hospitals === opt && styles.selectedText,
//               ]}
//             >
//               {opt}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       {/* Schools */}
//       <Text style={styles.label}>Govt Schools</Text>
//       <View style={styles.optionRow}>
//         {["Good", "Average", "Poor"].map((opt) => (
//           <TouchableOpacity
//             key={opt}
//             style={[
//               styles.optionButton,
//               answers.schools === opt && styles.selected,
//             ]}
//             onPress={() => handleSelect("schools", opt)}
//           >
//             <Text
//               style={[
//                 styles.optionText,
//                 answers.schools === opt && styles.selectedText,
//               ]}
//             >
//               {opt}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       {/* Employment */}
//       <Text style={styles.label}>Employment Opportunities</Text>
//       <View style={styles.optionRow}>
//         {["Good", "Average", "Poor"].map((opt) => (
//           <TouchableOpacity
//             key={opt}
//             style={[
//               styles.optionButton,
//               answers.employment === opt && styles.selected,
//             ]}
//             onPress={() => handleSelect("employment", opt)}
//           >
//             <Text
//               style={[
//                 styles.optionText,
//                 answers.employment === opt && styles.selectedText,
//               ]}
//             >
//               {opt}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
//         <Text style={styles.nextText}>Next</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 15, backgroundColor: "#fff" },
//   title: { fontSize: 20, fontWeight: "bold", marginBottom: 20, textAlign: "center", color: "black" },
//   label: { fontSize: 16, marginTop: 15, marginBottom: 5, textAlign: "center", color: "black" },
//   optionRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center" },
//   optionButton: {
//     borderWidth: 1,
//     borderColor: "#aaa",
//     padding: 10,
//     margin: 5,
//     borderRadius: 5,
//   },
//   optionText: {
//     color: "black",
//     fontSize: 14,
//     fontWeight: "500",
//   },
//   selectedText: {
//     color: "white",
//   },
//   selected: { backgroundColor: "#aee1f9", borderColor: "#0077b6" },
//   nextButton: {
//     backgroundColor: "#007BFF",
//     padding: 15,
//     borderRadius: 8,
//     alignItems: "center",
//     marginTop:20
//   },
//   nextText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "600",
//   },
// });

// export default Question15;


import React, { useState, useContext, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { LocationContext } from "../context/LocationContext"; // Adjust path as needed

const Question15 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);
  const [answers, setAnswers] = useState({
    electricity: "",
    roads: "",
    water: "",
    hospitals: "",
    schools: "",
    employment: "",
  });
  const [isExistingRecord, setIsExistingRecord] = useState(false);
  const [loading, setLoading] = useState(false);

  // Base URL for your API - adjust according to your setup
  const BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion15";

  // Map frontend field names to API field names
  const mapToApiFields = (answers) => ({
    electricity_supply: answers.electricity,
    condition_of_roads: answers.roads,
    drinking_water: answers.water,
    govt_hospitals_and_health_services: answers.hospitals,
    govt_schools: answers.schools,
    employment_opportunities: answers.employment,
    loc_id: locationData.LOC_ID,
    researcher_mobile: parseInt(locationData.Researcher_mobile),
    pc_name: locationData.PC_Name,
    ac_name: locationData.AC_Name,
    village_name: locationData.Village_Name,
  });

  // Map API response back to frontend field names
  const mapFromApiFields = (apiData) => ({
    electricity: apiData.electricity_supply || "",
    roads: apiData.condition_of_roads || "",
    water: apiData.drinking_water || "",
    hospitals: apiData.govt_hospitals_and_health_services || "",
    schools: apiData.govt_schools || "",
    employment: apiData.employment_opportunities || "",
  });

  // Check for existing data when component loads
  useEffect(() => {
    if (locationData.Researcher_mobile) {
      fetchExistingData();
    }
  }, [locationData.Researcher_mobile]);

  // GET API - Fetch existing data
  const fetchExistingData = async () => {
    try {
      const response = await axios.get(
        `${BASE_URL}/by-researcher/${locationData.Researcher_mobile}`
      );

      if (response.data.success && response.data.data.length > 0) {
        // Find record matching current location
        const existingRecord = response.data.data.find(
          record => record.loc_id === locationData.LOC_ID
        );

        if (existingRecord) {
          setAnswers(mapFromApiFields(existingRecord));
          setIsExistingRecord(true);
        }
      }
    } catch (error) {
      // If 404 or no records found, it's fine - user will create new record
      console.log("No existing data found or error fetching:", error.response?.status);
    }
  };

  // CREATE API - Insert new record
  const createRecord = async (apiData) => {
    try {
      const response = await axios.post(BASE_URL, apiData);
      if (response.data.success) {
        Alert.alert("Success", "Data saved successfully!");
        return true;
      }
    } catch (error) {
      Alert.alert("Error", "Failed to save data: " + (error.response?.data?.message || error.message));
      return false;
    }
  };

  // UPDATE API - Update existing record
  const updateRecord = async (apiData) => {
    try {
      const response = await axios.post(`${BASE_URL}/update`, apiData);
      if (response.data.success) {
        Alert.alert("Success", "Data updated successfully!");
        return true;
      }
    } catch (error) {
      Alert.alert("Error", "Failed to update data: " + (error.response?.data?.message || error.message));
      return false;
    }
  };

  const handleSelect = (field, value) => {
    setAnswers({ ...answers, [field]: value });
  };

  const validateData = () => {
    if (!locationData.LOC_ID || !locationData.Researcher_mobile) {
      Alert.alert("Error", "Location ID and Researcher mobile are required!");
      return false;
    }

    // Check if any field is still empty
    for (let key in answers) {
      if (!answers[key]) {
        Alert.alert("Error", "Please answer all the questions before proceeding.");
        return false;
      }
    }

    return true;
  };


  const handleNext = async () => {
    if (!validateData()) return;

    setLoading(true);

    try {
      const apiData = mapToApiFields(answers);
      let success = false;

      if (isExistingRecord) {
        // Update existing record
        success = await updateRecord(apiData);
      } else {
        // Create new record
        success = await createRecord(apiData);
      }

      if (success) {
        navigation.navigate("Question16");
      }
    } catch (error) {
      Alert.alert("Error", "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Condition of Facilities</Text>

      {/* Show indicator if updating existing record */}
      {isExistingRecord && (
        <Text style={styles.updateIndicator}>Updating existing data</Text>
      )}

      {/* Electricity */}
      <Text style={styles.label}>Electricity Supply</Text>
      <View style={styles.optionRow}>
        {["22 Hours +", "12 to 22 Hours", "Below 12 Hours"].map((opt) => (
          <TouchableOpacity
            key={opt}
            style={[
              styles.optionButton,
              answers.electricity === opt && styles.selected,
            ]}
            onPress={() => handleSelect("electricity", opt)}
          >
            <Text
              style={[
                styles.optionText,
                answers.electricity === opt && styles.selectedText,
              ]}
            >
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Roads */}
      <Text style={styles.label}>Condition of Roads</Text>
      <View style={styles.optionRow}>
        {["Good", "Average", "Poor"].map((opt) => (
          <TouchableOpacity
            key={opt}
            style={[
              styles.optionButton,
              answers.roads === opt && styles.selected,
            ]}
            onPress={() => handleSelect("roads", opt)}
          >
            <Text
              style={[
                styles.optionText,
                answers.roads === opt && styles.selectedText,
              ]}
            >
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Drinking Water */}
      <Text style={styles.label}>Drinking Water</Text>
      <View style={styles.optionRow}>
        {["Good", "Average", "Poor"].map((opt) => (
          <TouchableOpacity
            key={opt}
            style={[
              styles.optionButton,
              answers.water === opt && styles.selected,
            ]}
            onPress={() => handleSelect("water", opt)}
          >
            <Text
              style={[
                styles.optionText,
                answers.water === opt && styles.selectedText,
              ]}
            >
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Hospitals */}
      <Text style={styles.label}>Govt hospitals & health services</Text>
      <View style={styles.optionRow}>
        {["Good", "Average", "Poor"].map((opt) => (
          <TouchableOpacity
            key={opt}
            style={[
              styles.optionButton,
              answers.hospitals === opt && styles.selected,
            ]}
            onPress={() => handleSelect("hospitals", opt)}
          >
            <Text
              style={[
                styles.optionText,
                answers.hospitals === opt && styles.selectedText,
              ]}
            >
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Schools */}
      <Text style={styles.label}>Govt Schools</Text>
      <View style={styles.optionRow}>
        {["Good", "Average", "Poor"].map((opt) => (
          <TouchableOpacity
            key={opt}
            style={[
              styles.optionButton,
              answers.schools === opt && styles.selected,
            ]}
            onPress={() => handleSelect("schools", opt)}
          >
            <Text
              style={[
                styles.optionText,
                answers.schools === opt && styles.selectedText,
              ]}
            >
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Employment */}
      <Text style={styles.label}>Employment Opportunities</Text>
      <View style={styles.optionRow}>
        {["Good", "Average", "Poor"].map((opt) => (
          <TouchableOpacity
            key={opt}
            style={[
              styles.optionButton,
              answers.employment === opt && styles.selected,
            ]}
            onPress={() => handleSelect("employment", opt)}
          >
            <Text
              style={[
                styles.optionText,
                answers.employment === opt && styles.selectedText,
              ]}
            >
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.nextButton, loading && styles.disabledButton]}
        onPress={handleNext}
        disabled={loading}
      >
        <Text style={styles.nextText}>
          {loading ? "Processing..." : isExistingRecord ? "Update & Next" : "Save & Next"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff", flexGrow: 1 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20, textAlign: "center", color: "black" },
  updateIndicator: {
    fontSize: 14,
    textAlign: "center",
    color: "#007BFF",
    marginBottom: 10,
    fontStyle: "italic"
  },
  label: { fontSize: 16, marginTop: 15, marginBottom: 5, textAlign: "center", color: "black" },
  optionRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center" },
  optionButton: {
    borderWidth: 1,
    borderColor: "#aaa",
    padding: 10,
    margin: 5,
    borderRadius: 5,
  },
  optionText: {
    color: "black",
    fontSize: 14,
    fontWeight: "500",
  },
  selectedText: {
    color: "white",
  },
  selected: { backgroundColor: "#aee1f9", borderColor: "#0077b6" },
  nextButton: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 40
  },
  disabledButton: {
    backgroundColor: "#ccc",
  },
  nextText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default Question15;