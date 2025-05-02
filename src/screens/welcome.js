import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import Colors from '../theme/colors';
import StudyingIllustration from '../../assets/images/onboarding/Studying-bro.svg';
import LearningIllustration from '../../assets/images/onboarding/Learning-bro.svg';
import GraduationIllustration from '../../assets/images/onboarding/Graduation-amico.svg';
import MobileTestingIllustration from '../../assets/images/onboarding/Mobile testing-pana.svg';

const slides = [
    {
        key: 1,
        title: 'Organize Your Academic Journey',
        text: 'Create courses, break down assignments, and track your progress with our intuitive task management system.',
        illustration: StudyingIllustration,
        backgroundColor: Colors.background,
    },
    {
        key: 2,
        title: 'Master Your Focus Sessions',
        text: 'Use our focus timer to maintain concentration during study sessions. Set custom durations and track your productivity.',
        illustration: LearningIllustration,
        backgroundColor: Colors.background,
    },
    {
        key: 3,
        title: 'Visualize Your Success',
        text: 'Monitor your study habits, completed tasks, and focus sessions to improve your academic performance.',
        illustration: GraduationIllustration,
        backgroundColor: Colors.background,
    },
    {
        key: 4,
        title: 'Welcome to Flow - Your Study Companion',
        text: 'Your personal study companion designed to help you stay organized, focused, and on track with your academic goals.',
        illustration: MobileTestingIllustration,
        backgroundColor: Colors.background,
    },
];

const Welcome = ({ navigation }) => {
    const renderItem = ({ item }) => {
        const Illustration = item.illustration;
        return (
            <View style={styles.slide}>
                <Text style={styles.title}>{item.title}</Text>
                <View style={styles.imageContainer}>
                    <Illustration width={240} height={240} />
                </View>
                <Text style={styles.text}>{item.text}</Text>
            </View>
        );
    };

    const renderNextButton = () => {
        return (
            <View style={styles.nextButtonWrapper}>
                <Text style={styles.nextButtonText}>Next</Text>
            </View>
        );
    };

    const renderDoneButton = () => {
        return (
            <View style={styles.doneButtonWrapper}>
                <Text style={styles.doneButtonText}>Get Started</Text>
            </View>
        );
    };

    const renderSkipButton = () => {
        return (
            <View style={styles.skipButtonWrapper}>
                <Text style={styles.skipButtonText}>Skip</Text>
            </View>
        );
    };

    const onDone = () => {
        navigation.navigate('Login');
    }

    return (
        <AppIntroSlider
            renderItem={renderItem}
            data={slides}
            renderDoneButton={renderDoneButton}
            renderNextButton={renderNextButton}
            renderSkipButton={renderSkipButton}
            showSkipButton={true}
            dotStyle={styles.dotStyle}
            activeDotStyle={styles.activeDotStyle}
            onDone={onDone}
            bottomButton={true}
            containerStyle={styles.sliderContainer}
        />
    );
};

const styles = StyleSheet.create({
    sliderContainer: {
        flex: 1,
    },
    slide: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: Colors.background,
    },
    imageContainer: {
        width: 240,
        height: 240,
        marginVertical: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 16,
        color: Colors.textPrimary,
    },
    text: {
        fontSize: 18,
        textAlign: 'center',
        marginHorizontal: 20,
        color: Colors.textSecondary,
        lineHeight: 26,
    },
    // Next button styling
    nextButtonWrapper: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: Colors.primary,
        position: 'absolute',
        right: 20,
        bottom: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    nextButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '500',
    },
    // Done button styling
    doneButtonWrapper: {
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 30,
        backgroundColor: Colors.secondary,
        marginHorizontal: 10,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    doneButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    // Skip button styling
    skipButtonWrapper: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: Colors.primary,
        position: 'absolute',
        left: 20,
        bottom: 20,
    },
    skipButtonText: {
        color: Colors.primary,
        fontSize: 14,
        fontWeight: '500',
    },
    dotStyle: {
        backgroundColor: Colors.disabled,
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    activeDotStyle: {
        backgroundColor: Colors.primary,
        width: 8,
        height: 8,
        borderRadius: 4,
    },
});

export default Welcome;
