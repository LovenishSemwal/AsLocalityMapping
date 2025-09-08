//// ------- UI STRUCTURE --------////

// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   StyleSheet,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native"

// const Question17 = () => {
//   const navigation = useNavigation();
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [selectedSegment, setSelectedSegment] = useState("");
//   const [selectedCommunity, setSelectedCommunity] = useState("");
//   const [familyName, setFamilyName] = useState("");
//   const [voterName, setVoterName] = useState("");
//   const [members, setMembers] = useState([{ name: "", mobile: "", leaning: "" }]);

//   const segments = ["Forward", "OBC", "SCs", "STs", "Others"];
//   const subOptions = {
//     "Forward": ["Option A1", "Option A2"],
//     "OBC": ["Option B1", "Option B2"],
//     "SCs": ["Option C1", "Option C2"],
//     "STs": ["Option D1", "Option D2"],
//     "Others": ["Option E1", "Option E2"],
//   };

//   const toggleDropdown = (name) => {
//     setOpenDropdown(openDropdown === name ? null : name);
//   };

//   const handleMemberChange = (index, field, value) => {
//     const newMembers = [...members];
//     newMembers[index][field] = value;
//     setMembers(newMembers);
//   };

//   const addMember = () => {
//     setMembers([...members, { name: "", mobile: "", leaning: "" }]);
//   };

//   const removeMember = (index) => {
//     const newMembers = [...members];
//     newMembers.splice(index, 1);
//     setMembers(newMembers);
//   };

//   const handleNext = () => {
//     navigation.navigate("Question18");
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <View style={styles.formWrapper}>
//         <Text style={styles.heading}>Communities and Important People</Text>

//         {/* Segment Dropdown */}
//         <View style={styles.dropdownContainer}>
//           <TouchableOpacity
//             style={styles.dropdownButton}
//             onPress={() => toggleDropdown("segment")}
//           >
//             <Text style={styles.dropdownText}>
//               {selectedSegment || "Select Segment"}
//             </Text>
//           </TouchableOpacity>

//           {openDropdown === "segment" && (
//             <View style={styles.dropdownOptions}>
//               {segments.map((seg, index) => (
//                 <TouchableOpacity
//                   key={index}
//                   style={styles.option}
//                   onPress={() => {
//                     setSelectedSegment(seg);
//                     setSelectedCommunity(""); // reset Community
//                     setOpenDropdown(null);
//                   }}
//                 >
//                   <Text>{seg}</Text>
//                 </TouchableOpacity>
//               ))}
//             </View>
//           )}
//         </View>

//         {/* Community Dropdown */}
//         {selectedSegment ? (
//           <View style={styles.dropdownContainer}>
//             <TouchableOpacity
//               style={styles.dropdownButton}
//               onPress={() => toggleDropdown("community")}
//             >
//               <Text style={styles.dropdownText}>
//                 {selectedCommunity || "Select Community"}
//               </Text>
//             </TouchableOpacity>

//             {openDropdown === "community" && (
//               <View style={styles.dropdownOptions}>
//                 {subOptions[selectedSegment].map((opt, index) => (
//                   <TouchableOpacity
//                     key={index}
//                     style={styles.option}
//                     onPress={() => {
//                       setSelectedCommunity(opt);
//                       setOpenDropdown(null);
//                     }}
//                   >
//                     <Text>{opt}</Text>
//                   </TouchableOpacity>
//                 ))}
//               </View>
//             )}
//           </View>
//         ) : null}

//         <Text style={styles.label}>Family Name</Text>
//         <TextInput
//           style={[styles.input, styles.textArea]}
//           value={familyName}
//           onChangeText={setFamilyName}
//           placeholder="Enter Family Name"
//           placeholderTextColor="black"
//           multiline
//         />


//         <Text style={styles.label}>Voter Name</Text>
//         <TextInput
//           style={[styles.input, styles.textArea]}
//           value={voterName}
//           onChangeText={setVoterName}
//           placeholder="Enter Voter Name"
//           placeholderTextColor="black"
//           multiline
//         />


//         {members.map((member, index) => (
//           <View key={index} style={styles.memberForm}>
//             <TouchableOpacity
//               onPress={() => removeMember(index)}
//               style={styles.removeBtn}
//             >
//               <Text style={{ color: "red" }}>✕</Text>
//             </TouchableOpacity>
//             <TextInput
//               style={styles.input}
//               placeholder="Important People-Name"
//               placeholderTextColor="black"
//               value={member.name}
//               onChangeText={(text) => handleMemberChange(index, "name", text)}
//             />
//             <TextInput
//               style={styles.input}
//               placeholder="Mobile"
//               placeholderTextColor="black"
//               keyboardType="phone-pad"
//               value={member.mobile}
//               onChangeText={(text) => handleMemberChange(index, "mobile", text)}
//             />
//             <TextInput
//               style={styles.input}
//               placeholder="Political Leaning"
//               placeholderTextColor="black"
//               value={member.leaning}
//               onChangeText={(text) => handleMemberChange(index, "leaning", text)}
//             />


//           </View>
//         ))}


