//// ------- UI STRUCTURE --------////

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








//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from "react";
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { LocationContext } from "../context/LocationContext"; // adjust path

// export default function Question13() {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);

//   const [extraParty, setExtraParty] = useState("");
//   const [extraParties, setExtraParties] = useState([]);
//   const [fixedParties, setFixedParties] = useState([
//     { name: "INC", condition: "" },
//     { name: "BJP", condition: "" },
//     { name: "AGP", condition: "" },
//     { name: "BOPF", condition: "" },
//   ]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [hasExistingData, setHasExistingData] = useState(false);

//   const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion13";

//   // Fetch existing record
//   useEffect(() => {
//     if (locationData.Researcher_mobile) {
//       fetchExistingData();
//     }
//   }, [locationData.Researcher_mobile]);

//   const fetchExistingData = async () => {
//     try {
//       setIsLoading(true);
//       const response = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);

//       if (response.data.success && response.data.data.length > 0) {
//         const currentLocationRecords = response.data.data.filter(
//           record => record.loc_id === locationData.LOC_ID
//         );

//         if (currentLocationRecords.length > 0) {
//           setHasExistingData(true);
//           const firstRecord = currentLocationRecords[0];

//           const parties = firstRecord.party ? firstRecord.party.split(",").map(p => p.trim()) : [];
//           const conditions = firstRecord.condition_of_party_organization
//             ? firstRecord.condition_of_party_organization.split(",").map(c => c.trim())
//             : [];

//           const reconstructed = parties.map((p, i) => ({
//             name: p,
//             condition: conditions[i] || "",
//           }));

//           // Split back into fixed vs extra
//           const fixed = [...fixedParties];
//           const extras = [];
//           reconstructed.forEach(rec => {
//             const idx = fixed.findIndex(f => f.name === rec.name);
//             if (idx !== -1) {
//               fixed[idx].condition = rec.condition;
//             } else {
//               extras.push(rec);
//             }
//           });

//           setFixedParties(fixed);
//           setExtraParties(extras);
//         }
//       }
//     } catch (err) {
//       console.log("Error fetching Question13 data:", err.response?.data?.message || err.message);
//       setHasExistingData(false);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const addParty = () => {
//     if (extraParty.trim() !== "") {
//       setExtraParties([{ name: extraParty.trim(), condition: "" }, ...extraParties]);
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
//         {["Good", "Average", "Poor"].map(opt => (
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

//   const createRecord = async (combinedData) => {
//     const payload = {
//       party: combinedData.party,
//       condition_of_party_organization: combinedData.condition,
//       pc_name: locationData.PC_Name,
//       ac_name: locationData.AC_Name,
//       village_name: locationData.Village_Name,
//       loc_id: locationData.LOC_ID,
//       researcher_mobile: parseInt(locationData.Researcher_mobile),
//     };
//     return await axios.post(API_BASE_URL, payload);
//   };

//   const updateRecord = async (combinedData) => {
//     const payload = {
//       party: combinedData.party,
//       condition_of_party_organization: combinedData.condition,
//       pc_name: locationData.PC_Name,
//       ac_name: locationData.AC_Name,
//       village_name: locationData.Village_Name,
//       loc_id: locationData.LOC_ID,
//       researcher_mobile: parseInt(locationData.Researcher_mobile),
//     };
//     return await axios.post(`${API_BASE_URL}/update`, payload);
//   };

//   const handleNext = async () => {
//     if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
//       Alert.alert("Error", "Researcher mobile and Location ID are required.");
//       return;
//     }

//     // Combine all parties
//     const allParties = [...extraParties, ...fixedParties];

//     // ✅ Mandatory validation: all must have a condition
//     if (allParties.some(p => !p.condition)) {
//       Alert.alert("Error", "Please select condition for all parties before proceeding.");
//       return;
//     }

//     const combinedData = {
//       party: allParties.map(p => p.name).join(", "),
//       condition: allParties.map(p => p.condition || "").join(", "),
//     };

//     try {
//       setIsLoading(true);
//       let result;
//       if (hasExistingData) {
//         result = await updateRecord(combinedData);
//       } else {
//         result = await createRecord(combinedData);
//       }

//       if (result.data.success) {
//         Alert.alert(
//           "Success",
//           hasExistingData ? "Data updated successfully!" : "Data saved successfully!",
//           [{ text: "OK", onPress: () => navigation.navigate("Question14") }]
//         );
//       } else {
//         Alert.alert("Error", result.data.message || "Failed to save data.");
//       }
//     } catch (err) {
//       console.error("Error saving Question13 data:", err);
//       Alert.alert("Error", err.response?.data?.message || "Failed to save data. Please try again.");
//     } finally {
//       setIsLoading(false);
//     }
//   };


//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.title}>Condition of political party organization in the area</Text>

