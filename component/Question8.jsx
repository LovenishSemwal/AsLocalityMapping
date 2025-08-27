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

// const Question8 = () => {
//   const navigation = useNavigation();
//   const [blas, setBlas] = useState([
//     { boothno: '', name: '', community: '', gender: '', age: '', mobile: '', logindone: '' }
//   ]);

//   const handleAddBla = () => {
//     setBlas([
//       ...blas,
//       { boothno: '', name: '', community: '', gender: '', age: '', mobile: '', logindone: '' }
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
//     navigation.navigate("Question9");
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.heading}>Identified Congress BLAs</Text>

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

//           {/* Booth No */}
//           <TextInput
//             style={styles.input}
//             placeholder="Booth No"
//             placeholderTextColor="black"
//             value={bla.boothno}
//             onChangeText={(text) => handleInputChange(index, 'boothno', text)}
//           />

//           {/* Name of BLA */}
//           <TextInput
//             style={styles.input}
//             placeholder="Name of BLA"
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

//           {/* Login Done */}
//           <View style={styles.row}>
//             <Text style={styles.label}>Login Done:</Text>
//             {['Yes', 'No'].map((status) => (
//               <TouchableOpacity
//                 key={status}
//                 style={[
//                   styles.option,
//                   bla.logindone === status && styles.selectedOption
//                 ]}
//                 onPress={() => handleInputChange(index, 'logindone', status)}
//               >
//                 <Text
//                   style={[
//                     styles.optionText,
//                     bla.logindone === status && styles.selectedText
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

// export default Question8;


import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { LocationContext } from "../context/LocationContext";

