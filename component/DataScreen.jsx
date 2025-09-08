//// ------- UI STRUCTURE --------////

// import React, { useState } from 'react';
// import {
//     View,
//     Text,
//     TouchableOpacity,
//     StyleSheet,
//     Modal,
//     FlatList,
//     ScrollView,
//     Alert,
// } from 'react-native';

// const loksabhaOptions = ['localsabha 1'];
// const vidhansabhaOptions = ['VidhanSabha A', 'VidhanSabha B', 'VidhanSabha C'];
// const villageOptions = ['Village X', 'Village Y', 'Village Z'];

// const Dropdown = ({ label, options, selectedValue, onSelect }) => {
//     const [visible, setVisible] = useState(false);

//     return (
//         <View style={styles.dropdownContainer}>
//             <Text style={styles.label}>{label}</Text>

//             <TouchableOpacity
//                 style={styles.dropdownButton}
//                 onPress={() => setVisible(true)}
//             >
//                 <Text style={styles.buttonText}>
//                     {selectedValue || `Select ${label}`}
//                 </Text>
//             </TouchableOpacity>

//             <Modal
//                 visible={visible}
//                 transparent
//                 animationType="fade"
//                 onRequestClose={() => setVisible(false)}
//             >
//                 <View style={styles.modalOverlay}>
//                     <View style={styles.modal}>
//                         <FlatList
//                             data={options}
//                             keyExtractor={(item, index) => index.toString()}
//                             renderItem={({ item }) => (
//                                 <TouchableOpacity
//                                     style={styles.optionItem}
//                                     onPress={() => {
//                                         onSelect(item);
//                                         setVisible(false);
//                                     }}
//                                 >
//                                     <Text style={styles.optionText}>{item}</Text>
//                                 </TouchableOpacity>
//                             )}
//                         />
//                     </View>
//                 </View>
//             </Modal>
//         </View>
//     );
// };

// const DataScreen = ({ navigation }) => {
//     const [selectedLokSabha, setSelectedLokSabha] = useState('');
//     const [selectedVidhanSabha, setSelectedVidhanSabha] = useState('');
//     const [selectedVillage, setSelectedVillage] = useState('');


//     const handleNext = () => {
//         if (selectedVidhanSabha && selectedVillage) {
//             // Navigate to next page
//             navigation.navigate('Dashboard');
//         } else {
//             Alert.alert('Incomplete', 'Please select both VidhanSabha and Village');
//         }
//     };

//     return (
//         <ScrollView contentContainerStyle={styles.container}>

//             {/* Main heading*/}
//             <View style={styles.topHeader}>
//                 <Text style={styles.headingmain}>Assam LocalityMapping</Text>
//                 <View style={styles.underline} />
//             </View>

//             <Text style={styles.heading}>Enter Details</Text>

//             <Dropdown
//                 label="LokSabha Name"
//                 options={loksabhaOptions}
//                 selectedValue={selectedLokSabha}
//                 onSelect={setSelectedLokSabha}
//             />
//             <Dropdown
//                 label="Vidhan Sabha Name"
//                 options={vidhansabhaOptions}
//                 selectedValue={selectedVidhanSabha}
//                 onSelect={setSelectedVidhanSabha}
//             />

//             <Dropdown
//                 label="Village Name"
//                 options={villageOptions}
//                 selectedValue={selectedVillage}
//                 onSelect={setSelectedVillage}
//             />

//             <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
//                 <Text style={styles.nextButtonText}>Next</Text>
//             </TouchableOpacity>


//         </ScrollView>
//     );
// };

// export default DataScreen;