//         <TouchableOpacity onPress={addMember} style={styles.addMoreBtn}>
//           <Text style={{ color: "white" }}>+ Add More</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.nextBtn}
//           onPress={handleNext}
//         >
//           <Text style={styles.nextBtnText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexGrow: 1,
//     alignItems: "center", // center horizontally
//     padding: 16,
//     backgroundColor: "#fff",
//   },
//   formWrapper: {
//     width: "90%", // middle column effect
//     maxWidth: 400, // limit width like a card
//   },
//   heading: { fontSize: 20, fontWeight: "bold", marginBottom: 12, textAlign: "center" },
//   dropdownContainer: { marginBottom: 12 },
//   dropdownButton: {
//     padding: 12,
//     backgroundColor: "#ddd",
//     borderRadius: 8,
//   },
//   dropdownText: { fontSize: 16 },
//   dropdownOptions: {
//     backgroundColor: "#f1f1f1",
//     borderRadius: 8,
//     marginTop: 4,
//   },
//   option: { padding: 10, borderBottomWidth: 1, borderBottomColor: "#ccc" },
//   label: { marginTop: 10, fontSize: 16, color:"black" },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 5,
//     padding: 10,
//     color:"black",
//     marginBottom: 10, // neeche gap dene ke liye
//   },
//   textArea: {
//     minHeight: 80,   // more height for textarea
//     textAlignVertical: "top", // keep text at top
//   },
//   subHeading: { fontSize: 18, fontWeight: "bold", marginTop: 16 },
//   memberForm: {
//     marginBottom: 20,
//     flexDirection: "column", // yeh ensure karega column wise aaye
//   },
//   removeBtn: {
//     marginTop: 5,
//     alignSelf: "flex-start",
//   },
//   addMoreBtn: {
//     marginTop: 10,
//     padding: 12,
//     backgroundColor: "green",
//     borderRadius: 8,
//     alignItems: "center",
//   },
//   nextBtn: {
//     backgroundColor: "#28a745",
//     padding: 12,
//     borderRadius: 6,
//     alignItems: "center",
//     marginTop: 20,
//   },
//   nextBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
// });

// export default Question17;









//// ------- MAIN CODE ------- ////

// import React, { useState, useEffect, useContext } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   StyleSheet,
//   Alert
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { LocationContext } from "../context/LocationContext";

// const Question17 = () => {
//   const navigation = useNavigation();
//   const { locationData } = useContext(LocationContext);

//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [selectedSegment, setSelectedSegment] = useState("");
//   const [selectedCommunity, setSelectedCommunity] = useState("");
//   const [familyName, setFamilyName] = useState("");
//   const [voterName, setVoterName] = useState("");
//   const [members, setMembers] = useState([{ name: "", mobile: "", leaning: "" }]);
//   const [allExistingData, setAllExistingData] = useState([]);
//   const [filteredData, setFilteredData] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [editingRecordId, setEditingRecordId] = useState(null); // Track which record is being edited

//   const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion17";

//   const segments = ["Forward", "OBC", "SCs", "STs", "Others"];
//   const subOptions = {
//     "Forward": ["Brahmin/Bordolio", "Kalita/Hazarika/Kshatrua", "Barua", "Bengali Hindu", "Kayastha", "Other FCH"],

//     "OBC": ["Ahom", "Nepali", "Mattaks", "Koch Rajbonshis", "Morans", "Sooteas", "Tea Garden", "Bariya", "Majhi/Mallah", "Kurmi/ Mahant", "Chutiya", "Other OBC"],

//     "SCs": ["Kebarta", "Namasudra", "Patni", "Jhalo", "Moochi", "Sutradhar", "Bhuimali", "Other SC"],

//     "STs": ["Bodo", "Miri", "Mikir", "Rabha", "Kachchari", "Lalung", "Dimsa", "Other ST"],

//     "Others": ["Muslim", "Christian", "Others"],
//   };

//   useEffect(() => {
//     if (locationData.Researcher_mobile && locationData.LOC_ID) {
//       fetchExistingData();
//     }
//   }, [locationData.Researcher_mobile, locationData.LOC_ID]);

//   useEffect(() => {
//     filterDataBySelection();
//   }, [selectedSegment, selectedCommunity, allExistingData]);

//   const fetchExistingData = async () => {
//     try {
//       setIsLoading(true);
//       const res = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);

//       if (res.data.success && res.data.data.length > 0) {
//         const currentRecords = res.data.data.filter(r => r.loc_id === locationData.LOC_ID);
//         setAllExistingData(currentRecords);
//       }
//     } catch (err) {
//       console.log("Fetch error:", err.response?.data || err.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const filterDataBySelection = () => {
//     let filtered = allExistingData;

//     if (selectedSegment) {
//       filtered = filtered.filter(record => record.segment === selectedSegment);
//     }

//     if (selectedCommunity) {
//       filtered = filtered.filter(record => record.community === selectedCommunity);
//     }

//     setFilteredData(filtered);
//   };

//   const clearFormFields = () => {
//     setFamilyName("");
//     setVoterName("");
//     setMembers([{ name: "", mobile: "", leaning: "" }]);
//     setEditingRecordId(null); // Clear editing state
//   };

//   const toggleDropdown = (name) => {
//     setOpenDropdown(openDropdown === name ? null : name);
//   };

