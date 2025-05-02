import React from 'react';
import { View, TouchableOpacity, Text, KeyboardAvoidingView, StyleSheet } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Colors from '../theme/colors';
import { styles } from '../styles/styles';

const FloatingButtons = ({ onAddPress, onFocusPress, showFocusButton = true }) => {
    return (
        <KeyboardAvoidingView behavior="padding" style={styles.floatingButtonsContainer}>
            {showFocusButton && (
                <TouchableOpacity style={styles.focusButton} onPress={onFocusPress}>
                    <Text style={styles.focusButtonText}>Focus Mode</Text>
                </TouchableOpacity>
            )}

            <TouchableOpacity style={styles.addButton} onPress={onAddPress}>
                <FontAwesome name="plus" size={24} color="#FFFFFF" />
            </TouchableOpacity>
        </KeyboardAvoidingView>
    );
};

export default FloatingButtons;
