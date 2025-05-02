import { StyleSheet, Platform } from 'react-native';
import colors from '../theme/colors'; // Import your color palette

const modalStyles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.4)', // Soft dimmed background
        justifyContent: 'flex-end',             // Bottom sheet behavior
        alignItems: 'center',
    },
    modalContainer: {
        width: '100%',
        backgroundColor: colors.cardBackground,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        paddingHorizontal: 20,
        paddingTop: 24,
        paddingBottom: Platform.OS === 'ios' ? 40 : 30, //More breathing space on iPhones (handle gesture area)
        alignItems: 'stretch',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 8,
        maxHeight: '90%',
    },
    headingContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 22, // Slightly larger and easier to scan
        fontWeight: 'bold',
        marginBottom: 20,
        color: colors.textPrimary,
        textAlign: 'center', // Always centered
    },
    input: {
        borderColor: colors.border,
        borderWidth: 1,
        padding: 14, // Bigger padding for easier touch
        borderRadius: 10,
        fontSize: 16, // Bigger font for easier reading
        marginBottom: 15,
        backgroundColor: colors.background,
        color: colors.textPrimary,
    },
    multilineInput: {
        height: 100, // Slightly taller for notes
        textAlignVertical: 'top',
    },
    label: {
        fontSize: 14,
        marginBottom: 8,
        color: colors.textPrimary,
    },
    prioritySelectorContainer: {
        flexDirection: 'row',
        marginBottom: 15,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    priorityTag: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.border,
        marginRight: 10,
        marginBottom: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    priorityTagSelected: {
        backgroundColor: colors.danger,
        borderColor: colors.danger,
    },
    priorityTagText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: colors.textPrimary,
    },
    priorityTagTextSelected: {
        color: colors.textOnPrimary,
        fontWeight: 'bold',
    },
    courseListContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap', // Wraps tags to new lines
        paddingVertical: 10,
    },
    courseTag: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        backgroundColor: colors.background,
        borderRadius: 20,
        marginRight: 10,
        marginBottom: 10, // Space between rows
        borderWidth: 1,
        borderColor: colors.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    courseTagSelected: {
        backgroundColor: colors.primary,
        borderColor: colors.background,
        shadowColor: colors.background,
        shadowOpacity: 0.5,
    },
    courseTagText: {
        fontSize: 14,
        color: colors.textPrimary,
    },
    courseTagTextSelected: {
        color: colors.textOnPrimary,
        fontWeight: 'bold',
    },
    buttonsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between', // Better spacing for buttons
        marginTop: 24,
        marginBottom: 30,
    },
    saveButton: {
        backgroundColor: colors.primary,
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 10,
        alignItems: 'center',
        width: '48%', // Even spacing
    },
    saveButtonText: {
        color: colors.textOnPrimary,
        fontWeight: 'bold',
        fontSize: 16,
    },
    cancelButton: {
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 10,
        alignItems: 'center',
        width: '48%', // Even spacing
        backgroundColor: colors.background,
        borderWidth: 1,
        borderColor: colors.border,
    },
    cancelButtonText: {
        fontWeight: 'bold',
        fontSize: 16,
        color: colors.textPrimary,
    },
    disabledButton: {
        opacity: 0.5,
    },
    sectionDivider: {
        marginVertical: 20,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.textPrimary,
        marginBottom: 10,
    },
    viewContainer: {
        marginBottom: 20,
    },
    viewTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 10,
        color: colors.textPrimary,
    },
    viewDescription: {
        fontSize: 16,
        color: colors.textSecondary,
        marginBottom: 15,
    },
    viewRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    viewLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textSecondary,
    },
    viewValue: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    viewEmpty: {
        fontSize: 16,
        color: colors.disabled,
        fontStyle: 'italic',
        marginBottom: 15,
    },
});

export default modalStyles;