//   const handleSegmentChange = (seg) => {
//     setSelectedSegment(seg);
//     setSelectedCommunity("");
//     clearFormFields();
//     setOpenDropdown(null);
//   };

//   const handleCommunityChange = (community) => {
//     setSelectedCommunity(community);
//     clearFormFields();
//     setOpenDropdown(null);
//   };

//   const handleMemberChange = (index, field, value) => {
//     const newMembers = [...members];
//     newMembers[index][field] = value;
//     setMembers(newMembers);
//   };

//   const addMember = () => setMembers([...members, { name: "", mobile: "", leaning: "" }]);
//   const removeMember = (index) => {
//     const newMembers = members.filter((_, i) => i !== index);
//     setMembers(newMembers.length ? newMembers : [{ name: "", mobile: "", leaning: "" }]);
//   };

//   // NEW: Function to load existing record data into form for editing
//   const loadRecordForEdit = (record) => {
//     setSelectedSegment(record.segment);
//     setSelectedCommunity(record.community);
//     setFamilyName(record.families || "");
//     setVoterName(record.voters || "");
//     setEditingRecordId(record.id); // Set the ID of record being edited

//     // Parse the comma-separated data back into member objects
//     const names = record.imp_people_name?.split(",").map(x => x.trim()) || [];
//     const mobiles = record.mobile?.split(",").map(x => x.trim()) || [];
//     const leanings = record.political_leaning?.split(",").map(x => x.trim()) || [];

//     const memberData = [];
//     const maxLength = Math.max(names.length, mobiles.length, leanings.length);

//     for (let i = 0; i < maxLength; i++) {
//       memberData.push({
//         name: names[i] || "",
//         mobile: mobiles[i] || "",
//         leaning: leanings[i] || ""
//       });
//     }

//     setMembers(memberData.length > 0 ? memberData : [{ name: "", mobile: "", leaning: "" }]);
//   };

//   const saveData = async () => {
//     if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
//       Alert.alert("Error", "Researcher mobile & Location ID required.");
//       return;
//     }

//     if (!selectedSegment || !selectedCommunity) {
//       Alert.alert("Error", "Please select segment and community.");
//       return;
//     }

//     // ✅ Mandatory validation
//     if (!familyName.trim()) {
//       Alert.alert("Error", "Family Name is required.");
//       return;
//     }

//     if (!voterName.trim()) {
//       Alert.alert("Error", "Voter Name is required.");
//       return;
//     }

//     const validMembers = members.filter(
//       (m) => m.name.trim() && m.mobile.trim() && m.leaning.trim()
//     );

//     if (validMembers.length === 0) {
//       Alert.alert("Error", "Please add at least one member with Name, Mobile, and Political Leaning.");
//       return;
//     }

//     //  Mobile validation: all numbers must be 10 digits
//     for (let i = 0; i < validMembers.length; i++) {
//       const mobile = validMembers[i].mobile.trim();
//       if (!/^\d{10}$/.test(mobile)) {
//         Alert.alert("Error", `Mobile number for member ${i + 1} must be exactly 10 digits.`);
//         return;
//       }
//     }

//     setIsLoading(true);
//     try {
//       const names = validMembers.map((m) => m.name.trim());
//       const mobiles = validMembers.map((m) => m.mobile.trim());
//       const leanings = validMembers.map((m) => m.leaning.trim());

//       const payload = {
//         segment: selectedSegment,
//         community: selectedCommunity,
//         families: familyName,
//         voters: voterName,
//         imp_people_name: names.join(","),
//         mobile: mobiles.join(","),
//         political_leaning: leanings.join(","),
//         pc_name: locationData.PC_Name,
//         ac_name: locationData.AC_Name,
//         village_name: locationData.Village_Name,
//         loc_id: locationData.LOC_ID,
//         researcher_mobile: parseInt(locationData.Researcher_mobile),
//       };

//       if (editingRecordId) {
//         payload.id = editingRecordId;
//       }

//       const res = editingRecordId
//         ? await axios.post(`${API_BASE_URL}/update`, payload)
//         : await axios.post(API_BASE_URL, payload);

//       if (res.data.success) {
//         Alert.alert("Success", editingRecordId ? "Data updated" : "Data saved", [
//           {
//             text: "OK",
//             onPress: () => {
//               fetchExistingData();
//               clearFormFields();
//             },
//           },
//         ]);
//       } else {
//         Alert.alert("Error", res.data.message || "Save failed");
//       }
//     } catch (err) {
//       console.error("Save error:", err.response?.data || err.message);
//       Alert.alert("Error", err.response?.data?.message || "Save failed");
//     } finally {
//       setIsLoading(false);
//     }
//   };


//   const renderExistingDataItem = (record, index) => {
//     const names = record.imp_people_name?.split(",").map(x => x.trim()) || [];
//     const mobiles = record.mobile?.split(",").map(x => x.trim()) || [];
//     const leanings = record.political_leaning?.split(",").map(x => x.trim()) || [];

