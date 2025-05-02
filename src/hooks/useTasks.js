import { useState, useEffect } from 'react';
import { addTask, listenToTasks, deleteTask, updateTask, addSubtask, fetchSubtasks, deleteSubtask } from '../services/taskService';
import { userSubCollection, getUserId } from '../../firebase';
import scheduleReminder from '../utils/notificationHelpers';
import cancelReminders from '../utils/notificationHelpers';
import useCourses from './useCourses'; //

const useTasks = (courseId = null) => {
    const [tasks, setTasks] = useState([]);
    const [selectedTask, setSelectedTask] = useState(null);

    const { courses } = useCourses(); //  Fetch courses

    // --- Add Task Modal States ---
    const [taskTitle, setTaskTitle] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [dueDate, setDueDate] = useState(() => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(9, 0, 0, 0);
        return tomorrow;
    });
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [priority, setPriority] = useState('medium');
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [reminderTime, setReminderTime] = useState(new Date());
    const [reminderStyle, setReminderStyle] = useState(null);
    const [reminderInterval, setReminderInterval] = useState(3);

    // --- Modals ---
    const [taskDetailModalVisible, setTaskDetailModalVisible] = useState(false);
    const [addTaskModalVisible, setAddTaskModalVisible] = useState(false);

    // --- Edit Task States ---
    const [editTitle, setEditTitle] = useState('');
    const [editDescription, setEditDescription] = useState('');
    const [editDueDate, setEditDueDate] = useState(new Date());
    const [editPriority, setEditPriority] = useState('medium');
    const [editCourse, setEditCourse] = useState(null);
    const [isSaveEnabled, setIsSaveEnabled] = useState(false);
    const [editSubtasks, setEditSubtasks] = useState([]);
    const [editReminderTime, setEditReminderTime] = useState(null);
    const [editReminderStyle, setEditReminderStyle] = useState('');
    const [editReminderInterval, setEditReminderInterval] = useState(null);
    const [originalSubtasks, setOriginalSubtasks] = useState([]);

    // --- Listen to Tasks (and attach course info) ---
    useEffect(() => {
        const unsubscribe = listenToTasks((update) => {
            console.log('📩 [listenToTasks callback] Received update:', update);

            if (!Array.isArray(update)) {
                console.warn('⚠️ Update is not an array:', update);
                return;
            }

            const expandedTasks = update.map(task => {
                const courseData = courses.find(c => c.id === task.courseId);
                return {
                    ...task,
                    course: courseData || null,
                };
            });

            setTasks(expandedTasks);
        }, courseId);

        return () => unsubscribe();
    }, [courseId, courses]);


    // --- Enable Save on Edits ---
    useEffect(() => {
        if (!selectedTask) {
            setIsSaveEnabled(false);
            return;
        }

        const dueDateChanged = editDueDate.toISOString() !== new Date(selectedTask.dueDate).toISOString();
        const reminderTimeChanged = (editReminderTime?.toISOString?.() || null) !== (selectedTask.reminderTime ? new Date(selectedTask.reminderTime).toISOString() : null);
        const reminderStyleChanged = editReminderStyle !== selectedTask.reminderStyle;
        const subtasksChanged = editSubtasks.length !== (originalSubtasks?.length || 0);

        const hasChanges =
            editTitle !== selectedTask.title ||
            editDescription !== (selectedTask.description || '') ||
            dueDateChanged ||
            editPriority !== selectedTask.priority ||
            editCourse?.id !== selectedTask.courseId ||
            reminderTimeChanged ||
            reminderStyleChanged ||
            subtasksChanged;

        setIsSaveEnabled(hasChanges);
    }, [
        selectedTask,
        editTitle,
        editDescription,
        editDueDate,
        editPriority,
        editCourse,
        editReminderTime,
        editReminderStyle,
        editSubtasks,
    ]);

    // --- Reset Add Task Form ---
    const resetAddTaskForm = (preserveSelectedCourse = false) => {
        setTaskTitle('');
        setTaskDescription('');
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(9, 0, 0, 0);
        setDueDate(tomorrow);
        setShowDatePicker(false);
        setPriority('medium');
        setReminderTime(new Date());
        setReminderStyle(null);
        if (!preserveSelectedCourse) {
            setSelectedCourse(null);
        }
    };

    // --- Refresh Tasks (with course info) ---
    const refreshTasks = async () => {
        const snapshot = await userSubCollection(getUserId(), 'tasks')
            .orderBy('createdAt', 'desc')
            .get();

        const tasksData = await Promise.all(
            snapshot.docs.map(async (doc) => {
                const task = { id: doc.id, ...doc.data() };
                if (!task.isCompleted) {
                    let subtasks = await fetchSubtasks(task.id);
                    subtasks = subtasks.filter((subtask) => !subtask.isCompleted);

                    const courseData = courses.find(c => c.id === task.courseId);
                    return { ...task, subtasks, course: courseData || null };
                }
                return null;
            })
        );

        const activeTasks = tasksData.filter(task => task !== null);
        setTasks(activeTasks);
    };

    // --- Handlers ---

    const handleQuickAdd = async (taskTitle) => {
        try {
            await addTask({
                title: taskTitle,
                description: '',
                dueDate: null,
                courseId: null,
                priority: 'medium',
                reminderTime: null,
                reminderStyle: 'none',
                reminderInterval: null,
            });
        } catch (error) {
            console.error('Error quick adding task:', error);
        }
    };

    const handleAddTask = async () => {
        if (!taskTitle.trim()) return;

        try {
            const isMultiDaily = reminderStyle === 'multiDaily';

            const taskData = {
                title: taskTitle,
                description: taskDescription,
                dueDate: dueDate.toISOString(),
                reminderTime: isMultiDaily ? null : reminderTime?.toISOString() || null,
                reminderStyle: reminderStyle || null,
                reminderInterval: isMultiDaily ? reminderInterval : null,
                courseId: selectedCourse?.id || courseId || null,
                priority: priority || 'medium',
                completed: false,
            };

            const taskRef = await addTask(taskData);

            scheduleReminder({ ...taskData, id: taskRef.id });

            resetAddTaskForm();
            setAddTaskModalVisible(false);
        } catch (error) {
            console.error('Error adding task:', error);
        }
    };

    const handleSaveEditTask = async () => {
        if (!selectedTask) return;

        try {
            const isMultiDaily = editReminderStyle === 'multiDaily';

            const updatedTaskData = {
                title: editTitle,
                description: editDescription,
                dueDate: editDueDate.toISOString(),
                priority: editPriority,
                courseId: editCourse?.id || null,
                reminderTime: isMultiDaily ? null : editReminderTime?.toISOString() || null,
                reminderStyle: editReminderStyle || 'notification',
                reminderInterval: isMultiDaily ? editReminderInterval : null,
            };

            await updateTask(selectedTask.id, updatedTaskData);

            const existing = await fetchSubtasks(selectedTask.id);
            await Promise.all(existing.map((sub) => deleteSubtask(selectedTask.id, sub.id)));
            await Promise.all(editSubtasks.map((sub) => addSubtask(selectedTask.id, {
                title: sub.title,
                description: sub.description || '',
                dueDate: sub.dueDate || null,
                isCompleted: false,
            })));

            cancelReminders({ id: selectedTask.id, reminderStyle: selectedTask.reminderStyle });
            scheduleReminder({ ...updatedTaskData, id: selectedTask.id });

            setIsSaveEnabled(false);
            setTaskDetailModalVisible(false);
            await refreshTasks();
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    const handleDeleteTask = async (taskId) => {
        try {
            await deleteTask(taskId);
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    const handleCompleteTask = async (taskId) => {
        try {
            await updateTask(taskId, { isCompleted: true });
        } catch (error) {
            console.error('Error marking task as completed:', error);
        }
    };

    const openTaskDetails = async (task) => {
        setSelectedTask(task);
        setEditTitle(task.title);
        setEditDescription(task.description || '');
        setEditDueDate(task.dueDate ? new Date(task.dueDate) : new Date());
        setEditPriority(task.priority || 'medium');
        setEditCourse(task.course ? { id: task.course.id, name: task.course.name } : null);
        setEditReminderTime(task.reminderTime ? new Date(task.reminderTime) : null);
        setEditReminderStyle(task.reminderStyle || 'notification');

        const fetchedSubtasks = await fetchSubtasks(task.id);
        setEditSubtasks(fetchedSubtasks);
        setOriginalSubtasks(fetchedSubtasks);

        setTaskDetailModalVisible(true);
        setIsSaveEnabled(false);
    };

    const openAddTaskModal = (preserveSelectedCourse = false) => {
        resetAddTaskForm(preserveSelectedCourse);
        setAddTaskModalVisible(true);
    };

    return {
        tasks,
        selectedTask,
        refreshTasks,
        modals: {
            taskDetailModalVisible,
            setTaskDetailModalVisible,
            addTaskModalVisible,
            setAddTaskModalVisible,
        },
        addTaskForm: {
            taskTitle,
            setTaskTitle,
            taskDescription,
            setTaskDescription,
            dueDate,
            setDueDate,
            showDatePicker,
            setShowDatePicker,
            reminderTime,
            setReminderTime,
            reminderStyle,
            setReminderStyle,
            reminderInterval,
            setReminderInterval,
            priority,
            setPriority,
            selectedCourse,
            setSelectedCourse,
            openAddTaskModal,
            handleQuickAdd,
            handleAddTask,
        },
        editTaskForm: {
            editTitle,
            setEditTitle,
            editDescription,
            setEditDescription,
            editDueDate,
            setEditDueDate,
            editPriority,
            setEditPriority,
            editCourse,
            setEditCourse,
            editSubtasks,
            setEditSubtasks,
            editReminderTime,
            setEditReminderTime,
            editReminderStyle,
            setEditReminderStyle,
            editReminderInterval,
            setEditReminderInterval,
            showDatePicker,
            setShowDatePicker,
            isSaveEnabled,
            setIsSaveEnabled,
            openTaskDetails,
            handleSaveEditTask,
            handleDeleteTask,
            handleCompleteTask,
        },
    };
};

export default useTasks;
