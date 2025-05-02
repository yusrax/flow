import {
    setDoc,
    getDoc,
    updateDoc,
    deleteDoc,
} from '@react-native-firebase/firestore';

import {
    createUserProfile,
    getUserProfile,
    updateUserProfile,
    deleteUserProfile,
} from '../src/services/userService';

jest.mock('@react-native-firebase/firestore', () => ({
    setDoc: jest.fn(),
    getDoc: jest.fn(),
    updateDoc: jest.fn(),
    deleteDoc: jest.fn(),
}));

jest.mock('../firebase', () => ({
    db: {},
    getUserId: jest.fn(() => 'mockUserId'),
    usersCollection: jest.fn(() => 'mockUsersCollection'),
    userDoc: jest.fn((uid) => `mockUserDoc(${uid})`),
    timestamp: jest.fn(() => new Date('2025-04-19T12:00:00Z')),
}));

describe('userService', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('createUserProfile should call setDoc with correct data', async () => {
        const profile = {
            name: 'John Doe',
            email: 'john@example.com',
        };

        await createUserProfile(profile);

        expect(setDoc).toHaveBeenCalledWith(
            'mockUserDoc(mockUserId)',
            expect.objectContaining({
                uid: 'mockUserId',
                name: 'John Doe',
                email: 'john@example.com',
                createdAt: expect.any(Date),
            })
        );
    });

    it('getUserProfile should return data when document exists', async () => {
        const mockData = { name: 'Jane', email: 'jane@example.com' };
        getDoc.mockResolvedValue({
            exists: true,
            data: () => mockData,
        });

        const result = await getUserProfile();

        expect(getDoc).toHaveBeenCalledWith('mockUserDoc(mockUserId)');
        expect(result).toEqual(mockData);
    });

    it('getUserProfile should throw error if document does not exist', async () => {
        getDoc.mockResolvedValue({ exists: false });

        await expect(getUserProfile()).rejects.toThrow('User profile does not exist');
    });

    it('updateUserProfile should call updateDoc with correct data', async () => {
        const updates = { name: 'Updated Name' };
        await updateUserProfile(updates);

        expect(updateDoc).toHaveBeenCalledWith('mockUserDoc(mockUserId)', updates);
    });

    it('deleteUserProfile should call deleteDoc with correct reference', async () => {
        await deleteUserProfile();

        expect(deleteDoc).toHaveBeenCalledWith('mockUserDoc(mockUserId)');
    });
});
