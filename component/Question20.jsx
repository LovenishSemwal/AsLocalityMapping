// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
// } from 'react-native';
// import { useNavigation } from "@react-navigation/native"

// const Question20 = () => {
//   const navigation = useNavigation();
//   const [blas, setBlas] = useState([
//     { party: '', name: '', community: '', gender: '', age: '', mobile: '', impact: '' }
//   ]);

//   const handleAddBla = () => {
//     setBlas([
//       ...blas,
//       { party: '', name: '', community: '', gender: '', age: '', mobile: '', impact: '' }
//     ]);
//   };

//   const handleRemoveBla = (index) => {
//     const updatedBlas = blas.filter((_, i) => i !== index);
//     setBlas(updatedBlas);
//   };

//   const handleInputChange = (index, field, value) => {
//     const updatedBlas = [...blas];
//     updatedBlas[index][field] = value;
//     setBlas(updatedBlas);
//   };

//   const handleNext = () => {
//     navigation.navigate("Question21");
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.heading}>Workers Annoyed with their Parties</Text>

//       {blas.map((bla, index) => (
//         <View key={index} style={styles.blaCard}>
//           {/* Cross Button (Manual) */}
//           {blas.length > 1 && (
//             <TouchableOpacity
//               style={styles.removeBtn}
//               onPress={() => handleRemoveBla(index)}
//             >
//               <Text style={styles.crossText}>×</Text>
//             </TouchableOpacity>
//           )}

//           {/* Party */}
//           <TextInput
//             style={styles.input}
//             placeholder="Party"
//             placeholderTextColor="black"
//             value={bla.party}
//             onChangeText={(text) => handleInputChange(index, 'party', text)}
//           />

//           {/* Name of the Worker */}
//           <TextInput
//             style={styles.input}
//             placeholder="Name of the Worker"
//             placeholderTextColor="black"
//             value={bla.name}
//             onChangeText={(text) => handleInputChange(index, 'name', text)}
//           />

//           {/* Community */}
//           <TextInput
//             style={styles.input}
//             placeholder="Community"
//             placeholderTextColor="black"
//             value={bla.community}
//             onChangeText={(text) => handleInputChange(index, 'community', text)}
//           />

//           {/* Gender */}
//           <View style={styles.row}>
//             <Text style={styles.label}>Gender:</Text>
//             {['M', 'F', 'T'].map((g) => (
//               <TouchableOpacity
//                 key={g}
//                 style={[
//                   styles.option,
//                   bla.gender === g && styles.selectedOption
//                 ]}
//                 onPress={() => handleInputChange(index, 'gender', g)}
//               >
//                 <Text
//                   style={[
//                     styles.optionText,
//                     bla.gender === g && styles.selectedText
//                   ]}
//                 >
//                   {g}
//                 </Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           {/* Age */}
//           <TextInput
//             style={styles.input}
//             placeholder="Age"
//             placeholderTextColor="black"
//             keyboardType="numeric"
//             value={bla.age}
//             onChangeText={(text) => handleInputChange(index, 'age', text)}
//           />

//           {/* Mobile */}
//           <TextInput
//             style={styles.input}
//             placeholder="Mobile"
//             placeholderTextColor="black"
//             keyboardType="phone-pad"
//             value={bla.mobile}
//             onChangeText={(text) => handleInputChange(index, 'mobile', text)}
//           />

//           {/* Impact */}
//           <View style={styles.row}>
//             <Text style={styles.label}>Impact:</Text>
//             {['High', 'Med', 'Low'].map((status) => (
//               <TouchableOpacity
//                 key={status}
//                 style={[
//                   styles.option,
//                   bla.impact === status && styles.selectedOption
//                 ]}
//                 onPress={() => handleInputChange(index, 'impact', status)}
//               >
//                 <Text
//                   style={[
//                     styles.optionText,
//                     bla.impact === status && styles.selectedText
//                   ]}
//                 >
//                   {status}
//                 </Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </View>
//       ))}

//       {/* Add More Button */}
//       <TouchableOpacity style={styles.addMoreBtn} onPress={handleAddBla}>
//         <Text style={styles.addMoreText}>+ Add More</Text>
//       </TouchableOpacity>