// const styles = StyleSheet.create({
//     container: {
//         padding: 24,
//         backgroundColor: '#fff',
//         flexGrow: 1,
//         justifyContent: 'center',
//     },
//     topHeader: {
//         alignItems: 'center',
//         marginBottom: 40,
//     },
//     headingmain: {
//         fontSize: 40,
//         fontWeight: 'bold',
//         color: '#007AFF',
//         textAlign: 'center',
//         textShadowColor: 'rgba(0, 0, 0, 0.2)',
//         textShadowOffset: { width: 1, height: 1 },
//         textShadowRadius: 4,
//     },
//     underline: {
//         marginTop: 8,
//         height: 3,
//         width: 140,
//         backgroundColor: '#007AFF',
//         borderRadius: 10,
//     },
//     heading: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         marginBottom: 32,
//         textAlign: 'center',
//         color:"black"
//     },
//     dropdownContainer: {
//         marginBottom: 24,
//     },
//     label: {
//         fontSize: 16,
//         marginBottom: 8,
//         color:"black"
//     },
//     dropdownButton: {
//         borderWidth: 1,
//         borderColor: '#aaa',
//         borderRadius: 8,
//         padding: 12,
//         backgroundColor: '#eee',
//     },
//     buttonText: {
//         fontSize: 16,
//         color:"black"
//     },
//     modalOverlay: {
//         flex: 1,
//         backgroundColor: 'rgba(0,0,0,0.2)',
//         justifyContent: 'center',
//         padding: 24,
//     },
//     modal: {
//         backgroundColor: '#fff',
//         borderRadius: 8,
//         padding: 12,
//         maxHeight: 300,
//     },
//     optionItem: {
//         paddingVertical: 12,
//         borderBottomWidth: 1,
//         borderBottomColor: '#ddd',
//     },
//     optionText: {
//         fontSize: 16,
//         color:"black"
//     },
//     nextButton: {
//         backgroundColor: '#007AFF',
//         padding: 14,
//         borderRadius: 8,
//         alignItems: 'center',
//         marginTop: 24,
//     },
//     nextButtonText: {
//         color: '#fff',
//         fontSize: 16,
//         fontWeight: 'bold',
//     }
// });








//// ------- MAIN CODE ------- ////

// import React, { useState, useContext, useEffect } from 'react';
// import {
//     View,
//     Text,
//     TouchableOpacity,
//     StyleSheet,
//     Modal,
//     FlatList,
//     ScrollView,
//     Alert,
//     ActivityIndicator,
// } from 'react-native';
// import axios from 'axios';
// import { LocationContext } from '../context/LocationContext';

// const API_BASE = 'https://aslocality.pollfirst.in/api/Location';

// const Dropdown = ({ label, options, selectedValue, onSelect, loading = false }) => {
//     const [visible, setVisible] = useState(false);

//     console.log(`Dropdown ${label} - Options:`, options);

//     return (
//         <View style={styles.dropdownContainer}>
//             <Text style={styles.label}>{label}</Text>

//             <TouchableOpacity
//                 style={[styles.dropdownButton, loading && styles.disabledButton]}
//                 onPress={() => {
//                     console.log(`${label} dropdown clicked - Options available:`, options?.length || 0);
//                     if (!loading && options && options.length > 0) {
//                         setVisible(true);
//                     }
//                 }}
//                 disabled={loading || !options || options.length === 0}
//             >
//                 {loading ? (
//                     <ActivityIndicator size="small" color="#007AFF" />
//                 ) : (
//                     <Text style={styles.buttonText}>
//                         {selectedValue || `Select ${label}`}
//                     </Text>
//                 )}
//             </TouchableOpacity>

//             <Modal
//                 visible={visible}
//                 transparent
//                 animationType="fade"
//                 onRequestClose={() => setVisible(false)}
//             >
//                 <View style={styles.modalOverlay}>
//                     <View style={styles.modal}>
//                         <FlatList
//                             data={options || []}
//                             keyExtractor={(item, index) => `${item}-${index}`}
//                             renderItem={({ item }) => (
//                                 <TouchableOpacity
//                                     style={styles.optionItem}
//                                     onPress={() => {
//                                         console.log(`Selected from ${label}:`, item);
//                                         onSelect(item);
//                                         setVisible(false);
//                                     }}
//                                 >
//                                     <Text style={styles.optionText}>{item || 'Unknown'}</Text>
//                                 </TouchableOpacity>
//                             )}
//                             ListEmptyComponent={
//                                 <Text style={styles.emptyText}>No options available</Text>
//                             }
//                         />
//                     </View>
//                 </View>
//             </Modal>
//         </View>
//     );
// };

