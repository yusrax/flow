import {
    addDoc,
    updateDoc,
    deleteDoc,
    getDocs,
    onSnapshot,
    query,
    where,
    orderBy
} from '@react-native-firebase/firestore';

import {
    addTask,
    addSubtask,
    toggleSubtaskCompletion,
    updateTask,
    deleteTask,
    deleteSubtask,
    fetchSubtasks,
    listenToTasks,
    listenToSubtasks
} from '../src/services/taskService';

jest.mock('@react-native-firebase/firestore', () => ({
    addDoc: jest.fn(),
    updateDoc: jest.fn(),
    deleteDoc: jest.fn(),
    getDocs: jest.fn(),
    onSnapshot: jest.fn(),
    query: jest.fn(),
    where: jest.fn(),
    orderBy: jest.fn(),
}));

jest.mock('../firebase', () => ({
    db: {},
    getUserId: jest.fn(() => 'mockUserId'),
    userSubCollection: jest.fn(() => 'mockCollection'),
    userSubDoc: jest.fn(() => 'mockDoc'),
    timestamp: jest.fn(() => new Date('2025-04-21T15:00:00Z')),
}));

describe('taskService simplified tests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('adds a task', async () => {
        addDoc.mockResolvedValue({ id: 'task1' });

        const result = await addTask({
            title: 'Task 1',
            description: 'desc',
            dueDate: '2025-06-01',
            priority: 'low',
            reminderTime: '09:00',
            reminderStyle: 'push',
            reminderInterval: 'daily'
        });

        expect(addDoc).toHaveBeenCalled();
        expect(result).toEqual({ id: 'task1' });
    });

    it('adds a subtask', async () => {
        addDoc.mockResolvedValue({});

        await addSubtask('task1', {
            title: 'Subtask',
            description: 'desc',
            dueDate: '2025-06-01',
        });

        expect(addDoc).toHaveBeenCalled();
    });

    it('updates a subtask completion', async () => {
        updateDoc.mockResolvedValue();

        await toggleSubtaskCompletion('task1', 'sub1', true);

        expect(updateDoc).toHaveBeenCalledWith('mockDoc', { isCompleted: true });
    });

    it('updates a task', async () => {
        updateDoc.mockResolvedValue();

        await updateTask('task1', { title: 'Updated' });

        expect(updateDoc).toHaveBeenCalledWith('mockDoc', { title: 'Updated' });
    });

    it('deletes a task', async () => {
        deleteDoc.mockResolvedValue();

        await deleteTask('task1');

        expect(deleteDoc).toHaveBeenCalledWith('mockDoc');
    });

    it('deletes a subtask', async () => {
        deleteDoc.mockResolvedValue();

        await deleteSubtask('task1', 'sub1');

        expect(deleteDoc).toHaveBeenCalledWith('mockDoc');
    });

    it('fetches subtasks', async () => {
        getDocs.mockResolvedValue({
            docs: [
                { id: 'sub1', data: () => ({ title: 'Sub 1' }) },
                { id: 'sub2', data: () => ({ title: 'Sub 2' }) }
            ]
        });

        const result = await fetchSubtasks('task1');

        expect(getDocs).toHaveBeenCalled();
        expect(result).toEqual([
            { id: 'sub1', title: 'Sub 1' },
            { id: 'sub2', title: 'Sub 2' },
        ]);
    });

    it('listens to tasks and receives updates', () => {
        const callback = jest.fn();

        const mockTask = {
            id: 'task1',
            data: () => ({
                title: 'Task 1',
                description: 'desc',
                dueDate: '2025-06-01',
                priority: 'low',
                isCompleted: false,
                createdAt: new Date(),
            })
        };

        onSnapshot.mockImplementation((query, onSuccess) => {
            onSuccess({ empty: false, docs: [mockTask] });
            return jest.fn(); // mock unsubscribe
        });

        const unsub = listenToTasks(callback);
        expect(callback).toHaveBeenCalledWith(
            expect.arrayContaining([
                expect.objectContaining({
                    id: 'task1',
                    title: 'Task 1',
                    subtasks: expect.any(Array),
                }),
            ])
        );

        unsub(); // cleanup
    });

    it('listens to subtasks and triggers callback', () => {
        const callback = jest.fn();

        onSnapshot.mockImplementation((query, onSuccess) => {
            onSuccess({
                docs: [
                    { id: 'sub1', data: () => ({ title: 'Sub 1' }) },
                ],
            });
            return jest.fn(); // mock unsubscribe
        });

        const unsub = listenToSubtasks('task1', callback);

        expect(callback).toHaveBeenCalledWith(
            expect.arrayContaining([
                expect.objectContaining({ id: 'sub1', title: 'Sub 1' }),
            ])
        );

        unsub(); // cleanup
    });
});