//       {/* Next Button */}
//       <TouchableOpacity
//         style={styles.nextButton}
//         onPress={handleNext}
//       >
//         <Text style={styles.nextButtonText}>Next</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 15,
//     backgroundColor: '#fff',
//   },
//   heading: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 15,
//     textAlign:"center"
//   },
//   blaCard: {
//     backgroundColor: '#f8f9fa',
//     padding: 15,
//     marginBottom: 15,
//     borderRadius: 8,
//     position: 'relative',
//   },
//   removeBtn: {
//     position: 'absolute',
//     top: 5,
//     right: 5,
//     zIndex: 1,
//   },
//   crossText: {
//     fontSize: 22,
//     color: 'red',
//     fontWeight: 'bold',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 6,
//     paddingHorizontal: 10,
//     paddingVertical: 8,
//     fontSize: 14,
//     marginBottom: 10,
//     backgroundColor: '#fff',
//   },
//   row: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 10,
//   },
//   label: {
//     marginRight: 10,
//     fontWeight: 'bold',
//     fontSize: 14,
//   },
//   option: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 6,
//     marginHorizontal: 4,
//   },
//   selectedOption: {
//     backgroundColor: '#007bff',
//     borderColor: '#007bff',
//   },
//   optionText: {
//     color: '#333',
//   },
//   selectedText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   addMoreBtn: {
//     backgroundColor: '#28a745',
//     padding: 12,
//     borderRadius: 6,
//     alignItems: 'center',
//   },
//   addMoreText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   nextButton: {
//     backgroundColor: "#007AFF",
//     paddingVertical: 14,
//     paddingHorizontal: 40,
//     borderRadius: 10,
//     marginTop: 10
//   },
//   nextButtonText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "600",
//     textAlign: "center"
//   },
// });

// export default Question20;


import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { LocationContext } from "../context/LocationContext";

