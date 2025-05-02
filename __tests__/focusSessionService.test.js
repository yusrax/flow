import {
    addDoc,
    getDocs,
    query,
    orderBy,
    where
} from '@react-native-firebase/firestore';

import {
    saveFocusSession,
    fetchFocusSessions,
    fetchFocusSessionsByTask
} from '../src/services/focusSessionService';

jest.mock('@react-native-firebase/firestore', () => ({
    addDoc: jest.fn(),
    getDocs: jest.fn(),
    query: jest.fn((...args) => args), // just return args for mock inspection
    orderBy: jest.fn(),
    where: jest.fn(),
}));

jest.mock('../firebase', () => ({
    db: {},
    getUserId: jest.fn(() => 'mockUserId'),
    userSubCollection: jest.fn(() => 'mockFocusSessionsRef'),
    timestamp: jest.fn(() => new Date('2025-04-19T12:00:00Z')),
}));

describe('focusSessionService', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('saveFocusSession should call addDoc with sessionData and timestamp', async () => {
        addDoc.mockResolvedValue();

        const sessionData = {
            taskId: 'task123',
            duration: 25,
        };

        await saveFocusSession(sessionData);

        expect(addDoc).toHaveBeenCalledWith('mockFocusSessionsRef', expect.objectContaining({
            taskId: 'task123',
            duration: 25,
            completedAt: expect.any(Date),
        }));
    });

    it('fetchFocusSessions should return mapped documents', async () => {
        const mockDocs = [
            { id: 'f1', data: () => ({ duration: 25 }) },
            { id: 'f2', data: () => ({ duration: 15 }) },
        ];
        getDocs.mockResolvedValue({ docs: mockDocs });

        const result = await fetchFocusSessions();

        expect(getDocs).toHaveBeenCalled();
        expect(result).toEqual([
            { id: 'f1', duration: 25 },
            { id: 'f2', duration: 15 },
        ]);
    });

    it('fetchFocusSessionsByTask should return sessions filtered by taskId', async () => {
        const mockDocs = [
            { id: 'f3', data: () => ({ taskId: 't1', duration: 30 }) },
        ];
        getDocs.mockResolvedValue({ docs: mockDocs });

        const result = await fetchFocusSessionsByTask('t1');

        expect(getDocs).toHaveBeenCalled();
        expect(query).toHaveBeenCalledWith(
            'mockFocusSessionsRef',
            where('taskId', '==', 't1'),
            orderBy('completedAt', 'desc')
        );
        expect(result).toEqual([
            { id: 'f3', taskId: 't1', duration: 30 },
        ]);
    });

    it('fetchFocusSessions should return empty array on error', async () => {
        getDocs.mockRejectedValue(new Error('Firestore error'));

        const result = await fetchFocusSessions();

        expect(result).toEqual([]);
    });

    it('fetchFocusSessionsByTask should return empty array on error', async () => {
        getDocs.mockRejectedValue(new Error('Firestore error'));

        const result = await fetchFocusSessionsByTask('t1');

        expect(result).toEqual([]);
    });
});
