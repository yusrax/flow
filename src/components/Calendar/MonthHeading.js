import React from 'react';
import { Text, StyleSheet } from 'react-native';
import Colors from '../../theme/colors';

const MonthHeading = ({ selectedDate }) => {
    if (!selectedDate) return null;

    const monthYear = new Date(selectedDate).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
    });

    return (
        <Text style={styles.heading}>
            {monthYear}
        </Text>
    );
};

export default MonthHeading;

const styles = StyleSheet.create({
    heading: {
        fontSize: 22,
        fontWeight: '700',
        color: Colors.textPrimary,
        paddingLeft: 30,
        marginTop: 10,
        marginBottom: 5,
    },
});
