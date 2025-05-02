import {
    addDoc,
    updateDoc,
    deleteDoc,
    getDocs,
    query,
    orderBy
} from '@react-native-firebase/firestore';

import {
    addCourse,
    updateCourse,
    getCourses,
    deleteCourse,
    listenToCourses
} from '../src/services/courseService';

jest.mock('@react-native-firebase/firestore', () => ({
    addDoc: jest.fn(),
    updateDoc: jest.fn(),
    deleteDoc: jest.fn(),
    getDocs: jest.fn(),
    query: jest.fn((ref) => ref),
    orderBy: jest.fn(),
}));

jest.mock('../firebase', () => ({
    db: {},
    getUserId: jest.fn(() => 'mockUserId'),
    userSubCollection: jest.fn(() => ({
        orderBy: jest.fn().mockReturnThis(),
        onSnapshot: jest.fn(),
    })),
    userSubDoc: jest.fn(() => 'mockCourseDocRef'),
    timestamp: jest.fn(() => new Date('2025-04-19T12:00:00Z')),
}));

describe('courseService', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('addCourse should add a new course with default values', async () => {
        addDoc.mockResolvedValue({ id: 'newCourseId' });

        const courseData = {
            name: 'Math 101',
            description: 'Algebra & Geometry',
            color: '#FF0000',
            emoji: '🧮',
        };

        const result = await addCourse(courseData);

        expect(addDoc).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
            name: 'Math 101',
            description: 'Algebra & Geometry',
            color: '#FF0000',
            emoji: '🧮',
            createdAt: expect.any(Date),
        }));

        expect(result).toBe('newCourseId');
    });

    it('updateCourse should update the course document', async () => {
        updateDoc.mockResolvedValue();

        const courseId = 'course123';
        const data = { name: 'Updated Course' };

        await updateCourse(courseId, data);

        expect(updateDoc).toHaveBeenCalledWith('mockCourseDocRef', data);
    });

    it('getCourses should return a list of courses from Firestore', async () => {
        const mockDocs = [
            { id: 'c1', data: () => ({ name: 'Course 1' }) },
            { id: 'c2', data: () => ({ name: 'Course 2' }) },
        ];
        getDocs.mockResolvedValue({ docs: mockDocs });

        const courses = await getCourses();

        expect(courses).toEqual([
            { id: 'c1', name: 'Course 1' },
            { id: 'c2', name: 'Course 2' },
        ]);
    });

    it('deleteCourse should call deleteDoc with correct reference', async () => {
        deleteDoc.mockResolvedValue();

        await deleteCourse('course456');

        expect(deleteDoc).toHaveBeenCalledWith('mockCourseDocRef');
    });

    it('listenToCourses should call onSnapshot and return unsubscribe function', () => {
        const mockSnapshot = {
            docs: [
                { id: 'course1', data: () => ({ name: 'Physics' }) },
                { id: 'course2', data: () => ({ name: 'Chemistry' }) },
            ],
        };

        const unsubscribeFn = jest.fn();

        // Mock userSubCollection to return object with .orderBy().onSnapshot()
        const mockOnSnapshot = jest.fn((success, error) => {
            success(mockSnapshot); // simulate snapshot callback
            return unsubscribeFn; // simulate unsubscribe function
        });

        const mockOrderBy = jest.fn(() => ({
            onSnapshot: mockOnSnapshot,
        }));

        const firebase = require('../firebase');
        firebase.userSubCollection.mockReturnValue({
            orderBy: mockOrderBy,
        });

        const onSuccess = jest.fn();
        const onError = jest.fn();

        const unsub = require('../src/services/courseService').listenToCourses(onSuccess, onError);

        expect(onSuccess).toHaveBeenCalledWith([
            { id: 'course1', name: 'Physics' },
            { id: 'course2', name: 'Chemistry' },
        ]);

        unsub(); // simulate unsubscribe
        expect(unsubscribeFn).toHaveBeenCalled();
    });

});
