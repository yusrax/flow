import 'react-native-gesture-handler'; // Must be at the top!
import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider as PaperProvider } from 'react-native-paper'; // ✅ Import PaperProvider

import AuthStack from './src/navigation/AuthStack';
import BottomTabs from './src/navigation/BottomTabs';
import { auth } from './firebase';
import './googleSignIn';

const App = () => {
    const [user, setUser] = useState(false);
    const [initializing, setInitializing] = useState(true);

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((user) => {
            setUser(user);
            if (initializing) setInitializing(false);
        });

        return unsubscribe;
    }, []);

    if (initializing) return null;

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <PaperProvider> {/* ✅ Wrap everything inside PaperProvider */}
                <NavigationContainer>
                    {user ? (
                        user.emailVerified ? (
                            <BottomTabs />
                        ) : (
                            <AuthStack />
                        )
                    ) : (
                        <AuthStack />
                    )}
                </NavigationContainer>
            </PaperProvider>
        </GestureHandlerRootView>
    );
};

export default App;