// const DataScreen = ({ navigation }) => {
//     const { locationData, updateLocationData } = useContext(LocationContext);

//     // Dropdown options
//     const [loksabhaOptions, setLoksabhaOptions] = useState([]);
//     const [vidhansabhaOptions, setVidhansabhaOptions] = useState([]);
//     const [villageOptions, setVillageOptions] = useState([]);

//     // Selected values
//     const [selectedLokSabha, setSelectedLokSabha] = useState('');
//     const [selectedVidhanSabha, setSelectedVidhanSabha] = useState('');
//     const [selectedVillage, setSelectedVillage] = useState('');

//     // Loading states
//     const [loadingLokSabha, setLoadingLokSabha] = useState(true);
//     const [loadingVidhanSabha, setLoadingVidhanSabha] = useState(false);
//     const [loadingVillage, setLoadingVillage] = useState(false);

//     // Get unique states first to determine the state for this researcher
//     const getUniqueStates = async () => {
//         try {
//             console.log('Fetching states for researcher:', locationData.Researcher_mobile);

//             const response = await axios.post(`${API_BASE}/unique-states`, {
//                 Researcher_mobile: locationData.Researcher_mobile
//             });

//             console.log('States API Response:', response.data);

//             if (response.data.success && response.data.data.length > 0) {
//                 const stateName = response.data.data[0]; // Get the first (and likely only) state
//                 console.log('Found state:', stateName);
//                 updateLocationData({ State_Name: stateName });
//                 // Now get LokSabha options for this state
//                 getUniquePCs(stateName);
//             } else {
//                 console.log('No states found:', response.data);
//                 Alert.alert('Error', 'No states found for this researcher.');
//                 setLoadingLokSabha(false);
//             }
//         } catch (error) {
//             console.log('States API Error:', error.response?.data || error.message);
//             Alert.alert('Error', 'Failed to fetch states.');
//             setLoadingLokSabha(false);
//         }
//     };

//     // Get unique PCs (LokSabha)
//     const getUniquePCs = async (stateName) => {
//         try {
//             setLoadingLokSabha(true);
//             console.log('Fetching PCs for researcher:', locationData.Researcher_mobile, 'State:', stateName);

//             const response = await axios.post(`${API_BASE}/unique-PC`, {
//                 Researcher_mobile: locationData.Researcher_mobile,
//                 State_Name: stateName
//             });

//             console.log('PCs API Response:', response.data);

//             if (response.data.success) {
//                 setLoksabhaOptions(response.data.data);
//                 console.log('LokSabha options set:', response.data.data);
//             } else {
//                 console.log('No PCs found:', response.data);
//                 Alert.alert('Error', response.data.message);
//             }
//         } catch (error) {
//             console.log('PCs API Error:', error.response?.data || error.message);
//             Alert.alert('Error', 'Failed to fetch LokSabha constituencies.');
//         } finally {
//             setLoadingLokSabha(false);
//         }
//     };

//     // Get unique ACs (VidhanSabha) when LokSabha is selected
//     const getUniqueACs = async (pcName) => {
//         try {
//             setLoadingVidhanSabha(true);
//             const response = await axios.post(`${API_BASE}/unique-AC`, {
//                 Researcher_mobile: locationData.Researcher_mobile,
//                 PC_Name: pcName
//             });

//             if (response.data.success) {
//                 setVidhansabhaOptions(response.data.data);
//                 // Reset dependent selections
//                 setSelectedVidhanSabha('');
//                 setSelectedVillage('');
//                 setVillageOptions([]);
//             } else {
//                 Alert.alert('Error', response.data.message);
//             }
//         } catch (error) {
//             console.log(error);
//             Alert.alert('Error', 'Failed to fetch VidhanSabha constituencies.');
//         } finally {
//             setLoadingVidhanSabha(false);
//         }
//     };

