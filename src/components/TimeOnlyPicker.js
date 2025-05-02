import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

const TimeOnlyPicker = ({ value, onChange }) => {
    const [selectedTime, setSelectedTime] = useState(value || new Date());

    useEffect(() => {
        if (value) setSelectedTime(value);
    }, [value]);

    const handleTimeChange = (event, newTime) => {
        if (event.type === 'set' && newTime) {
            const now = new Date();
            const selected = new Date(newTime);

            // Prevent selecting a time in the past for today
            if (
                selected.getHours() > now.getHours() ||
                (selected.getHours() === now.getHours() && selected.getMinutes() >= now.getMinutes())
            ) {
                setSelectedTime(selected);
                onChange && onChange(selected);
            } else {
                const adjusted = new Date(now.getTime() + 5 * 60 * 1000);
                setSelectedTime(adjusted);
                onChange && onChange(adjusted);
            }
        }
    };

    return (
        <View style={styles.wrapper}>
            <Text style={styles.label}>⏰</Text>
            <DateTimePicker
                mode="time"
                value={selectedTime}
                onChange={handleTimeChange}
                display="compact"
                style={styles.picker}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '50%',
    },
    label: {
        fontWeight: '500',
        marginBottom: 6,
        fontSize: 18,
    },
    picker: {
        width: '100%',
    },
});

export default TimeOnlyPicker;


