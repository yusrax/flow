import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import modalStyles from '../styles/modalStyles';

const priorities = [
    { label: 'Low', value: 'low', color: '#007bff' },   // blue
    { label: 'Medium', value: 'medium', color: '#ffc107' }, // yellow
    { label: 'High', value: 'high', color: '#dc3545' }, // red
];

const PrioritySelector = ({ value, onChange }) => {
    return (
        <View style={modalStyles.prioritySelectorContainer}>
            {priorities.map((priority) => {
                const isSelected = value === priority.value;

                return (
                    <TouchableOpacity
                        key={priority.value}
                        onPress={() => onChange(priority.value)}
                        style={[
                            modalStyles.priorityTag,
                            isSelected && { backgroundColor: priority.color },
                        ]}
                    >
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Icon
                                name="flag"
                                size={16}
                                color={isSelected ? '#fff' : priority.color}
                                style={{ marginRight: 6 }}
                            />
                            <Text
                                style={[
                                    modalStyles.priorityTagText,
                                    isSelected && { color: '#fff', fontWeight: 'bold' },
                                ]}
                            >
                                {priority.label}
                            </Text>
                        </View>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

export default PrioritySelector;


