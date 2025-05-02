import React, { useState, useEffect } from 'react';
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    FlatList,
    ScrollView,
    TouchableOpacity,
    KeyboardAvoidingView,
} from 'react-native';
import useTasks from '../hooks/useTasks';
import useCourses from '../hooks/useCourses';
import TaskCard from '../components/Tasks/Task';
import MonthHeading from '../components/Calendar/MonthHeading';
import DatePicker from '../components/Calendar/DatePicker';
import PillTabs from '../components/PillTabs';
import TaskDetailModal from '../components/Tasks/TaskDetailModal';
import FloatingButtons from '../components/FloatingButtons';
import { getWeekDates, getMonthDates } from '../utils/dateHelpers';
import Colors from '../theme/colors';
import CreateTaskModal from '../components/Tasks/CreateTaskModal';

const CalendarScreen = () => {
    const { tasks, addTaskForm, editTaskForm, modals } = useTasks();
    const { courses } = useCourses();

    const [selectedDate, setSelectedDate] = useState(null);
    const [dates, setDates] = useState([]);
    const [viewMode, setViewMode] = useState('day');

    useEffect(() => {
        updateDates();
    }, [viewMode]);

    useEffect(() => {
        if (dates.length > 0 && !selectedDate) {
            setSelectedDate(dates[0]);
        }
    }, [dates]);

    const updateDates = () => {
        if (viewMode === 'month') {
            setDates(getMonthDates(new Date()));
        } else {
            setDates(getWeekDates());
        }
    };

    const groupedTasks = dates.map((date) => {
        const tasksForDay = tasks.filter((task) => {
            const taskDate = new Date(task.dueDate).toISOString().split('T')[0];
            return taskDate === date;
        });
        return { date, tasks: tasksForDay };
    });

    const tasksForSelectedDate = tasks.filter((task) => {
        if (!selectedDate) return false;
        const taskDate = new Date(task.dueDate).toISOString().split('T')[0];
        return taskDate === selectedDate;
    });

    const getFormattedDate = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate();
        const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });

        const getOrdinal = (n) => {
            if (n > 3 && n < 21) return 'th';
            switch (n % 10) {
                case 1: return 'st';
                case 2: return 'nd';
                case 3: return 'rd';
                default: return 'th';
            }
        };

        return `${weekday} ${day}${getOrdinal(day)}`;
    };

    return (
        <SafeAreaView style={styles.container}>
            {/*  Month and Year */}
            <MonthHeading selectedDate={selectedDate} />

            {/* ️ Date Picker */}
            <DatePicker
                dates={dates}
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
                viewMode={viewMode}
            />

            {/*  View Mode Tabs */}
            <View style={styles.tabsContainer}>
                <PillTabs
                    tabs={['day', 'week', 'month']}
                    selected={viewMode}
                    onSelect={(mode) => {
                        setViewMode(mode);
                    }}
                />
            </View>

            {/* Task List */}
            {viewMode === 'day' ? (
                <ScrollView contentContainerStyle={styles.weekTasksContainer}>
                    {tasksForSelectedDate.length > 0 ? (
                        <View style={styles.dayGroup}>
                            <Text style={styles.dayHeader}>
                                {getFormattedDate(selectedDate)}
                            </Text>
                            {tasksForSelectedDate.map((task) => (
                                <TaskCard
                                    key={task.id}
                                    task={task}
                                    onComplete={() => editTaskForm.handleCompleteTask(task.id)}
                                    onPress={() => editTaskForm.openTaskDetails(task.id)}
                                />
                            ))}
                        </View>
                    ) : (
                        <Text style={styles.emptyText}>
                            No tasks for this day! 🎉
                        </Text>
                    )}
                </ScrollView>
            ) : (
                <ScrollView contentContainerStyle={styles.weekTasksContainer}>
                    {groupedTasks
                        .filter(({ tasks }) => tasks.length > 0)
                        .map(({ date, tasks }) => (
                            <View key={date} style={styles.dayGroup}>
                                <Text style={styles.dayHeader}>
                                    {getFormattedDate(date)}
                                </Text>
                                {tasks.map((task) => (
                                    <TaskCard
                                        key={task.id}
                                        task={task}
                                        onComplete={() => editTaskForm.handleCompleteTask(task.id)}
                                        onPress={() => editTaskForm.openTaskDetails(task.id)}
                                    />
                                ))}
                            </View>
                        ))}
                </ScrollView>
            )}

            {/* Floating Add Button */}
            <FloatingButtons
                onAddPress={() => modals.setAddTaskModalVisible(true)}
                showFocusButton={false} // No Focus Mode button here
            />

            {/* Task Detail Modal */}
            <TaskDetailModal
                visible={modals.taskDetailModalVisible}
                onClose={() => modals.setTaskDetailModalVisible(false)}
                courses={courses}
                editTaskForm={editTaskForm}
            />

            {/* Create Task Modal */}
            <CreateTaskModal
                modalVisible={modals.addTaskModalVisible}
                setModalVisible={modals.setAddTaskModalVisible}
                courses={courses}
                addTaskForm={addTaskForm}
                defaultDate={selectedDate}
            />

        </SafeAreaView>
    );
};

export default CalendarScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    emptyText: {
        textAlign: 'center',
        color: Colors.textSecondary,
        marginTop: 50,
        fontSize: 16,
    },
    weekTasksContainer: {
        paddingBottom: 20,
        paddingHorizontal: 20,
    },
    dayGroup: {
        marginBottom: 25,
        backgroundColor: Colors.cardBackground,
        padding: 15,
        borderRadius: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
    },
    dayHeader: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 10,
        color: Colors.textPrimary,
    },
    tabsContainer: {
        marginBottom: 20,
        marginTop: 10,
    },
});