//     return (
//       <View key={index} style={styles.existingDataItem}>
//         <View style={styles.existingDataHeader}>
//           <Text style={styles.existingDataTitle}>
//             {record.segment} - {record.community}
//           </Text>
//           {/* NEW: Edit button */}
//           <TouchableOpacity
//             style={styles.editButton}
//             onPress={() => loadRecordForEdit(record)}
//           >
//             <Text style={styles.editButtonText}>Edit</Text>
//           </TouchableOpacity>
//         </View>

//         {record.families && (
//           <Text style={styles.existingDataText}>Family: {record.families}</Text>
//         )}
//         {record.voters && (
//           <Text style={styles.existingDataText}>Voter: {record.voters}</Text>
//         )}
//         {names.length > 0 && (
//           <View>
//             <Text style={styles.existingDataSubTitle}>Important People:</Text>
//             {names.map((name, i) => (
//               <Text key={i} style={styles.existingDataText}>
//                 • {name} {mobiles[i] ? `- ${mobiles[i]}` : ""} {leanings[i] ? `(${leanings[i]})` : ""}
//               </Text>
//             ))}
//           </View>
//         )}
//       </View>
//     );
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <View style={styles.formWrapper}>
//         <Text style={styles.heading}>Communities and Important People</Text>

//         {/* NEW: Show editing indicator */}
//         {editingRecordId && (
//           <View style={styles.editingIndicator}>
//             <Text style={styles.editingText}>✏️ Editing Record ID: {editingRecordId}</Text>
//             <TouchableOpacity onPress={clearFormFields} style={styles.cancelEditButton}>
//               <Text style={styles.cancelEditText}>Cancel Edit</Text>
//             </TouchableOpacity>
//           </View>
//         )}

//         {/* Segment Dropdown */}
//         <View style={styles.dropdownContainer}>
//           <TouchableOpacity
//             style={styles.dropdownButton}
//             onPress={() => toggleDropdown("segment")}
//           >
//             <Text style={styles.dropdownText}>
//               {selectedSegment || "Select Segment"}
//             </Text>
//           </TouchableOpacity>
//           {openDropdown === "segment" && (
//             <View style={styles.dropdownOptions}>
//               {segments.map((seg, index) => (
//                 <TouchableOpacity
//                   key={index}
//                   style={styles.option}
//                   onPress={() => handleSegmentChange(seg)}
//                 >
//                   <Text>{seg}</Text>
//                 </TouchableOpacity>
//               ))}
//             </View>
//           )}
//         </View>

//         {/* Community Dropdown */}
//         {selectedSegment && (
//           <View style={styles.dropdownContainer}>
//             <TouchableOpacity
//               style={styles.dropdownButton}
//               onPress={() => toggleDropdown("community")}
//             >
//               <Text style={styles.dropdownText}>
//                 {selectedCommunity || "Select Community"}
//               </Text>
//             </TouchableOpacity>
//             {openDropdown === "community" && (
//               <View style={styles.dropdownOptions}>
//                 {subOptions[selectedSegment].map((opt, index) => (
//                   <TouchableOpacity
//                     key={index}
//                     style={styles.option}
//                     onPress={() => handleCommunityChange(opt)}
//                   >
//                     <Text>{opt}</Text>
//                   </TouchableOpacity>
//                 ))}
//               </View>
//             )}
//           </View>
//         )}

//         <Text style={styles.label}>Family Name</Text>
//         <TextInput
//           style={[styles.input, styles.textArea]}
//           value={familyName}
//           onChangeText={setFamilyName}
//           placeholder="Enter Family Name"
//           placeholderTextColor="black"
//           multiline
//         />

//         <Text style={styles.label}>Voter Name</Text>
//         <TextInput
//           style={[styles.input, styles.textArea]}
//           value={voterName}
//           onChangeText={setVoterName}
//           placeholder="Enter Voter Name"
//           placeholderTextColor="black"
//           multiline
//         />

//         {members.map((member, index) => (
//           <View key={index} style={styles.memberForm}>
//             <TouchableOpacity
//               onPress={() => removeMember(index)}
//               style={styles.removeBtn}
//             >
//               <Text style={{ color: "red" }}>✕</Text>
//             </TouchableOpacity>
//             <TextInput
//               style={styles.input}
//               placeholder="Important People-Name"
//               placeholderTextColor="black"
//               value={member.name}
//               onChangeText={(text) => handleMemberChange(index, "name", text)}
//             />
//             <TextInput
//               style={styles.input}
//               placeholder="Mobile"
//               placeholderTextColor="black"
//               keyboardType="phone-pad"
//               value={member.mobile}
//               onChangeText={(text) => handleMemberChange(index, "mobile", text)}
//             />
//             <TextInput
//               style={styles.input}
//               placeholder="Political Leaning"
//               placeholderTextColor="black"
//               value={member.leaning}
//               onChangeText={(text) => handleMemberChange(index, "leaning", text)}
//             />
//           </View>
//         ))}

//         <TouchableOpacity onPress={addMember} style={styles.addMoreBtn}>
//           <Text style={{ color: "white" }}>+ Add More</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.nextBtn}
//           onPress={saveData}
//           disabled={isLoading}
//         >
//           <Text style={styles.nextBtnText}>
//             {isLoading ? "Saving..." : editingRecordId ? "Update Data" : "Save Data"}
//           </Text>
//         </TouchableOpacity>

