import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Colors from '../theme/colors'; // ✅ Import your colors

const PillTabs = ({ tabs, selected, onSelect }) => {
    return (
        <View style={styles.container}>
            {tabs.map((tab) => (
                <TouchableOpacity
                    key={tab}
                    onPress={() => onSelect(tab)}
                    style={[
                        styles.pill,
                        selected === tab && styles.selectedPill,
                    ]}
                >
                    <Text
                        style={[
                            styles.pillText,
                            selected === tab && styles.selectedPillText,
                        ]}
                    >
                        {tab}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: Colors.cardBackground,
        borderRadius: 30,
        padding: 6,
        alignSelf: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    pill: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 25,
        backgroundColor: 'transparent',
        marginHorizontal: 4,
    },
    selectedPill: {
        backgroundColor: Colors.primary,
    },
    pillText: {
        fontWeight: '600',
        fontSize: 15,
        color: Colors.textSecondary,
    },
    selectedPillText: {
        color: '#FFFFFF',
    },
});

export default PillTabs;
