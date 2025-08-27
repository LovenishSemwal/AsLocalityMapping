// import React, { useState } from "react";
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
// import { useNavigation } from "@react-navigation/native"

// export default function Question13() {
//   const navigation = useNavigation();
//   const [extraParty, setExtraParty] = useState("");
//   const [extraParties, setExtraParties] = useState([]);
//   const [fixedParties, setFixedParties] = useState([
//     { name: "INC", condition: "" },
//     { name: "BJP", condition: "" },
//     { name: "AGP", condition: "" },
//     { name: "BOPF", condition: "" },
//   ]);

//   const addParty = () => {
//     if (extraParty.trim() !== "") {
//       setExtraParties([{ name: extraParty, condition: "" }, ...extraParties]); // new party upar aayegi
//       setExtraParty("");
//     }
//   };

//   const updateFixedCondition = (index, condition) => {
//     let updated = [...fixedParties];
//     updated[index].condition = condition;
//     setFixedParties(updated);
//   };

//   const updateExtraCondition = (index, condition) => {
//     let updated = [...extraParties];
//     updated[index].condition = condition;
//     setExtraParties(updated);
//   };

//   const PartyRow = ({ name, condition, onChange }) => (
//     <View style={styles.row}>
//       <Text style={styles.partyName}>{name}</Text>
//       <View style={styles.conditionBox}>
//         {["Good", "Average", "Poor"].map((opt) => (
//           <TouchableOpacity
//             key={opt}
//             style={[styles.option, condition === opt && styles.selected]}
//             onPress={() => onChange(opt)}
//           >
//             <Text>{opt}</Text>
//           </TouchableOpacity>
//         ))}
//       </View>
//     </View>
//   );

//   const handleNext = () => {
//     navigation.navigate("Question14");
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.title}>Condition of political party organization in the area</Text>

//       {/* Extra Parties (Upar) */}
//       {extraParties.map((p, i) => (
//         <PartyRow
//           key={`extra-${i}`}
//           name={p.name}
//           condition={p.condition}
//           onChange={(c) => updateExtraCondition(i, c)}
//         />
//       ))}

//       {/* Fixed Parties */}
//       {fixedParties.map((p, i) => (
//         <PartyRow
//           key={`fixed-${i}`}
//           name={p.name}
//           condition={p.condition}
//           onChange={(c) => updateFixedCondition(i, c)}
//         />
//       ))}

//       {/* Add Extra Party */}
//       <View style={styles.addPartyContainer}>
//         <TextInput
//           placeholder="Enter extra party name"
//           value={extraParty}
//           onChangeText={setExtraParty}
//           style={styles.input}
//         />
//         <TouchableOpacity style={styles.addButton} onPress={addParty}>
//           <Text style={styles.addButtonText}>Add</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Next Button Only */}
//       <View style={styles.buttonRow}>
//         <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 15 },
//   title: { fontSize: 18, fontWeight: "bold", marginBottom: 15, textAlign:"center"},
//   row: { marginBottom: 10 },
//   partyName: { fontSize: 16, marginBottom: 5 },
//   conditionBox: { flexDirection: "row", justifyContent: "space-between" },
//   option: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     paddingVertical: 5,
//     paddingHorizontal: 10,
//     borderRadius: 5,
//     marginRight: 5,
//   },
//   selected: { backgroundColor: "#d1f7d6", borderColor: "green" },
//   addPartyContainer: { flexDirection: "row", marginVertical: 15 },
//   input: { flex: 1, borderWidth: 1, borderColor: "#ccc", padding: 8, borderRadius: 5, color:"black" },
//   addButton: {
//     marginLeft: 10,
//     backgroundColor: "#007bff",
//     paddingVertical: 10,
//     paddingHorizontal: 15,
//     borderRadius: 5,
//   },
//   addButtonText: { color: "white", fontWeight: "bold" },
//   buttonRow: { flexDirection: "row", justifyContent: "center", marginTop: 20 },
//   nextButton: {
//     backgroundColor: "#28a745",
//     paddingVertical: 12,
//     paddingHorizontal: 40,
//     borderRadius: 5,
//   },
//   buttonText: { color: "white", fontWeight: "bold", fontSize: 16 },
// });