const Question8 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [forms, setForms] = useState([
    { boothno: '', name: '', community: '', gender: '', age: '', mobile: '', logindone: '' }
  ]);
  const [hasExistingData, setHasExistingData] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion8";

  // Fetch existing data on load
  useEffect(() => {
    if (locationData.Researcher_mobile && locationData.LOC_ID) {
      fetchExistingData();
    }
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  const fetchExistingData = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);
      if (res.data.success && res.data.data.length) {
        const currentRecords = res.data.data.filter(r => r.loc_id === locationData.LOC_ID);
        if (currentRecords.length) {
          setHasExistingData(true);
          const allForms = [];
          currentRecords.forEach(record => {
            const booths = record.booth_no?.split(",").map(x => x.trim()) || [""];
            const names = record.name_of_BLA?.split(",").map(x => x.trim()) || [""];
            const communities = record.community?.split(",").map(x => x.trim()) || [""];
            const genders = record.gender?.split(",").map(x => x.trim()) || [""];
            const ages = record.age?.split(",").map(x => x.trim()) || [""];
            const mobiles = record.mobile?.toString().split(",").map(x => x.trim()) || [""]; // ensure string
            const logins = record.login_done?.split(",").map(x => x.trim()) || [""];

            const max = Math.max(booths.length, names.length, communities.length, genders.length, ages.length, mobiles.length, logins.length);
            for (let i = 0; i < max; i++) {
              allForms.push({
                boothno: booths[i] || "",
                name: names[i] || "",
                community: communities[i] || "",
                gender: genders[i] || "",
                age: ages[i] || "",
                mobile: mobiles[i] || "",
                logindone: logins[i] || "",
              });
            }
          });
          console.log("Forms loaded from DB:", allForms); // 🔹 Check here
          setForms(allForms);
        }
      }
    } catch (err) {
      console.log("Fetch error:", err.response?.data || err.message);
    } finally {
      setIsLoading(false);
    }
  };


  const addForm = () => setForms([...forms, { boothno: '', name: '', community: '', gender: '', age: '', mobile: '', logindone: '' }]);
  const removeForm = (i) => setForms(forms.filter((_, idx) => idx !== i).length ? forms.filter((_, idx) => idx !== i) : [{ boothno: '', name: '', community: '', gender: '', age: '', mobile: '', logindone: '' }]);
  const updateFormField = (i, field, val) => {
    const copy = [...forms];
    copy[i][field] = val;
    setForms(copy);
  };

  const saveData = async () => {
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert("Error", "Researcher mobile & Location ID required.");
      return;
    }

    // Check mandatory fields for each form
    for (let i = 0; i < forms.length; i++) {
      const f = forms[i];
      if (!f.boothno || !f.name || !f.community || !f.gender || !f.age || !f.mobile || !f.logindone) {
        Alert.alert("Error", `Please fill all fields in form ${i + 1}`);
        return;
      }
      if (isNaN(f.age) || f.age <= 0) {
        Alert.alert("Error", `Please enter valid age in form ${i + 1}`);
        return;
      }
      if (!/^\d{10}$/.test(f.mobile)) {
        Alert.alert("Error", `Please enter valid 10-digit mobile number in form ${i + 1}`);
        return;
      }
    }

    setIsLoading(true);
    try {
      const payload = {
        booth_no: forms.map(f => f.boothno).join(","),
        name_of_BLA: forms.map(f => f.name).join(","),
        community: forms.map(f => f.community).join(","),
        gender: forms.map(f => f.gender).join(","),
        age: forms.map(f => f.age).join(","),
        mobile: forms.map(f => f.mobile).join(","),
        // mobile: forms.map(f => f.mobile)[0] || "",
        login_done: forms.map(f => f.logindone).join(","),
        pc_name: locationData.PC_Name,
        ac_name: locationData.AC_Name,
        village_name: locationData.Village_Name,
        loc_id: locationData.LOC_ID,
        researcher_mobile: parseInt(locationData.Researcher_mobile)
      };

      const res = hasExistingData
        ? await axios.post(`${API_BASE_URL}/update`, payload)
        : await axios.post(API_BASE_URL, payload);

      if (res.data.success) {
        Alert.alert("Success", hasExistingData ? "Data updated" : "Data saved", [
          { text: "OK", onPress: () => navigation.navigate("Question9") }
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
      <Text style={styles.heading}>Identified Congress BLAs</Text>

      {forms.map((bla, index) => (
        <View key={index} style={styles.blaCard}>
          {forms.length > 1 && (
            <TouchableOpacity style={styles.removeBtn} onPress={() => removeForm(index)}>
              <Text style={styles.crossText}>×</Text>
            </TouchableOpacity>
          )}

          <TextInput
            style={styles.input}
            placeholder="Booth No"
            placeholderTextColor="black"
            value={bla.boothno}
            onChangeText={t => updateFormField(index, "boothno", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Name of BLA"
            placeholderTextColor="black"
            value={bla.name}
            onChangeText={t => updateFormField(index, "name", t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Community"
            placeholderTextColor="black"
            value={bla.community}
            onChangeText={t => updateFormField(index, "community", t)}
          />

          <View style={styles.row}>
            <Text style={styles.label}>Gender:</Text>
            {['M', 'F', 'T'].map(g => (
              <TouchableOpacity
                key={g}
                style={[styles.option, bla.gender === g && styles.selectedOption]}
                onPress={() => updateFormField(index, "gender", g)}
              >
                <Text style={[styles.optionText, bla.gender === g && styles.selectedText]}>{g}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={styles.input}
            placeholder="Age"
            placeholderTextColor="black"
            keyboardType="numeric"
            value={bla.age}
            onChangeText={t => updateFormField(index, "age", t)}
          />

          <TextInput
            style={styles.input}
            placeholder="Mobile"
            placeholderTextColor="black"
            keyboardType="phone-pad"
            value={bla.mobile}
            onChangeText={t => updateFormField(index, "mobile", t)}
          />

          <View style={styles.row}>
            <Text style={styles.label}>Login Done:</Text>
            {['Yes', 'No'].map(status => (
              <TouchableOpacity
                key={status}
                style={[styles.option, bla.logindone === status && styles.selectedOption]}
                onPress={() => updateFormField(index, "logindone", status)}
              >
                <Text style={[styles.optionText, bla.logindone === status && styles.selectedText]}>{status}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.addMoreBtn} onPress={addForm}>
        <Text style={styles.addMoreText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.nextButton, isLoading && { opacity: 0.7 }]}
        onPress={saveData}
        disabled={isLoading}
      >
        <Text style={styles.nextButtonText}>{isLoading ? "Saving..." : "Next"}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: '#fff' },
  heading: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: "center" },
  blaCard: { backgroundColor: '#f8f9fa', padding: 15, marginBottom: 15, borderRadius: 8, position: 'relative' },
  removeBtn: { position: 'absolute', top: 5, right: 5, zIndex: 1 },
  crossText: { fontSize: 22, color: 'red', fontWeight: 'bold' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 8, fontSize: 14, marginBottom: 10, backgroundColor: '#fff' },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  label: { marginRight: 10, fontWeight: 'bold', fontSize: 14 },
  option: { borderWidth: 1, borderColor: '#ccc', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, marginHorizontal: 4 },
  selectedOption: { backgroundColor: '#007bff', borderColor: '#007bff' },
  optionText: { color: '#333' },
  selectedText: { color: '#fff', fontWeight: 'bold' },
  addMoreBtn: { backgroundColor: '#28a745', padding: 12, borderRadius: 6, alignItems: 'center', marginBottom: 10 },
  addMoreText: { color: '#fff', fontWeight: 'bold' },
  nextButton: { backgroundColor: "#007AFF", paddingVertical: 14, paddingHorizontal: 40, borderRadius: 10, marginTop: 10, alignItems: 'center', marginBottom: 40 },
  nextButtonText: { color: "#fff", fontSize: 16, fontWeight: "600", textAlign: "center" },
});

export default Question8;