//       {extraParties.map((p, i) => (
//         <PartyRow
//           key={`extra-${i}`}
//           name={p.name}
//           condition={p.condition}
//           onChange={(c) => updateExtraCondition(i, c)}
//         />
//       ))}

//       {fixedParties.map((p, i) => (
//         <PartyRow
//           key={`fixed-${i}`}
//           name={p.name}
//           condition={p.condition}
//           onChange={(c) => updateFixedCondition(i, c)}
//         />
//       ))}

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

//       <View style={styles.buttonRow}>
//         <TouchableOpacity
//           style={[styles.nextButton, isLoading && styles.disabledBtn]}
//           onPress={handleNext}
//           disabled={isLoading}
//         >
//           <Text style={styles.buttonText}>{isLoading ? "Saving..." : "Next"}</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 15 },
//   title: { fontSize: 18, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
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
//   input: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: "#ccc",
//     padding: 8,
//     borderRadius: 5,
//     color: "black",
//   },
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
//     marginBottom: 40
//   },
//   disabledBtn: { backgroundColor: "#ccc" },
//   buttonText: { color: "white", fontWeight: "bold", fontSize: 16 },
// });







////// ------ CODE WITH OFFLINE LOGIC --------//////

import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import { LocationContext } from "../context/LocationContext";
import { getDB } from "../utils/Sqlite"; // ✅ reuse DB util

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
  const [existingRecord, setExistingRecord] = useState(null);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion13";

  // --- SQLite Helpers ---
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question13 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        party TEXT,
        condition TEXT,
        synced INTEGER
      );
    `);
  };

  const upsertLocalRecord = async (locId, researcherMobile, party, condition, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question13 (id, loc_id, researcher_mobile, party, condition, synced)
       VALUES (
         (SELECT id FROM tbl_question13 WHERE loc_id=? AND researcher_mobile=?),
         ?,?,?,?,?
       );`,
      [locId, researcherMobile, locId, researcherMobile, party, condition, synced]
    );
  };

  const getCachedRecord = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question13 WHERE loc_id=? AND researcher_mobile=? LIMIT 1;`,
      [locId, researcherMobile]
    );
    return result.rows.length > 0 ? result.rows.item(0) : null;
  };

  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question13 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        await createRecord({
          party: record.party,
          condition_of_party_organization: record.condition,
          pc_name: locationData.PC_Name,
          ac_name: locationData.AC_Name,
          village_name: locationData.Village_Name,
          loc_id: record.loc_id,
          researcher_mobile: record.researcher_mobile,
        });
        await upsertLocalRecord(record.loc_id, record.researcher_mobile, record.party, record.condition, 1);
        console.log("✅ Synced offline record:", record);
      } catch (err) {
        console.log("❌ Failed to sync record:", err.message);
      }
    }
  };

  // --- API Functions ---
  const createRecord = async (payload) => {
    return await axios.post(API_BASE_URL, payload);
  };

  const updateRecord = async (payload) => {
    return await axios.post(`${API_BASE_URL}/update`, payload);
  };

  // --- Fetch Existing ---
  const fetchExistingData = async () => {
    try {
      setIsLoading(true);
      await createTable();

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        await syncOfflineRecords();

        const response = await axios.get(
          `${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`
        );

        if (response.data.success && response.data.data.length > 0) {
          const currentLocationRecords = response.data.data.filter(
            (record) => record.loc_id === locationData.LOC_ID
          );

          if (currentLocationRecords.length > 0) {
            const firstRecord = currentLocationRecords[0];
            setExistingRecord(firstRecord);

            const parties = firstRecord.party ? firstRecord.party.split(",").map((p) => p.trim()) : [];
            const conditions = firstRecord.condition_of_party_organization
              ? firstRecord.condition_of_party_organization.split(",").map((c) => c.trim())
              : [];

            const reconstructed = parties.map((p, i) => ({
              name: p,
              condition: conditions[i] || "",
            }));

            const fixed = [...fixedParties];
            const extras = [];
            reconstructed.forEach((rec) => {
              const idx = fixed.findIndex((f) => f.name === rec.name);
              if (idx !== -1) {
                fixed[idx].condition = rec.condition;
              } else {
                extras.push(rec);
              }
            });

            setFixedParties(fixed);
            setExtraParties(extras);

            await upsertLocalRecord(
              locationData.LOC_ID,
              locationData.Researcher_mobile,
              firstRecord.party,
              firstRecord.condition_of_party_organization || "", // ✅ FIX
              1
            );
          }
        }
      } else {
        const local = await getCachedRecord(locationData.LOC_ID, locationData.Researcher_mobile);
        if (local) {
          setExistingRecord(local);

          const parties = local.party ? local.party.split(",").map((p) => p.trim()) : [];
          const conditions = local.condition ? local.condition.split(",").map((c) => c.trim()) : [];

          const reconstructed = parties.map((p, i) => ({
            name: p,
            condition: conditions[i] || "",
          }));

          const fixed = [...fixedParties];
          const extras = [];
          reconstructed.forEach((rec) => {
            const idx = fixed.findIndex((f) => f.name === rec.name);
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
      console.log("Error fetching Question13 data:", err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // --- Save with Offline Support ---
  const handleNext = async () => {
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert("Error", "Researcher mobile and Location ID are required.");
      return;
    }

    const allParties = [...extraParties, ...fixedParties];
    if (allParties.some((p) => !p.condition)) {
      Alert.alert("Error", "Please select condition for all parties before proceeding.");
      return;
    }

    const combinedData = {
      party: allParties.map((p) => p.name).join(", "),
      condition_of_party_organization: allParties.map((p) => p.condition || "").join(", "), // ✅ FIX
    };

    try {
      setIsLoading(true);
      const net = await NetInfo.fetch();
      if (net.isConnected) {
        if (existingRecord) {
          await updateRecord({
            ...combinedData,
            pc_name: locationData.PC_Name,
            ac_name: locationData.AC_Name,
            village_name: locationData.Village_Name,
            loc_id: locationData.LOC_ID,
            researcher_mobile: parseInt(locationData.Researcher_mobile),
          });
          Alert.alert("Success", "Data updated successfully!");
        } else {
          await createRecord({
            ...combinedData,
            pc_name: locationData.PC_Name,
            ac_name: locationData.AC_Name,
            village_name: locationData.Village_Name,
            loc_id: locationData.LOC_ID,
            researcher_mobile: parseInt(locationData.Researcher_mobile),
          });
          Alert.alert("Success", "Data saved successfully!");
        }
        await upsertLocalRecord(
          locationData.LOC_ID,
          locationData.Researcher_mobile,
          combinedData.party,
          combinedData.condition_of_party_organization, // ✅ FIX
          1
        );
      } else {
        await upsertLocalRecord(
          locationData.LOC_ID,
          locationData.Researcher_mobile,
          combinedData.party,
          combinedData.condition_of_party_organization, // ✅ FIX
          0
        );
        Alert.alert("Offline", "Data saved locally and will sync when online.");
      }
      navigation.navigate("Question14");
    } catch (err) {
      console.error("Error saving Question13 data:", err.message);
      Alert.alert("Error", "Failed to save data. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // --- Run on Mount ---
  useEffect(() => {
    if (locationData?.Researcher_mobile && locationData?.LOC_ID) {
      fetchExistingData();
    }
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  // --- Party Row Component ---
  const PartyRow = ({ name, condition, onChange }) => (
    <View style={styles.row}>
      <Text style={styles.partyName}>{name}</Text>
      <View style={styles.conditionBox}>
        {["Good", "Average", "Poor"].map((opt) => (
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

  return (
    <ScrollView style={styles.container}>
      {isLoading && (
        <View style={{ alignItems: "center", marginBottom: 15 }}>
          <ActivityIndicator size="large" color="#007bff" />
          <Text style={{ marginTop: 8 }}>Loading...</Text>
        </View>
      )}

      {existingRecord && (
        <View style={styles.statusContainer}>
          <Text style={styles.statusText}>✓ Existing data found - You can update it</Text>
        </View>
      )}

      <Text style={styles.title}>Condition of political party organization in the area</Text>

      {extraParties.map((p, i) => (
        <PartyRow
          key={`extra-${i}`}
          name={p.name}
          condition={p.condition}
          onChange={(c) => {
            let updated = [...extraParties];
            updated[i].condition = c;
            setExtraParties(updated);
          }}
        />
      ))}

      {fixedParties.map((p, i) => (
        <PartyRow
          key={`fixed-${i}`}
          name={p.name}
          condition={p.condition}
          onChange={(c) => {
            let updated = [...fixedParties];
            updated[i].condition = c;
            setFixedParties(updated);
          }}
        />
      ))}

      <View style={styles.addPartyContainer}>
        <TextInput
          placeholder="Enter extra party name"
          placeholderTextColor="black"
          value={extraParty}
          onChangeText={setExtraParty}
          style={styles.input}
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => {
            if (extraParty.trim() !== "") {
              setExtraParties([{ name: extraParty.trim(), condition: "" }, ...extraParties]);
              setExtraParty("");
            }
          }}
        >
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
    marginBottom: 40,
  },
  disabledBtn: { backgroundColor: "#ccc" },
  buttonText: { color: "white", fontWeight: "bold", fontSize: 16 },
  statusContainer: {
    backgroundColor: "#d4edda",
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: "#28a745",
  },
  statusText: { color: "#155724", fontSize: 14, fontWeight: "500" },
});