import React, { useState, useEffect, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { LocationContext } from "../context/LocationContext"; // adjust path

export default function Question13() {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [extraParty, setExtraParty] = useState("");
  const [extraParties, setExtraParties] = useState([]);
  const [fixedParties, setFixedParties] = useState([
    { name: "INC", condition: "" },
    { name: "BJP", condition: "" },
    { name: "AGP", condition: "" },
    { name: "BOPF", condition: "" },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasExistingData, setHasExistingData] = useState(false);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion13";

  // Fetch existing record
  useEffect(() => {
    if (locationData.Researcher_mobile) {
      fetchExistingData();
    }
  }, [locationData.Researcher_mobile]);

  const fetchExistingData = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);

      if (response.data.success && response.data.data.length > 0) {
        const currentLocationRecords = response.data.data.filter(
          record => record.loc_id === locationData.LOC_ID
        );

        if (currentLocationRecords.length > 0) {
          setHasExistingData(true);
          const firstRecord = currentLocationRecords[0];

          const parties = firstRecord.party ? firstRecord.party.split(",").map(p => p.trim()) : [];
          const conditions = firstRecord.condition_of_party_organization
            ? firstRecord.condition_of_party_organization.split(",").map(c => c.trim())
            : [];

          const reconstructed = parties.map((p, i) => ({
            name: p,
            condition: conditions[i] || "",
          }));

          // Split back into fixed vs extra
          const fixed = [...fixedParties];
          const extras = [];
          reconstructed.forEach(rec => {
            const idx = fixed.findIndex(f => f.name === rec.name);
            if (idx !== -1) {
              fixed[idx].condition = rec.condition;
            } else {
              extras.push(rec);
            }
          });

          setFixedParties(fixed);
          setExtraParties(extras);
        }
      }
    } catch (err) {
      console.log("Error fetching Question13 data:", err.response?.data?.message || err.message);
      setHasExistingData(false);
    } finally {
      setIsLoading(false);
    }
  };

  const addParty = () => {
    if (extraParty.trim() !== "") {
      setExtraParties([{ name: extraParty.trim(), condition: "" }, ...extraParties]);
      setExtraParty("");
    }
  };

  const updateFixedCondition = (index, condition) => {
    let updated = [...fixedParties];
    updated[index].condition = condition;
    setFixedParties(updated);
  };

  const updateExtraCondition = (index, condition) => {
    let updated = [...extraParties];
    updated[index].condition = condition;
    setExtraParties(updated);
  };

  const PartyRow = ({ name, condition, onChange }) => (
    <View style={styles.row}>
      <Text style={styles.partyName}>{name}</Text>
      <View style={styles.conditionBox}>
        {["Good", "Average", "Poor"].map(opt => (
          <TouchableOpacity
            key={opt}
            style={[styles.option, condition === opt && styles.selected]}
            onPress={() => onChange(opt)}
          >
            <Text>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const createRecord = async (combinedData) => {
    const payload = {
      party: combinedData.party,
      condition_of_party_organization: combinedData.condition,
      pc_name: locationData.PC_Name,
      ac_name: locationData.AC_Name,
      village_name: locationData.Village_Name,
      loc_id: locationData.LOC_ID,
      researcher_mobile: parseInt(locationData.Researcher_mobile),
    };
    return await axios.post(API_BASE_URL, payload);
  };

  const updateRecord = async (combinedData) => {
    const payload = {
      party: combinedData.party,
      condition_of_party_organization: combinedData.condition,
      pc_name: locationData.PC_Name,
      ac_name: locationData.AC_Name,
      village_name: locationData.Village_Name,
      loc_id: locationData.LOC_ID,
      researcher_mobile: parseInt(locationData.Researcher_mobile),
    };
    return await axios.post(`${API_BASE_URL}/update`, payload);
  };

  const handleNext = async () => {
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert("Error", "Researcher mobile and Location ID are required.");
      return;
    }

    // Combine all parties
    const allParties = [...extraParties, ...fixedParties];

    // ✅ Mandatory validation: all must have a condition
    if (allParties.some(p => !p.condition)) {
      Alert.alert("Error", "Please select condition for all parties before proceeding.");
      return;
    }

    const combinedData = {
      party: allParties.map(p => p.name).join(", "),
      condition: allParties.map(p => p.condition || "").join(", "),
    };

    try {
      setIsLoading(true);
      let result;
      if (hasExistingData) {
        result = await updateRecord(combinedData);
      } else {
        result = await createRecord(combinedData);
      }

      if (result.data.success) {
        Alert.alert(
          "Success",
          hasExistingData ? "Data updated successfully!" : "Data saved successfully!",
          [{ text: "OK", onPress: () => navigation.navigate("Question14") }]
        );
      } else {
        Alert.alert("Error", result.data.message || "Failed to save data.");
      }
    } catch (err) {
      console.error("Error saving Question13 data:", err);
      Alert.alert("Error", err.response?.data?.message || "Failed to save data. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Condition of political party organization in the area</Text>

      {extraParties.map((p, i) => (
        <PartyRow
          key={`extra-${i}`}
          name={p.name}
          condition={p.condition}
          onChange={(c) => updateExtraCondition(i, c)}
        />
      ))}

      {fixedParties.map((p, i) => (
        <PartyRow
          key={`fixed-${i}`}
          name={p.name}
          condition={p.condition}
          onChange={(c) => updateFixedCondition(i, c)}
        />
      ))}

      <View style={styles.addPartyContainer}>
        <TextInput
          placeholder="Enter extra party name"
          value={extraParty}
          onChangeText={setExtraParty}
          style={styles.input}
        />
        <TouchableOpacity style={styles.addButton} onPress={addParty}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.nextButton, isLoading && styles.disabledBtn]}
          onPress={handleNext}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>{isLoading ? "Saving..." : "Next"}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  row: { marginBottom: 10 },
  partyName: { fontSize: 16, marginBottom: 5 },
  conditionBox: { flexDirection: "row", justifyContent: "space-between" },
  option: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
    marginRight: 5,
  },
  selected: { backgroundColor: "#d1f7d6", borderColor: "green" },
  addPartyContainer: { flexDirection: "row", marginVertical: 15 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    borderRadius: 5,
    color: "black",
  },
  addButton: {
    marginLeft: 10,
    backgroundColor: "#007bff",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  addButtonText: { color: "white", fontWeight: "bold" },
  buttonRow: { flexDirection: "row", justifyContent: "center", marginTop: 20 },
  nextButton: {
    backgroundColor: "#28a745",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 5,
    marginBottom: 40
  },
  disabledBtn: { backgroundColor: "#ccc" },
  buttonText: { color: "white", fontWeight: "bold", fontSize: 16 },
});