const Question20 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [blas, setBlas] = useState([
    { party: "", name: "", community: "", gender: "", age: "", mobile: "", impact: "" },
  ]);
  const [hasExistingData, setHasExistingData] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion20";

  // Fetch existing records on load
  useEffect(() => {
    if (locationData.Researcher_mobile && locationData.LOC_ID) {
      fetchExistingData();
    }
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  const fetchExistingData = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get(
        `${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`
      );

      if (res.data.success && res.data.data.length > 0) {
        const currentRecords = res.data.data.filter(
          (r) => r.loc_id === locationData.LOC_ID
        );

        if (currentRecords.length > 0) {
          setHasExistingData(true);

          const allForms = [];
          currentRecords.forEach((record) => {
            const parties = record.party?.split(",").map((x) => x.trim()) || [""];
            const names = record.name_of_the_worker?.split(",").map((x) => x.trim()) || [""];
            const communities = record.community?.split(",").map((x) => x.trim()) || [""];
            const genders = record.gender?.split(",").map((x) => x.trim()) || [""];
            const ages = record.age?.toString().split(",").map((x) => x.trim()) || [""];
            const mobiles = record.mobile?.toString().split(",").map((x) => x.trim()) || [""];
            const impacts = record.impact?.split(",").map((x) => x.trim()) || [""];

            const max = Math.max(
              parties.length,
              names.length,
              communities.length,
              genders.length,
              ages.length,
              mobiles.length,
              impacts.length
            );

            for (let i = 0; i < max; i++) {
              allForms.push({
                party: parties[i] || "",
                name: names[i] || "",
                community: communities[i] || "",
                gender: genders[i] || "",
                age: ages[i] || "",
                mobile: mobiles[i] || "",
                impact: impacts[i] || "",
              });
            }
          });

          setBlas(allForms);
        }
      }
    } catch (err) {
      console.log("Fetch error:", err.response?.data || err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Handlers
  const handleAddBla = () => {
    setBlas([
      ...blas,
      { party: "", name: "", community: "", gender: "", age: "", mobile: "", impact: "" },
    ]);
  };

  const handleRemoveBla = (index) => {
    const updatedBlas = blas.filter((_, i) => i !== index);
    setBlas(
      updatedBlas.length
        ? updatedBlas
        : [{ party: "", name: "", community: "", gender: "", age: "", mobile: "", impact: "" }]
    );
  };

  const handleInputChange = (index, field, value) => {
    const updatedBlas = [...blas];
    updatedBlas[index][field] = value;
    setBlas(updatedBlas);
  };

  // Save Data
  const saveData = async () => {
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert("Error", "Researcher mobile & Location ID required.");
      return;
    }

    // Check mandatory fields for each entry
    for (let i = 0; i < blas.length; i++) {
      const b = blas[i];
      if (!b.party.trim()) {
        Alert.alert("Error", `Please enter Party for worker ${i + 1}`);
        return;
      }
      if (!b.name.trim()) {
        Alert.alert("Error", `Please enter Name for worker ${i + 1}`);
        return;
      }
      if (!b.community.trim()) {
        Alert.alert("Error", `Please enter Community for worker ${i + 1}`);
        return;
      }
      if (!b.gender.trim()) {
        Alert.alert("Error", `Please select Gender for worker ${i + 1}`);
        return;
      }
      if (!b.age.trim()) {
        Alert.alert("Error", `Please enter Age for worker ${i + 1}`);
        return;
      }
      if (!b.mobile.trim()) {
        Alert.alert("Error", `Please enter Mobile for worker ${i + 1}`);
        return;
      }
      if (!b.impact.trim()) {
        Alert.alert("Error", `Please select Impact for worker ${i + 1}`);
        return;
      }

      // Mobile number must be exactly 10 digits (numeric only)
      const mobileRegex = /^[0-9]{10}$/;
      if (!mobileRegex.test(b.mobile.trim())) {
        Alert.alert("Error", `Please enter a valid 10-digit mobile number for Form ${i + 1}.`);
        return;
      }
    }

    setIsLoading(true);
    try {
      const parties = blas.map((b) => b.party.trim());
      const names = blas.map((b) => b.name.trim());
      const communities = blas.map((b) => b.community.trim());
      const genders = blas.map((b) => b.gender.trim());
      const ages = blas.map((b) => b.age.trim());
      const mobiles = blas.map((b) => b.mobile.trim());
      const impacts = blas.map((b) => b.impact.trim());

      const payload = {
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
        loc_id: locationData.LOC_ID,
        researcher_mobile: parseInt(locationData.Researcher_mobile),
      };

      const res = hasExistingData
        ? await axios.post(`${API_BASE_URL}/update`, payload)
        : await axios.post(API_BASE_URL, payload);

      if (res.data.success) {
        Alert.alert("Success", hasExistingData ? "Data updated" : "Data saved", [
          { text: "OK", onPress: () => navigation.navigate("Question21") },
        ]);
      } else {
        Alert.alert("Error", res.data.message || "Save failed");
      }
    } catch (err) {
      console.error("Save error:", err.response?.data || err.message);
      Alert.alert("Error", err.response?.data?.message || "Save failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Workers Annoyed with their Parties</Text>

      {blas.map((bla, index) => (
        <View key={index} style={styles.blaCard}>
          {/* Remove */}
          {blas.length > 1 && (
            <TouchableOpacity
              style={styles.removeBtn}
              onPress={() => handleRemoveBla(index)}
            >
              <Text style={styles.crossText}>×</Text>
            </TouchableOpacity>
          )}

          <TextInput
            style={styles.input}
            placeholder="Party"
            value={bla.party}
            onChangeText={(t) => handleInputChange(index, "party", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Name of the Worker"
            value={bla.name}
            onChangeText={(t) => handleInputChange(index, "name", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Community"
            value={bla.community}
            onChangeText={(t) => handleInputChange(index, "community", t)}
          />

          {/* Gender */}
          <View style={styles.row}>
            <Text style={styles.label}>Gender:</Text>
            {["M", "F", "T"].map((g) => (
              <TouchableOpacity
                key={g}
                style={[styles.option, bla.gender === g && styles.selectedOption]}
                onPress={() => handleInputChange(index, "gender", g)}
              >
                <Text
                  style={[
                    styles.optionText,
                    bla.gender === g && styles.selectedText,
                  ]}
                >
                  {g}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={styles.input}
            placeholder="Age"
            keyboardType="numeric"
            value={bla.age}
            onChangeText={(t) => handleInputChange(index, "age", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Mobile"
            keyboardType="phone-pad"
            value={bla.mobile}
            onChangeText={(t) => handleInputChange(index, "mobile", t)}
          />

          {/* Impact */}
          <View style={styles.row}>
            <Text style={styles.label}>Impact:</Text>
            {["High", "Med", "Low"].map((status) => (
              <TouchableOpacity
                key={status}
                style={[styles.option, bla.impact === status && styles.selectedOption]}
                onPress={() => handleInputChange(index, "impact", status)}
              >
                <Text
                  style={[
                    styles.optionText,
                    bla.impact === status && styles.selectedText,
                  ]}
                >
                  {status}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.addMoreBtn} onPress={handleAddBla}>
        <Text style={styles.addMoreText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.nextButton}
        onPress={saveData}
        disabled={isLoading}
      >
        <Text style={styles.nextButtonText}>
          {isLoading ? "Saving..." : "Save & Next"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: "#fff" },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  blaCard: {
    backgroundColor: "#f8f9fa",
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    position: "relative",
  },
  removeBtn: { position: "absolute", top: 5, right: 5, zIndex: 1 },
  crossText: { fontSize: 22, color: "red", fontWeight: "bold" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  label: { marginRight: 10, fontWeight: "bold", fontSize: 14 },
  option: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginHorizontal: 4,
  },
  selectedOption: { backgroundColor: "#007bff", borderColor: "#007bff" },
  optionText: { color: "#333" },
  selectedText: { color: "#fff", fontWeight: "bold" },
  addMoreBtn: {
    backgroundColor: "#28a745",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  addMoreText: { color: "#fff", fontWeight: "bold" },
  nextButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
    marginBottom: 40
  },
  nextButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});

export default Question20;