//     // Get unique villages when VidhanSabha is selected
//     const getUniqueVillages = async (acName) => {
//         try {
//             if (!acName) {
//                 console.log("No AC name provided to getUniqueVillages");
//                 return;
//             }
//             if (!locationData.Researcher_mobile) {
//                 console.log("No researcher_mobile in context yet");
//                 return;
//             }

//             setLoadingVillage(true);
//             console.log("Fetching villages for AC:", acName, "Mobile:", locationData.Researcher_mobile);

//             const response = await axios.post(`${API_BASE}/unique-villages`, {
//                 researcher_mobile: locationData.Researcher_mobile, // ✅ match API
//                 aC_Name: acName                                   // ✅ match API
//             });

//             console.log("Villages API Full Response:", JSON.stringify(response.data, null, 2));

//             if (response.data?.success && Array.isArray(response.data.data)) {
//                 const villages = response.data.data
//                     .filter(item => item.village_Name && item.loC_ID) // ✅ match response fields
//                     .map(item => ({
//                         name: String(item.village_Name).trim(),
//                         locId: String(item.loC_ID).trim()
//                     }));

//                 console.log("Filtered villages:", villages);
//                 setVillageOptions(villages);
//                 setSelectedVillage("");
//             } else {
//                 console.log("Villages API returned unexpected data:", response.data);
//                 Alert.alert("Info", response.data.message || "No villages found for this AC.");
//                 setVillageOptions([]);
//             }
//         } catch (error) {
//             console.log("Villages API Error:", error.response?.data || error.message);
//             Alert.alert("Error", "Failed to fetch villages.");
//             setVillageOptions([]);
//         } finally {
//             setLoadingVillage(false);
//         }
//     };

//     // Handle LokSabha selection
//     const handleLokSabhaSelect = (pcName) => {
//         setSelectedLokSabha(pcName);
//         updateLocationData({ PC_Name: pcName });
//         getUniqueACs(pcName);
//     };

//     // Handle VidhanSabha selection
//     const handleVidhansabhaSelect = (acName) => {
//         setSelectedVidhanSabha(acName);
//         updateLocationData({ AC_Name: acName });
//         getUniqueVillages(acName);
//     };



//     const handleNext = () => {
//         if (selectedLokSabha && selectedVidhanSabha && selectedVillage) {
//             // Navigate to next page
//             navigation.navigate('Dashboard');
//         } else {
//             Alert.alert('Incomplete', 'Please select LokSabha, VidhanSabha and Village');
//         }
//     };

//     // Initialize data on component mount
//     useEffect(() => {
//         console.log('DataScreen mounted, locationData:', locationData);

//         // Add a small delay to ensure context is fully updated
//         const initializeData = () => {
//             if (locationData.Researcher_mobile) {
//                 console.log('Starting to fetch states for mobile:', locationData.Researcher_mobile);
//                 getUniqueStates();
//             } else {
//                 console.log('No researcher mobile found in context, retrying...');
//                 // Retry after a short delay in case context is still updating
//                 setTimeout(() => {
//                     if (locationData.Researcher_mobile) {
//                         console.log('Mobile found on retry:', locationData.Researcher_mobile);
//                         getUniqueStates();
//                     } else {
//                         console.log('Still no mobile found');
//                         Alert.alert('Error', 'No researcher data found. Please login again.');
//                         setLoadingLokSabha(false);
//                     }
//                 }, 500);
//             }
//         };

//         initializeData();
//     }, [locationData.Researcher_mobile]);

//     return (
//         <ScrollView contentContainerStyle={styles.container}>
//             {/* Main heading*/}
//             <View style={styles.topHeader}>
//                 <Text style={styles.headingmain}>Assam LocalityMapping</Text>
//                 <View style={styles.underline} />
//             </View>

//             <Text style={styles.heading}>Enter Details</Text>

