import React from 'react';
import { TextInput, TouchableOpacity, Text, View } from 'react-native';
import DatePickerModal from './DatePickerModal';
import modalStyles from '../styles/modalStyles';

const TaskFormFields = ({
                            title,
                            onChangeTitle,
                            description,
                            onChangeDescription,
                            dueDate,
                            onChangeDueDate,
                            showDatePicker,
                            setShowDatePicker,
                        }) => {

    const isTomorrow = (date) => {
        const today = new Date();
        const tomorrow = new Date();
        tomorrow.setDate(today.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);

        const target = new Date(date);
        target.setHours(0, 0, 0, 0);

        return target.getTime() === tomorrow.getTime();
    };

    return (
        <>
            <TextInput
                placeholder="Title"
                placeholderTextColor="#A7A7A7"
                value={title}
                onChangeText={onChangeTitle}
                style={modalStyles.input}
            />

            <TextInput
                placeholder="Description"
                placeholderTextColor="#A7A7A7"
                value={description}
                onChangeText={onChangeDescription}
                style={[modalStyles.input, modalStyles.multilineInput]}
                multiline
            />

            <TouchableOpacity
                style={modalStyles.input}
                onPress={() => setShowDatePicker(true)}
            >
                <Text>
                    🗓 {dueDate
                    ? isTomorrow(dueDate)
                        ? 'Tomorrow'
                        : dueDate.toLocaleDateString()
                    : 'Select Date'}{' '}
                    {dueDate &&
                        dueDate.toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                        })}
                </Text>

            </TouchableOpacity>

            {showDatePicker && (
                <DatePickerModal
                    visible={showDatePicker}
                    onClose={() => setShowDatePicker(false)}
                    onDateSelected={(dateTime) => {
                        onChangeDueDate(dateTime);
                        setShowDatePicker(false);
                    }}
                    selectedDate={dueDate}
                />
            )}
        </>
    );
};

export default TaskFormFields;