//         {/* Display existing data */}
//         {filteredData.length > 0 && (
//           <View style={styles.existingDataContainer}>
//             <Text style={styles.existingDataHeading}>
//               Previously Saved Data:
//             </Text>
//             {filteredData.map((record, index) => renderExistingDataItem(record, index))}
//           </View>
//         )}

//         {/* Navigation to next question */}
//         <TouchableOpacity
//           style={[styles.nextBtn, { backgroundColor: "#007bff", marginTop: 10 }]}
//           onPress={() => navigation.navigate("Question18")}
//         >
//           <Text style={styles.nextBtnText}>Next Question</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexGrow: 1,
//     alignItems: "center",
//     padding: 16,
//     backgroundColor: "#fff",
//   },
//   formWrapper: {
//     width: "90%",
//     maxWidth: 400,
//   },
//   heading: {
//     fontSize: 20,
//     fontWeight: "bold",
//     marginBottom: 12,
//     textAlign: "center"
//   },
//   editingIndicator: {
//     backgroundColor: "#fff3cd",
//     padding: 10,
//     borderRadius: 5,
//     marginBottom: 15,
//     borderWidth: 1,
//     borderColor: "#ffeaa7",
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   editingText: {
//     color: "#856404",
//     fontWeight: "bold",
//   },
//   cancelEditButton: {
//     backgroundColor: "#dc3545",
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 3,
//   },
//   cancelEditText: {
//     color: "white",
//     fontSize: 12,
//     fontWeight: "bold",
//   },
//   dropdownContainer: {
//     marginBottom: 12
//   },
//   dropdownButton: {
//     padding: 12,
//     backgroundColor: "#ddd",
//     borderRadius: 8
//   },
//   dropdownText: {
//     fontSize: 16
//   },
//   dropdownOptions: {
//     backgroundColor: "#f1f1f1",
//     borderRadius: 8,
//     marginTop: 4
//   },
//   option: {
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: "#ccc"
//   },
//   label: {
//     marginTop: 10,
//     fontSize: 16,
//     color: "black"
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 5,
//     padding: 10,
//     color: "black",
//     marginBottom: 10
//   },
//   textArea: {
//     minHeight: 80,
//     textAlignVertical: "top"
//   },
//   memberForm: {
//     marginBottom: 20,
//     flexDirection: "column"
//   },
//   removeBtn: {
//     marginTop: 5,
//     alignSelf: "flex-start"
//   },
//   addMoreBtn: {
//     marginTop: 10,
//     padding: 12,
//     backgroundColor: "green",
//     borderRadius: 8,
//     alignItems: "center"
//   },
//   nextBtn: {
//     backgroundColor: "#28a745",
//     padding: 12,
//     borderRadius: 6,
//     alignItems: "center",
//     marginTop: 20,
//     marginBottom: 40
//   },
//   nextBtnText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold"
//   },
//   existingDataContainer: {
//     marginTop: 20,
//     padding: 15,
//     backgroundColor: "#f8f9fa",
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: "#e9ecef",
//   },
//   existingDataHeading: {
//     fontSize: 18,
//     fontWeight: "bold",
//     marginBottom: 10,
//     color: "#495057",
//     textAlign: "center",
//   },
//   existingDataItem: {
//     backgroundColor: "#ffffff",
//     padding: 12,
//     marginBottom: 10,
//     borderRadius: 6,
//     borderWidth: 1,
//     borderColor: "#dee2e6",
//   },
//   existingDataHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 5,
//   },
//   existingDataTitle: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#212529",
//     flex: 1,
//   },
//   editButton: {
//     backgroundColor: "#007bff",
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 4,
//   },
//   editButtonText: {
//     color: "white",
//     fontSize: 12,
//     fontWeight: "bold",
//   },
//   existingDataSubTitle: {
//     fontSize: 14,
//     fontWeight: "600",
//     color: "#495057",
//     marginTop: 5,
//     marginBottom: 3,
//   },
//   existingDataText: {
//     fontSize: 14,
//     color: "#6c757d",
//     marginBottom: 2,
//   },
// });

// export default Question17;






////// ------ CODE WITH OFFLINE LOGIC --------//////

import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import { LocationContext } from "../context/LocationContext";
import { getDB } from "../utils/Sqlite"; 

const Question17 = () => {
  const navigation = useNavigation();
  const { locationData } = useContext(LocationContext);

  const [openDropdown, setOpenDropdown] = useState(null);
  const [selectedSegment, setSelectedSegment] = useState("");
  const [selectedCommunity, setSelectedCommunity] = useState("");
  const [familyName, setFamilyName] = useState("");
  const [voterName, setVoterName] = useState("");
  const [members, setMembers] = useState([{ name: "", mobile: "", leaning: "" }]);
  const [allExistingData, setAllExistingData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editingRecordId, setEditingRecordId] = useState(null); 

  const API_BASE_URL = "https://aslocality.pollfirst.in/api/AsQuestion17";

  const segments = ["Forward", "OBC", "SCs", "STs", "Others"];
  const subOptions = {
    "Forward": ["Brahmin/Bordolio", "Kalita/Hazarika/Kshatrua", "Barua", "Bengali Hindu", "Kayastha", "Other FCH"],
    "OBC": ["Ahom", "Nepali", "Mattaks", "Koch Rajbonshis", "Morans", "Sooteas", "Tea Garden", "Bariya", "Majhi/Mallah", "Kurmi/ Mahant", "Chutiya", "Other OBC"],
    "SCs": ["Kebarta", "Namasudra", "Patni", "Jhalo", "Moochi", "Sutradhar", "Bhuimali", "Other SC"],
    "STs": ["Bodo", "Miri", "Mikir", "Rabha", "Kachchari", "Lalung", "Dimsa", "Other ST"],
    "Others": ["Muslim", "Christian", "Others"],
  };

  // ✅ Create SQLite table
  const createTable = async () => {
    const db = await getDB();
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS tbl_question17 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        loc_id TEXT,
        researcher_mobile TEXT,
        segment TEXT,
        community TEXT,
        families TEXT,
        voters TEXT,
        imp_people_name TEXT,
        mobile TEXT,
        political_leaning TEXT,
        synced INTEGER
      );
    `);
  };

  // ✅ Insert/Update locally
  const upsertLocalRecord = async (payload, synced) => {
    const db = await getDB();
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_question17 
       (id, loc_id, researcher_mobile, segment, community, families, voters, imp_people_name, mobile, political_leaning, synced)
       VALUES (
         (SELECT id FROM tbl_question17 WHERE loc_id=? AND researcher_mobile=? AND segment=? AND community=?),
         ?,?,?,?,?,?,?,?,?,?
       );`,
      [
        payload.loc_id,
        payload.researcher_mobile,
        payload.segment,
        payload.community,
        payload.loc_id,
        payload.researcher_mobile,
        payload.segment,
        payload.community,
        payload.families,
        payload.voters,
        payload.imp_people_name,
        payload.mobile,
        payload.political_leaning,
        synced
      ]
    );
  };

  // ✅ Get cached records
  const getCachedRecords = async (locId, researcherMobile) => {
    const db = await getDB();
    const [result] = await db.executeSql(
      `SELECT * FROM tbl_question17 WHERE loc_id=? AND researcher_mobile=?;`,
      [locId, researcherMobile]
    );
    return result.rows.raw();
  };

  // ✅ Sync unsynced when online
  const syncOfflineRecords = async () => {
    const db = await getDB();
    const [result] = await db.executeSql(`SELECT * FROM tbl_question17 WHERE synced=0;`);
    const unsynced = result.rows.raw();

    for (let record of unsynced) {
      try {
        const payload = { ...record, researcher_mobile: parseInt(record.researcher_mobile) };
        delete payload.synced;
        delete payload.id;
        await axios.post(API_BASE_URL, payload);
        await upsertLocalRecord(record, 1);
      } catch (err) {
        console.log("Sync failed:", err.message);
      }
    }
  };

  // ✅ Fetch existing data
  const fetchExistingData = async () => {
    try {
      setIsLoading(true);
      await createTable();

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        await syncOfflineRecords();

        const res = await axios.get(`${API_BASE_URL}/by-researcher/${locationData.Researcher_mobile}`);
        if (res.data.success && res.data.data.length > 0) {
          const currentRecords = res.data.data.filter(r => r.loc_id === locationData.LOC_ID);
          setAllExistingData(currentRecords);

          for (let record of currentRecords) {
            await upsertLocalRecord(record, 1);
          }
        }
      } else {
        const local = await getCachedRecords(locationData.LOC_ID, locationData.Researcher_mobile);
        setAllExistingData(local);
      }
    } catch (err) {
      console.log("Fetch error:", err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (locationData.Researcher_mobile && locationData.LOC_ID) {
      fetchExistingData();
    }
  }, [locationData.Researcher_mobile, locationData.LOC_ID]);

  useEffect(() => {
    filterDataBySelection();
  }, [selectedSegment, selectedCommunity, allExistingData]);

  const filterDataBySelection = () => {
    let filtered = allExistingData;
    if (selectedSegment) filtered = filtered.filter(r => r.segment === selectedSegment);
    if (selectedCommunity) filtered = filtered.filter(r => r.community === selectedCommunity);
    setFilteredData(filtered);
  };

  const clearFormFields = () => {
    setFamilyName("");
    setVoterName("");
    setMembers([{ name: "", mobile: "", leaning: "" }]);
    setEditingRecordId(null);
  };

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const handleSegmentChange = (seg) => {
    setSelectedSegment(seg);
    setSelectedCommunity("");
    clearFormFields();
    setOpenDropdown(null);
  };

  const handleCommunityChange = (community) => {
    setSelectedCommunity(community);
    clearFormFields();
    setOpenDropdown(null);
  };

  const handleMemberChange = (index, field, value) => {
    const newMembers = [...members];
    newMembers[index][field] = value;
    setMembers(newMembers);
  };

  const addMember = () => setMembers([...members, { name: "", mobile: "", leaning: "" }]);
  const removeMember = (index) => {
    const newMembers = members.filter((_, i) => i !== index);
    setMembers(newMembers.length ? newMembers : [{ name: "", mobile: "", leaning: "" }]);
  };

  const loadRecordForEdit = (record) => {
    setSelectedSegment(record.segment);
    setSelectedCommunity(record.community);
    setFamilyName(record.families || "");
    setVoterName(record.voters || "");
    setEditingRecordId(record.id);

    const names = record.imp_people_name?.split(",").map(x => x.trim()) || [];
    const mobiles = record.mobile?.split(",").map(x => x.trim()) || [];
    const leanings = record.political_leaning?.split(",").map(x => x.trim()) || [];

    const memberData = [];
    const maxLength = Math.max(names.length, mobiles.length, leanings.length);
    for (let i = 0; i < maxLength; i++) {
      memberData.push({
        name: names[i] || "",
        mobile: mobiles[i] || "",
        leaning: leanings[i] || ""
      });
    }
    setMembers(memberData.length > 0 ? memberData : [{ name: "", mobile: "", leaning: "" }]);
  };

  // ✅ Save with offline-first logic
  const saveData = async () => {
    if (!locationData.Researcher_mobile || !locationData.LOC_ID) {
      Alert.alert("Error", "Researcher mobile & Location ID required.");
      return;
    }
    if (!selectedSegment || !selectedCommunity) {
      Alert.alert("Error", "Please select segment and community.");
      return;
    }
    if (!familyName.trim()) {
      Alert.alert("Error", "Family Name is required.");
      return;
    }
    if (!voterName.trim()) {
      Alert.alert("Error", "Voter Name is required.");
      return;
    }

    const validMembers = members.filter(m => m.name.trim() && m.mobile.trim() && m.leaning.trim());
    if (validMembers.length === 0) {
      Alert.alert("Error", "Please add at least one member with Name, Mobile, and Political Leaning.");
      return;
    }
    for (let i = 0; i < validMembers.length; i++) {
      if (!/^\d{10}$/.test(validMembers[i].mobile.trim())) {
        Alert.alert("Error", `Mobile number for member ${i + 1} must be exactly 10 digits.`);
        return;
      }
    }

    setIsLoading(true);
    try {
      const names = validMembers.map(m => m.name.trim());
      const mobiles = validMembers.map(m => m.mobile.trim());
      const leanings = validMembers.map(m => m.leaning.trim());

      const payload = {
        id: editingRecordId || null,
        segment: selectedSegment,
        community: selectedCommunity,
        families: familyName,
        voters: voterName,
        imp_people_name: names.join(","),
        mobile: mobiles.join(","),
        political_leaning: leanings.join(","),
        pc_name: locationData.PC_Name,
        ac_name: locationData.AC_Name,
        village_name: locationData.Village_Name,
        loc_id: locationData.LOC_ID,
        researcher_mobile: parseInt(locationData.Researcher_mobile),
      };

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        const res = editingRecordId
          ? await axios.post(`${API_BASE_URL}/update`, payload)
          : await axios.post(API_BASE_URL, payload);

        if (res.data.success) {
          Alert.alert("Success", editingRecordId ? "Data updated" : "Data saved");
          await upsertLocalRecord(payload, 1);
          fetchExistingData();
          clearFormFields();
        } else {
          Alert.alert("Error", res.data.message || "Save failed");
        }
      } else {
        await upsertLocalRecord(payload, 0);
        Alert.alert("Offline", "Data saved locally and will sync when online.");
        clearFormFields();
      }
    } catch (err) {
      console.error("Save error:", err.message);
      Alert.alert("Error", "Save failed");
    } finally {
      setIsLoading(false);
    }
  };

  // --- UI (UNCHANGED) ---
  const renderExistingDataItem = (record, index) => {
    const names = record.imp_people_name?.split(",").map(x => x.trim()) || [];
    const mobiles = record.mobile?.split(",").map(x => x.trim()) || [];
    const leanings = record.political_leaning?.split(",").map(x => x.trim()) || [];

    return (
      <View key={index} style={styles.existingDataItem}>
        <View style={styles.existingDataHeader}>
          <Text style={styles.existingDataTitle}>
            {record.segment} - {record.community}
          </Text>
          <TouchableOpacity style={styles.editButton} onPress={() => loadRecordForEdit(record)}>
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
        </View>
        {record.families && <Text style={styles.existingDataText}>Family: {record.families}</Text>}
        {record.voters && <Text style={styles.existingDataText}>Voter: {record.voters}</Text>}
        {names.length > 0 && (
          <View>
            <Text style={styles.existingDataSubTitle}>Important People:</Text>
            {names.map((name, i) => (
              <Text key={i} style={styles.existingDataText}>
                • {name} {mobiles[i] ? `- ${mobiles[i]}` : ""} {leanings[i] ? `(${leanings[i]})` : ""}
              </Text>
            ))}
          </View>
        )}
      </View>
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.formWrapper}>
        <Text style={styles.heading}>Communities and Important People</Text>

        {/* NEW: Show editing indicator */}
        {editingRecordId && (
          <View style={styles.editingIndicator}>
            <Text style={styles.editingText}> Editing Record ID: {editingRecordId}</Text>
            <TouchableOpacity onPress={clearFormFields} style={styles.cancelEditButton}>
              <Text style={styles.cancelEditText}>Cancel Edit</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Segment Dropdown */}
        <View style={styles.dropdownContainer}>
          <TouchableOpacity
            style={styles.dropdownButton}
            onPress={() => toggleDropdown("segment")}
          >
            <Text style={styles.dropdownText}>
              {selectedSegment || "Select Segment"}
            </Text>
          </TouchableOpacity>
          {openDropdown === "segment" && (
            <View style={styles.dropdownOptions}>
              {segments.map((seg, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.option}
                  onPress={() => handleSegmentChange(seg)}
                >
                  <Text>{seg}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Community Dropdown */}
        {selectedSegment && (
          <View style={styles.dropdownContainer}>
            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() => toggleDropdown("community")}
            >
              <Text style={styles.dropdownText}>
                {selectedCommunity || "Select Community"}
              </Text>
            </TouchableOpacity>
            {openDropdown === "community" && (
              <View style={styles.dropdownOptions}>
                {subOptions[selectedSegment].map((opt, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.option}
                    onPress={() => handleCommunityChange(opt)}
                  >
                    <Text>{opt}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        )}

        <Text style={styles.label}>Family Name</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={familyName}
          onChangeText={setFamilyName}
          placeholder="Enter Family Name"
          placeholderTextColor="black"
          multiline
        />

        <Text style={styles.label}>Voter Name</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={voterName}
          onChangeText={setVoterName}
          placeholder="Enter Voter Name"
          placeholderTextColor="black"
          multiline
        />

        {members.map((member, index) => (
          <View key={index} style={styles.memberForm}>
            <TouchableOpacity
              onPress={() => removeMember(index)}
              style={styles.removeBtn}
            >
              <Text style={{ color: "red" }}>✕</Text>
            </TouchableOpacity>
            <TextInput
              style={styles.input}
              placeholder="Important People-Name"
              placeholderTextColor="black"
              value={member.name}
              onChangeText={(text) => handleMemberChange(index, "name", text)}
            />
            <TextInput
              style={styles.input}
              placeholder="Mobile"
              placeholderTextColor="black"
              keyboardType="phone-pad"
              value={member.mobile}
              onChangeText={(text) => handleMemberChange(index, "mobile", text)}
            />
            <TextInput
              style={styles.input}
              placeholder="Political Leaning"
              placeholderTextColor="black"
              value={member.leaning}
              onChangeText={(text) => handleMemberChange(index, "leaning", text)}
            />
          </View>
        ))}

        <TouchableOpacity onPress={addMember} style={styles.addMoreBtn}>
          <Text style={{ color: "white" }}>+ Add More</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.nextBtn}
          onPress={saveData}
          disabled={isLoading}
        >
          <Text style={styles.nextBtnText}>
            {isLoading ? "Saving..." : editingRecordId ? "Update Data" : "Save Data"}
          </Text>
        </TouchableOpacity>

        {/* Display existing data */}
        {filteredData.length > 0 && (
          <View style={styles.existingDataContainer}>
            <Text style={styles.existingDataHeading}>
              Previously Saved Data:
            </Text>
            {filteredData.map((record, index) => renderExistingDataItem(record, index))}
          </View>
        )}

        {/* Navigation to next question */}
        <TouchableOpacity
          style={[styles.nextBtn, { backgroundColor: "#007bff", marginTop: 10 }]}
          onPress={() => navigation.navigate("Question18")}
        >
          <Text style={styles.nextBtnText}>Next Question</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
  },
  formWrapper: {
    width: "90%",
    maxWidth: 400,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center"
  },
  editingIndicator: {
    backgroundColor: "#fff3cd",
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ffeaa7",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  editingText: {
    color: "#856404",
    fontWeight: "bold",
  },
  cancelEditButton: {
    backgroundColor: "#dc3545",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 3,
  },
  cancelEditText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  dropdownContainer: {
    marginBottom: 12
  },
  dropdownButton: {
    padding: 12,
    backgroundColor: "#ddd",
    borderRadius: 8
  },
  dropdownText: {
    fontSize: 16
  },
  dropdownOptions: {
    backgroundColor: "#f1f1f1",
    borderRadius: 8,
    marginTop: 4
  },
  option: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc"
  },
  label: {
    marginTop: 10,
    fontSize: 16,
    color: "black"
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    color: "black",
    marginBottom: 10
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: "top"
  },
  memberForm: {
    marginBottom: 20,
    flexDirection: "column"
  },
  removeBtn: {
    marginTop: 5,
    alignSelf: "flex-start"
  },
  addMoreBtn: {
    marginTop: 10,
    padding: 12,
    backgroundColor: "green",
    borderRadius: 8,
    alignItems: "center"
  },
  nextBtn: {
    backgroundColor: "#28a745",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 40
  },
  nextBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold"
  },
  existingDataContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e9ecef",
  },
  existingDataHeading: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#495057",
    textAlign: "center",
  },
  existingDataItem: {
    backgroundColor: "#ffffff",
    padding: 12,
    marginBottom: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#dee2e6",
  },
  existingDataHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  existingDataTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#212529",
    flex: 1,
  },
  editButton: {
    backgroundColor: "#007bff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  editButtonText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  existingDataSubTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#495057",
    marginTop: 5,
    marginBottom: 3,
  },
  existingDataText: {
    fontSize: 14,
    color: "#6c757d",
    marginBottom: 2,
  },
});

export default Question17;
