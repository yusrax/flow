import React from 'react';
import { FlatList, TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import Colors from '../../theme/colors';

const DatePicker = ({ dates, selectedDate, onSelectDate, viewMode }) => {
    return (
        <View style={styles.container}>
            <FlatList
                key={viewMode}
                data={dates}
                horizontal={viewMode !== 'month'}
                scrollEnabled={viewMode === 'month'}
                numColumns={viewMode === 'month' ? 6 : 1}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item}
                contentContainerStyle={[
                    styles.list,
                    viewMode === 'month' && { paddingHorizontal: 0 },
                ]}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.dayButton}
                        onPress={() => onSelectDate(item)}
                    >
                        <Text style={[
                            styles.dayButtonText,
                            item === selectedDate && styles.selectedDayButtonText
                        ]}>
                            {new Date(item).toLocaleDateString('en-US', { weekday: 'short' })}
                        </Text>
                        <Text style={[
                            styles.dateText,
                            item === selectedDate && styles.selectedDateText
                        ]}>
                            {new Date(item).getDate()}
                        </Text>
                        {item === selectedDate && <View style={styles.underline} />}
                    </TouchableOpacity>
                )}
            />

        </View>
    );
};

export default DatePicker;

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
        backgroundColor: Colors.background,
        alignItems: 'center',
    },
    list: {
        paddingHorizontal: 10,
        paddingTop: 10,
        paddingBottom: 0,
    },
    dayButton: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        margin: 6,
        width: 50,
    },
    dayButtonText: {
        fontSize: 12,
        color: Colors.textSecondary,
    },
    selectedDayButtonText: {
        color: Colors.primary,
        fontWeight: '600',
    },
    dateText: {
        fontSize: 15,
        color: Colors.textPrimary,
        marginTop: 2,
    },
    selectedDateText: {
        color: Colors.primary,
        fontWeight: '600',
    },
    underline: {
        marginTop: 4,
        width: 20,
        height: 2,
        backgroundColor: Colors.primary,
        borderRadius: 1,
    },
});