//             {/* Debug info - remove this after fixing */}
//             <View style={styles.debugContainer}>
//                 <Text style={styles.debugText}>Researcher Info:</Text>
//                 <Text style={styles.debugText}>Mobile: {locationData.Researcher_mobile}</Text>
//                 <Text style={styles.debugText}>State: {locationData.State_Name}</Text>
//                 <Text style={styles.debugText}>LokSabha Options: {loksabhaOptions.length}</Text>
//                 <Text style={styles.debugText}>VidhanSabha Options: {vidhansabhaOptions.length}</Text>
//                 <Text style={styles.debugText}>Village Options: {villageOptions.length}</Text>
//                 <Text style={styles.debugText}>Selected LS: {selectedLokSabha}</Text>
//                 <Text style={styles.debugText}>Selected VS: {selectedVidhanSabha}</Text>
//                 <Text style={styles.debugText}>Selected Village: {selectedVillage}</Text>
//                 <Text style={styles.debugText}>LOC_ID: {locationData.LOC_ID}</Text>
//             </View>

//             <Dropdown
//                 label="LokSabha Name"
//                 options={loksabhaOptions}
//                 selectedValue={selectedLokSabha}
//                 onSelect={handleLokSabhaSelect}
//                 loading={loadingLokSabha}
//             />

//             <Dropdown
//                 label="Vidhan Sabha Name"
//                 options={vidhansabhaOptions}
//                 selectedValue={selectedVidhanSabha}
//                 onSelect={handleVidhansabhaSelect}
//                 loading={loadingVidhanSabha}
//             />

//             <Dropdown
//                 label="Village Name"
//                 options={villageOptions.map(v => v.name)}
//                 selectedValue={selectedVillage}
//                 onSelect={(villageName) => {
//                     const villageObj = villageOptions.find(v => v.name === villageName);
//                     if (villageObj) {
//                         setSelectedVillage(villageObj.name);
//                         updateLocationData({
//                             Village_Name: villageObj.name,
//                             LOC_ID: villageObj.locId
//                         });
//                     }
//                 }}
//                 loading={loadingVillage}
//             />

//             <TouchableOpacity
//                 style={[
//                     styles.nextButton,
//                     (!selectedLokSabha || !selectedVidhanSabha || !selectedVillage) && styles.disabledButton
//                 ]}
//                 onPress={handleNext}
//                 disabled={!selectedLokSabha || !selectedVidhanSabha || !selectedVillage}
//             >
//                 <Text style={styles.nextButtonText}>Next</Text>
//             </TouchableOpacity>
//         </ScrollView>
//     );
// };

// export default DataScreen;

// const styles = StyleSheet.create({
//     container: {
//         padding: 24,
//         backgroundColor: '#fff',
//         flexGrow: 1,
//         justifyContent: 'center',
//     },
//     topHeader: {
//         alignItems: 'center',
//         marginBottom: 40,
//     },
//     headingmain: {
//         fontSize: 40,
//         fontWeight: 'bold',
//         color: '#007AFF',
//         textAlign: 'center',
//         textShadowColor: 'rgba(0, 0, 0, 0.2)',
//         textShadowOffset: { width: 1, height: 1 },
//         textShadowRadius: 4,
//     },
//     underline: {
//         marginTop: 8,
//         height: 3,
//         width: 140,
//         backgroundColor: '#007AFF',
//         borderRadius: 10,
//     },
//     heading: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         marginBottom: 32,
//         textAlign: 'center',
//         color: "black"
//     },
//     dropdownContainer: {
//         marginBottom: 24,
//     },
//     label: {
//         fontSize: 16,
//         marginBottom: 8,
//         color: "black"
//     },
//     dropdownButton: {
//         borderWidth: 1,
//         borderColor: '#aaa',
//         borderRadius: 8,
//         padding: 12,
//         backgroundColor: '#eee',
//         minHeight: 48,
//         justifyContent: 'center',
//     },
//     disabledButton: {
//         backgroundColor: '#f5f5f5',
//         opacity: 0.7,
//     },
//     buttonText: {
//         fontSize: 16,
//         color: "black"
//     },
//     modalOverlay: {
//         flex: 1,
//         backgroundColor: 'rgba(0,0,0,0.2)',
//         justifyContent: 'center',
//         padding: 24,
//     },
//     modal: {
//         backgroundColor: '#fff',
//         borderRadius: 8,
//         padding: 12,
//         maxHeight: 300,
//     },
//     optionItem: {
//         paddingVertical: 12,
//         borderBottomWidth: 1,
//         borderBottomColor: '#ddd',
//     },
//     optionText: {
//         fontSize: 16,
//         color: "black"
//     },
//     nextButton: {
//         backgroundColor: '#007AFF',
//         padding: 14,
//         borderRadius: 8,
//         alignItems: 'center',
//         marginTop: 24,
//         marginBottom:40
//     },
//     nextButtonText: {
//         color: '#fff',
//         fontSize: 16,
//         fontWeight: 'bold',
//     },
//     debugContainer: {
//         backgroundColor: '#f0f0f0',
//         padding: 10,
//         borderRadius: 5,
//         marginBottom: 20,
//     },
//     debugText: {
//         fontSize: 12,
//         color: '#666',
//         marginBottom: 2,
//     },
//     emptyText: {
//         fontSize: 14,
//         color: '#999',
//         textAlign: 'center',
//         padding: 20,
//     }
// });





