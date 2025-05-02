import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import TimeOnlyPicker from './TimeOnlyPicker';
import DropDownPicker from 'react-native-dropdown-picker';

const ReminderSelector = ({
                              reminderStyle = 'none',
                              setReminderStyle,
                              reminderTime,
                              setReminderTime,
                              openReminderTimePicker,
                              openTimeOnlyPicker,
                              reminderInterval,
                              setReminderInterval,
                          }) => {
    const [openReminderDropdown, setOpenReminderDropdown] = useState(false);
    const [openIntervalDropdown, setOpenIntervalDropdown] = useState(false);

    const [reminderItems, setReminderItems] = useState([
        { label: '🔕 No Reminder', value: 'none' },
        { label: '🕒 One-Time Reminder', value: 'oneTime' },
        { label: '🔁 Daily Reminder', value: 'daily' },
        { label: '🔔 Multiple Reminders Per Day', value: 'multiDaily' },
    ]);

    const [intervalItems, setIntervalItems] = useState([
        { label: '2 hours', value: 2 },
        { label: '3 hours', value: 3 },
        { label: '4 hours', value: 4 },
        { label: '6 hours', value: 6 },
    ]);

    const showDateTime = reminderStyle === 'oneTime';
    const showTimeOnly = reminderStyle === 'daily';
    const showInterval = reminderStyle === 'multiDaily';

    const formatTime = (time) =>
        time?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Reminder</Text>
            <DropDownPicker
                open={openReminderDropdown}
                value={reminderStyle}
                items={reminderItems}
                setOpen={setOpenReminderDropdown}
                setValue={setReminderStyle}
                setItems={setReminderItems}
                scrollEnabled={false}
                placeholder="🔕 No Reminder"
                style={styles.dropdown}
                dropDownContainerStyle={styles.dropdownContainer}
                zIndex={1000}
                zIndexInverse={2000}
                dropDownDirection="TOP"
            />

            {showDateTime && (
                <TouchableOpacity onPress={openReminderTimePicker} style={styles.button}>
                    <Text style={styles.buttonText}>
                        {reminderTime
                            ? `🗓 ${reminderTime.toDateString()} at ${formatTime(reminderTime)}`
                            : '📅 Select Date & Time'}
                    </Text>
                </TouchableOpacity>
            )}

            <View style={styles.timeIntervalContainer}>
                {showTimeOnly && (
                    <TimeOnlyPicker
                        value={reminderTime}
                        onChange={setReminderTime}
                    />
                )}
            </View>

            <View style={styles.timeIntervalContainer}>
                {showInterval && (
                    <View style={styles.intervalContainer}>
                        <Text style={styles.label}>Repeat Every  </Text>
                        <DropDownPicker
                            open={openIntervalDropdown}
                            value={reminderInterval}
                            items={intervalItems}
                            setOpen={setOpenIntervalDropdown}
                            setValue={setReminderInterval}
                            setItems={setIntervalItems}
                            style={styles.intervalDropdown}
                            textStyle={styles.intervalDropdownText}
                            dropDownContainerStyle={styles.intervalDropdownContainer}
                            zIndex={900}
                            zIndexInverse={2100}
                            dropDownDirection="TOP"
                        />
                    </View>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 16,
        zIndex: 1000,
    },
    label: {
        fontWeight: '500',
        marginBottom: 6,
        fontSize: 15,
    },
    dropdown: {
        marginBottom: 10,
    },
    dropdownContainer: {
        zIndex: 990,
    },
    timeIntervalContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    intervalContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 12,
        zIndex: 900,
        width: 120,
    },
    intervalDropdown: {
        width: 120,
        height: 36,
        minHeight: 36,
        borderRadius: 6,
        paddingHorizontal: 10,
    },
    intervalDropdownText: {
        fontSize: 14,
    },
    intervalDropdownContainer: {
        width: 120,
        zIndex: 890,
        borderRadius: 6,
    },
    button: {
        padding: 10,
        backgroundColor: '#eee',
        borderRadius: 6,
        alignItems: 'center',
        marginTop: 8,
    },
    buttonText: {
        fontWeight: '500',
    },
});

export default ReminderSelector;


