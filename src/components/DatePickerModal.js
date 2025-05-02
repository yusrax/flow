import React, { useState } from 'react';
import { Modal, View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';
import DateTimePicker from '@react-native-community/datetimepicker';

const DatePickerModal = ({
                             visible,
                             onClose,
                             onDateSelected,
                             selectedDate,
                         }) => {
    const [tempDate, setTempDate] = useState(selectedDate || new Date());

    const formattedDate = tempDate
        ? tempDate.toDateString() +
        ' - ' +
        tempDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        : 'No date selected';

    const handleDateSelect = (day) => {
        const newDate = new Date(day.dateString);
        // Keep the previously selected time
        newDate.setHours(tempDate.getHours());
        newDate.setMinutes(tempDate.getMinutes());
        setTempDate(newDate);
    };

    const handleTimeSelect = (event, time) => {
        if (event.type === 'set' && time) {
            const newDateTime = new Date(tempDate);
            newDateTime.setHours(time.getHours());
            newDateTime.setMinutes(time.getMinutes());
            setTempDate(newDateTime);
        }
    };

    const handleConfirm = () => {
        onDateSelected(tempDate);
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>

                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.title}>Select Due Date & Time</Text>
                        <Text style={styles.dateDisplay}>{formattedDate}</Text>
                    </View>

                    {/* Calendar for Date Selection */}
                    <Calendar
                        onDayPress={handleDateSelect}
                        markedDates={{
                            [tempDate.toISOString().split('T')[0]]: {
                                selected: true,
                                selectedColor: '#4F8EF7',
                            },
                        }}
                        minDate={new Date().toISOString().split('T')[0]}
                        renderHeader={(date) => {
                            // Customize how the month header looks
                            const month = date.toString('MMMM yyyy'); // You can use moment or dayjs if you like
                            return (
                                <Text style={{ fontSize: 16 }}>{month}</Text>
                            );
                        }}
                        theme={{
                            backgroundColor: '#DDD',
                            calendarBackground: '#ffffff',
                            selectedDayBackgroundColor: '#4F8EF7',
                            selectedDayTextColor: '#ffffff',
                            todayTextColor: '#ffffff',
                            arrowColor: 'black',
                            textDisabledColor: '#DDD',
                        }}
                    />

                    <View style={styles.timeDisplayContainer}>
                        <Text style={styles.timeDisplay}> Select Time:</Text>
                        {/* Time Picker (Shows only after date is selected) */}
                            <DateTimePicker
                                mode="time"
                                value={tempDate}
                                onChange={handleTimeSelect}
                                display="compact" // You can change to 'clock'
                            />
                    </View>

                    {/* Confirm & Close Buttons */}
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
                            <Text style={styles.confirmButtonText}>Confirm</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                            <Text style={styles.closeButtonText}>Cancel</Text>
                        </TouchableOpacity>
                    </View>

                </View>
            </View>
        </Modal>
    );
};

export default DatePickerModal;

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 20,
        width: '100%',
    },
    header: {
        alignItems: 'center',
        marginBottom: 10,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    timeDisplayContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    timeDisplay: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    dateDisplay: {
        fontSize: 14,
        marginTop: 5,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
    },
    confirmButton: {
        backgroundColor: '#4F8EF7',
        paddingVertical: 12,
        borderRadius: 10,
        flex: 1,
        marginRight: 10,
        alignItems: 'center',
    },
    confirmButtonText: {
        color: '#ffffff',
        fontWeight: 'bold',
    },
    closeButton: {
        paddingVertical: 12,
        borderRadius: 10,
        flex: 1,
        alignItems: 'center',
    },
    closeButtonText: {
        fontWeight: 'bold',
    },
});
