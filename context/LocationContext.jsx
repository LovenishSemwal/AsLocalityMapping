import React, { createContext, useState } from 'react';

export const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
    const [locationData, setLocationData] = useState({
        Researcher_mobile: '',
        State_Name: '',   
        PC_Name: '',
        AC_Name: '',
        Village_Name: '',
        LOC_ID: ''
    });


    const updateLocationData = (data) => {
        setLocationData(prev => ({ ...prev, ...data }));
    };

    return (
        <LocationContext.Provider value={{ locationData, updateLocationData }}>
            {children}
        </LocationContext.Provider>
    );
};
