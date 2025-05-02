import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../screens/home';
import Stats from '../screens/Stats';
import CalendarScreen from '../screens/CalendarScreen';
import ProfileStack from './ProfileStack';
import CoursesStack from './CoursesStack';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Colors from '../theme/colors';

const Tab = createBottomTabNavigator();

const BottomTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: Colors.primary,            // 🟦 calm dusty blue
                tabBarInactiveTintColor: Colors.textSecondary,    // 🩶 medium grey text
                tabBarStyle: {
                    backgroundColor: Colors.background,           // 🧼 soft off-white background
                    borderTopWidth: 1,
                    borderTopColor: Colors.border,                // 🩶 light border line
                    height: 90,                                   // 📏 more touch-friendly for ADHD users
                    paddingBottom: 10,                            // 📦 breathing space around icons
                    paddingTop: 8,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                },
                tabBarIcon: ({ color, size }) => {
                    let iconName;

                    switch (route.name) {
                        case 'Home':
                            iconName = 'home';
                            break;
                        case 'Profile':
                            iconName = 'user';
                            break;
                        case 'Stats':
                            iconName = 'line-chart';
                            break;
                        case 'Calendar':
                            iconName = 'calendar';
                            break;
                        case 'Courses':
                            iconName = 'book';
                            break;
                        default:
                            iconName = 'circle';
                    }

                    return <FontAwesome name={iconName} size={size} color={color} />;
                },
            })}
        >
            <Tab.Screen name="Home" component={Home} />
            <Tab.Screen name="Courses" component={CoursesStack} />
            <Tab.Screen name="Calendar" component={CalendarScreen} />
            <Tab.Screen name="Stats" component={Stats} />
            <Tab.Screen name="Profile" component={ProfileStack} />
        </Tab.Navigator>
    );
};

export default BottomTabs;
