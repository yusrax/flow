import { StyleSheet, Platform } from 'react-native';
import Colors from '../theme/colors';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    contentContainer: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    tabContainer: {
        marginBottom: 15,
    },
    scrollView: {
        flex: 1,
    },
    scrollViewContent: {
        paddingBottom: 100,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },

    // Buttons
    floatingButtonsContainer: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },

    focusButton: {
        backgroundColor: Colors.secondary,
        paddingVertical: 15,
        paddingHorizontal: 18,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },

    focusButtonIcon: {
        marginRight: 8,
    },

    focusButtonText: {
        fontWeight: 'bold',
        fontSize: 16,
        color: '#FFFFFF',
    },

    addButton: {
        backgroundColor: Colors.primary,
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 6,
    },

    itemsContainer: {
        paddingTop: 30,
        paddingHorizontal: 20,
    },
    statsContainer: {
        padding: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },

    writeTaskWrapper: {
        position: 'absolute',
        bottom: 60,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        padding: 20,
    },
    input: {
        paddingVertical: 15,
        paddingHorizontal: 15,
        width: 250,
        backgroundColor: '#fffffe',
        borderRadius: 60,
        borderColor: 'black',
        borderWidth: 3,
    },
    editInput: {
        padding: 10,
        margin: 5,
        borderWidth: 1,
        borderRadius: 8,
        borderColor: '#f25f4c',
        shadowColor: '#FF8906',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 10,
        color: '#fff',
    },
    editButton: {
        marginTop: 40,
        backgroundColor: '#f25f4c',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    saveButton: {
        backgroundColor: '#4CAF50',
        padding: 12,
        borderRadius: 8,
        width: '48%',
        alignItems: 'center',
    },
    saveButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    cancelButton: {
        backgroundColor: '#f44336',
        padding: 12,
        borderRadius: 8,
        width: '48%',
        alignItems: 'center',
    },
    cancelButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
    },
    
    // Empty state styles
    emptyStateContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
        marginBottom: 30,
    },
    createFirstTaskButton: {
        flexDirection: 'row',
        backgroundColor: Colors.primary,
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    buttonIcon: {
        marginRight: 8,
    },
    createFirstTaskText: {
        color: Colors.textOnPrimary,
        fontWeight: 'bold',
        fontSize: 16,
    },
});