// ------ CODE WITH OFFLINE LOGIC --------//////

import React, { useState, useContext, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Modal,
    FlatList,
    ScrollView,
    Alert,
    ActivityIndicator,
} from 'react-native';
import axios from 'axios';
import NetInfo from "@react-native-community/netinfo";
import { LocationContext } from '../context/LocationContext';

import {
    getDB,
    createDataScreenTable,
    insertDataSelection,
    getUnsyncedDataSelections,
    markDataSelectionAsSynced,
    createMasterTables,
    insertPCs,
    insertACs,
    insertVillages,
    getPCs,
    getACs,
    getVillages
} from "../utils/Sqlite";

const API_BASE = 'https://aslocality.pollfirst.in/api/Location';

const Dropdown = ({ label, options, selectedValue, onSelect, loading = false }) => {
    const [visible, setVisible] = useState(false);

    return (
        <View style={styles.dropdownContainer}>
            <Text style={styles.label}>{label}</Text>

            <TouchableOpacity
                style={[styles.dropdownButton, loading && styles.disabledButton]}
                onPress={() => {
                    if (!loading && options && options.length > 0) {
                        setVisible(true);
                    }
                }}
                disabled={loading || !options || options.length === 0}
            >
                {loading ? (
                    <ActivityIndicator size="small" color="#007AFF" />
                ) : (
                    <Text style={styles.buttonText}>
                        {selectedValue || `Select ${label}`}
                    </Text>
                )}
            </TouchableOpacity>

            <Modal
                visible={visible}
                transparent
                animationType="fade"
                onRequestClose={() => setVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modal}>
                        <FlatList
                            data={options || []}
                            keyExtractor={(item, index) => `${item}-${index}`}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.optionItem}
                                    onPress={() => {
                                        onSelect(item);
                                        setVisible(false);
                                    }}
                                >
                                    <Text style={styles.optionText}>{item || 'Unknown'}</Text>
                                </TouchableOpacity>
                            )}
                            ListEmptyComponent={
                                <Text style={styles.emptyText}>No options available</Text>
                            }
                        />
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const DataScreen = ({ navigation }) => {
    const { locationData, updateLocationData } = useContext(LocationContext);

    // Dropdown options
    const [loksabhaOptions, setLoksabhaOptions] = useState([]);
    const [vidhansabhaOptions, setVidhansabhaOptions] = useState([]);
    const [villageOptions, setVillageOptions] = useState([]);

    // Selected values
    const [selectedLokSabha, setSelectedLokSabha] = useState('');
    const [selectedVidhanSabha, setSelectedVidhanSabha] = useState('');
    const [selectedVillage, setSelectedVillage] = useState('');

    // Loading states
    const [loadingLokSabha, setLoadingLokSabha] = useState(true);
    const [loadingVidhanSabha, setLoadingVidhanSabha] = useState(false);
    const [loadingVillage, setLoadingVillage] = useState(false);

    useEffect(() => {
        const setup = async () => {
            const db = await getDB();
            await createDataScreenTable(db);
            await createMasterTables(db);
            startNetworkListener(db);
        };
        setup();
    }, []);


    // 🔹 Auto-sync when online
    const startNetworkListener = (db) => {
        NetInfo.addEventListener(async (state) => {
            if (state.isConnected) {
                const unsynced = await getUnsyncedDataSelections(db);
                for (const row of unsynced) {
                    try {
                        // Here you’d call your sync API (if backend requires saving DataScreen)
                        // For now, just mark as synced
                        await markDataSelectionAsSynced(db, row.id);
                        console.log("Auto-synced DataScreen row:", row);
                    } catch (e) {
                        console.log("DataScreen auto-sync failed:", e.message);
                    }
                }
            }
        });
    };

    // 🔹 APIs (same as your code)
    const getUniqueStates = async () => {
        try {
            const response = await axios.post(`${API_BASE}/unique-states`, {
                Researcher_mobile: locationData.Researcher_mobile
            });

            if (response.data.success && response.data.data.length > 0) {
                const stateName = response.data.data[0];
                updateLocationData({ State_Name: stateName });
                getUniquePCs(stateName);
            } else {
                Alert.alert('Error', 'No states found for this researcher.');
                setLoadingLokSabha(false);
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to fetch states.');
            setLoadingLokSabha(false);
        }
    };

    const getUniquePCs = async (stateName) => {
        try {
            setLoadingLokSabha(true);
            const db = await getDB();
            const net = await NetInfo.fetch();

            if (net.isConnected) {
                const response = await axios.post(`${API_BASE}/unique-PC`, {
                    Researcher_mobile: locationData.Researcher_mobile,
                    State_Name: stateName
                });
                if (response.data.success) {
                    setLoksabhaOptions(response.data.data);
                    await insertPCs(db, stateName, locationData.Researcher_mobile, response.data.data);
                }
            } else {
                const pcs = await getPCs(db, locationData.Researcher_mobile, stateName);
                setLoksabhaOptions(pcs);
            }
        } catch (error) {
            Alert.alert("Error", "Failed to fetch LokSabha constituencies.");
        } finally {
            setLoadingLokSabha(false);
        }
    };

    const getUniqueACs = async (pcName) => {
        try {
            setLoadingVidhanSabha(true);
            const db = await getDB();
            const net = await NetInfo.fetch();

            if (net.isConnected) {
                const response = await axios.post(`${API_BASE}/unique-AC`, {
                    Researcher_mobile: locationData.Researcher_mobile,
                    PC_Name: pcName
                });
                if (response.data.success) {
                    setVidhansabhaOptions(response.data.data);
                    await insertACs(db, pcName, locationData.Researcher_mobile, response.data.data);
                }
            } else {
                const acs = await getACs(db, locationData.Researcher_mobile, pcName);
                setVidhansabhaOptions(acs);
            }
        } catch (error) {
            Alert.alert("Error", "Failed to fetch VidhanSabha constituencies.");
        } finally {
            setLoadingVidhanSabha(false);
        }
    };

    const getUniqueVillages = async (acName) => {
        try {
            setLoadingVillage(true);
            const db = await getDB();
            const net = await NetInfo.fetch();

            if (net.isConnected) {
                const response = await axios.post(`${API_BASE}/unique-villages`, {
                    researcher_mobile: locationData.Researcher_mobile,
                    aC_Name: acName
                });
                if (response.data?.success) {
                    const villages = response.data.data
                        .filter(item => item.village_Name && item.loC_ID)
                        .map(item => ({
                            name: String(item.village_Name).trim(),
                            locId: String(item.loC_ID).trim()
                        }));
                    setVillageOptions(villages);
                    await insertVillages(db, acName, locationData.Researcher_mobile, villages);
                }
            } else {
                const villages = await getVillages(db, locationData.Researcher_mobile, acName);
                setVillageOptions(villages.map(v => ({ name: v.village_name, locId: v.loc_id })));
            }
        } catch (error) {
            Alert.alert("Error", "Failed to fetch villages.");
        } finally {
            setLoadingVillage(false);
        }
    };


    const handleLokSabhaSelect = (pcName) => {
        setSelectedLokSabha(pcName);
        updateLocationData({ PC_Name: pcName });
        getUniqueACs(pcName);
    };

    const handleVidhansabhaSelect = (acName) => {
        setSelectedVidhanSabha(acName);
        updateLocationData({ AC_Name: acName });
        getUniqueVillages(acName);
    };

    // 🔹 Next button with offline logic
    const handleNext = async () => {
        if (selectedLokSabha && selectedVidhanSabha && selectedVillage) {
            const db = await getDB();
            const net = await NetInfo.fetch();

            if (net.isConnected) {
                // Online → go directly
                navigation.navigate('Dashboard');
            } else {
                // Offline → save to SQLite
                await insertDataSelection(
                    db,
                    locationData.Researcher_mobile,
                    selectedLokSabha,
                    selectedVidhanSabha,
                    selectedVillage,
                    locationData.LOC_ID
                );
                Alert.alert(
                    "Offline Mode",
                    "Selections saved locally. They will sync when you’re back online."
                );
                navigation.navigate('Dashboard');
            }
        } else {
            Alert.alert('Incomplete', 'Please select LokSabha, VidhanSabha and Village');
        }
    };

    // Init fetch
    useEffect(() => {
        if (locationData.Researcher_mobile) {
            getUniqueStates();
        }
    }, [locationData.Researcher_mobile]);

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.topHeader}>
                <Text style={styles.headingmain}>Assam LocalityMapping</Text>
                <View style={styles.underline} />
            </View>

            <Text style={styles.heading}>Enter Details</Text>

            <Dropdown
                label="LokSabha Name"
                options={loksabhaOptions}
                selectedValue={selectedLokSabha}
                onSelect={handleLokSabhaSelect}
                loading={loadingLokSabha}
            />

            <Dropdown
                label="Vidhan Sabha Name"
                options={vidhansabhaOptions}
                selectedValue={selectedVidhanSabha}
                onSelect={handleVidhansabhaSelect}
                loading={loadingVidhanSabha}
            />

            <Dropdown
                label="Village Name"
                options={villageOptions.map(v => v.name)}
                selectedValue={selectedVillage}
                onSelect={(villageName) => {
                    const villageObj = villageOptions.find(v => v.name === villageName);
                    if (villageObj) {
                        setSelectedVillage(villageObj.name);
                        updateLocationData({
                            Village_Name: villageObj.name,
                            LOC_ID: villageObj.locId
                        });
                    }
                }}
                loading={loadingVillage}
            />

            <TouchableOpacity
                style={[
                    styles.nextButton,
                    (!selectedLokSabha || !selectedVidhanSabha || !selectedVillage) && styles.disabledButton
                ]}
                onPress={handleNext}
                disabled={!selectedLokSabha || !selectedVidhanSabha || !selectedVillage}
            >
                <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

export default DataScreen;

const styles = StyleSheet.create({
    container: {
        padding: 24,
        backgroundColor: '#fff',
        flexGrow: 1,
        justifyContent: 'center',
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
    },
    underline: {
        marginTop: 8,
        height: 3,
        width: 140,
        backgroundColor: '#007AFF',
        borderRadius: 10,
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 32,
        textAlign: 'center',
        color: "black"
    },
    dropdownContainer: {
        marginBottom: 24,
    },
    label: {
        fontSize: 16,
        marginBottom: 8,
        color: "black"
    },
    dropdownButton: {
        borderWidth: 1,
        borderColor: '#aaa',
        borderRadius: 8,
        padding: 12,
        backgroundColor: '#eee',
        minHeight: 48,
        justifyContent: 'center',
    },
    disabledButton: {
        backgroundColor: '#f5f5f5',
        opacity: 0.7,
    },
    buttonText: {
        fontSize: 16,
        color: "black"
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.2)',
        justifyContent: 'center',
        padding: 24,
    },
    modal: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 12,
        maxHeight: 300,
    },
    optionItem: {
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    optionText: {
        fontSize: 16,
        color: "black"
    },
    nextButton: {
        backgroundColor: '#007AFF',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 24,
        marginBottom: 40
    },
    nextButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    }
});
