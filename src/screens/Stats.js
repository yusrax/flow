import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Colors from '../theme/colors';
import useTasks from '../hooks/useTasks';
import useCourses from '../hooks/useCourses';
import { fetchFocusSessions } from '../services/focusSessionService';

const Stats = () => {
    const { tasks } = useTasks();
    const { courses } = useCourses();
    const [activeTab, setActiveTab] = useState('overview');
    const [focusSessions, setFocusSessions] = useState([]);

    useEffect(() => {
        const loadFocusSessions = async () => {
            const sessions = await fetchFocusSessions();
            setFocusSessions(sessions);
        };
        loadFocusSessions();
    }, []);

    // Calculate statistics
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.isCompleted).length;
    const activeTasks = totalTasks - completedTasks;
    const overdueTasks = tasks.filter(task => !task.isCompleted && task.dueDate && new Date(task.dueDate) < new Date()).length;
    
    // Calculate completion rate
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    // Calculate tasks by course
    const tasksByCourse = courses.map(course => {
        const courseTasks = tasks.filter(task => task.courseId === course.id);
        return {
            ...course,
            taskCount: courseTasks.length,
            completedCount: courseTasks.filter(task => task.isCompleted).length
        };
    });
    
    // Sort courses by task count
    const sortedCourses = [...tasksByCourse].sort((a, b) => b.taskCount - a.taskCount);
    
    // Calculate productivity score (simple metric)
    const productivityScore = Math.min(100, Math.round(
        ((completedTasks * 10) + 
        (activeTasks * 5) - 
        (overdueTasks * 15)) / 
        (totalTasks || 1) * 10
    ));

    // Calculate focus session statistics
    const totalFocusTime = focusSessions.reduce((acc, session) => acc + (session.totalFocusDuration || 0), 0);
    const totalPomodoros = focusSessions.reduce((acc, session) => acc + (session.pomodoroCount || 0), 0);
    const averageSessionLength = focusSessions.length > 0 
        ? Math.round(totalFocusTime / focusSessions.length / 60) 
        : 0;
    const sessionsByTask = focusSessions.reduce((acc, session) => {
        const taskId = session.taskId || 'uncategorized';
        acc[taskId] = (acc[taskId] || 0) + 1;
        return acc;
    }, {});

    const renderTabButton = (tabName, icon) => (
        <TouchableOpacity
            style={[styles.tabButton, activeTab === tabName && styles.activeTabButton]}
            onPress={() => setActiveTab(tabName)}
        >
            <FontAwesome 
                name={icon} 
                size={16} 
                color={activeTab === tabName ? Colors.primary : Colors.textSecondary} 
            />
            <Text style={[styles.tabText, activeTab === tabName && styles.activeTabText]}>
                {tabName.charAt(0).toUpperCase() + tabName.slice(1)}
            </Text>
        </TouchableOpacity>
    );

    const renderOverviewTab = () => (
        <View style={styles.tabContent}>
            <View style={styles.statsCard}>
                <Text style={styles.cardTitle}>Task Overview</Text>
                <View style={styles.statsGrid}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{totalTasks}</Text>
                        <Text style={styles.statLabel}>Total Tasks</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{completedTasks}</Text>
                        <Text style={styles.statLabel}>Completed</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{activeTasks}</Text>
                        <Text style={styles.statLabel}>Active</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={[styles.statValue, { color: Colors.priorityHigh }]}>{overdueTasks}</Text>
                        <Text style={styles.statLabel}>Overdue</Text>
                    </View>
                </View>
            </View>

            <View style={styles.statsCard}>
                <Text style={styles.cardTitle}>Completion Rate</Text>
                <View style={styles.completionContainer}>
                    <View style={styles.completionCircle}>
                        <Text style={styles.completionText}>{completionRate}%</Text>
                    </View>
                    <View style={styles.completionDetails}>
                        <Text style={styles.completionDetailText}>
                            {completedTasks} of {totalTasks} tasks completed
                        </Text>
                        <Text style={[styles.completionDetailText, { color: Colors.priorityHigh }]}>
                            {overdueTasks} tasks overdue
                        </Text>
                        <Text style={styles.completionDetailText}>
                            {activeTasks} tasks in progress
                        </Text>
                    </View>
                </View>
            </View>

            <View style={styles.statsCard}>
                <Text style={styles.cardTitle}>Productivity Score</Text>
                <View style={styles.productivityContainer}>
                    <View style={styles.productivityCircle}>
                        <Text style={styles.productivityText}>{productivityScore}</Text>
                    </View>
                    <View style={styles.productivityDetails}>
                        <Text style={styles.productivityLabel}>out of 100</Text>
                        <Text style={styles.productivityDescription}>
                            Based on completed tasks and timely completion
                        </Text>
                    </View>
                </View>
            </View>

            <View style={styles.statsCard}>
                <Text style={styles.cardTitle}>Task Distribution</Text>
                <View style={styles.distributionContainer}>
                    {totalTasks > 0 ? (
                        <>
                            <View style={[styles.distributionBar, { 
                                width: `${(completedTasks / totalTasks) * 100}%`,
                                backgroundColor: Colors.primary
                            }]} />
                            <View style={[styles.distributionBar, { 
                                width: `${((activeTasks - overdueTasks) / totalTasks) * 100}%`,
                                backgroundColor: Colors.secondary
                            }]} />
                            <View style={[styles.distributionBar, { 
                                width: `${(overdueTasks / totalTasks) * 100}%`,
                                backgroundColor: Colors.priorityHigh
                            }]} />
                        </>
                    ) : (
                        <Text style={styles.noDataText}>No tasks available</Text>
                    )}
                </View>
                <View style={styles.distributionLegend}>
                    <View style={styles.legendItem}>
                        <View style={[styles.legendIndicator, { backgroundColor: Colors.primary }]} />
                        <Text style={styles.legendText}>Completed</Text>
                    </View>
                    <View style={styles.legendItem}>
                        <View style={[styles.legendIndicator, { backgroundColor: Colors.secondary }]} />
                        <Text style={styles.legendText}>Active</Text>
                    </View>
                    <View style={styles.legendItem}>
                        <View style={[styles.legendIndicator, { backgroundColor: Colors.priorityHigh }]} />
                        <Text style={styles.legendText}>Overdue</Text>
                    </View>
                </View>
            </View>
        </View>
    );

    const renderCoursesTab = () => (
        <View style={styles.tabContent}>
            <View style={styles.statsCard}>
                <Text style={styles.cardTitle}>Course Overview</Text>
                <View style={styles.statsGrid}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{courses.length}</Text>
                        <Text style={styles.statLabel}>Total Courses</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{totalTasks}</Text>
                        <Text style={styles.statLabel}>Total Tasks</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>
                            {courses.length > 0 ? Math.round(totalTasks / courses.length) : 0}
                        </Text>
                        <Text style={styles.statLabel}>Tasks per Course</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>
                            {courses.length > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0}%
                        </Text>
                        <Text style={styles.statLabel}>Completion Rate</Text>
                    </View>
                </View>
            </View>

            <View style={styles.statsCard}>
                <Text style={styles.cardTitle}>Tasks by Course</Text>
                {sortedCourses.length > 0 ? (
                    sortedCourses.map((course, index) => {
                        const courseTasks = tasks.filter(task => task.courseId === course.id);
                        const courseCompletedTasks = courseTasks.filter(task => task.isCompleted).length;
                        const courseOverdueTasks = courseTasks.filter(
                            task => !task.isCompleted && task.dueDate && new Date(task.dueDate) < new Date()
                        ).length;
                        
                        return (
                            <View key={course.id} style={styles.courseItem}>
                                <View style={styles.courseHeader}>
                                    <Text style={styles.courseName}>{course.name}</Text>
                                    <Text style={styles.courseTaskCount}>
                                        {courseTasks.length} tasks
                                    </Text>
                                </View>
                                
                                <View style={styles.courseStatsRow}>
                                    <View style={styles.courseStatItem}>
                                        <Text style={[styles.courseStatValue, { color: Colors.primary }]}>
                                            {courseCompletedTasks}
                                        </Text>
                                        <Text style={styles.courseStatLabel}>Completed</Text>
                                    </View>
                                    <View style={styles.courseStatItem}>
                                        <Text style={[styles.courseStatValue, { color: Colors.secondary }]}>
                                            {courseTasks.length - courseCompletedTasks - courseOverdueTasks}
                                        </Text>
                                        <Text style={styles.courseStatLabel}>Active</Text>
                                    </View>
                                    <View style={styles.courseStatItem}>
                                        <Text style={[styles.courseStatValue, { color: Colors.priorityHigh }]}>
                                            {courseOverdueTasks}
                                        </Text>
                                        <Text style={styles.courseStatLabel}>Overdue</Text>
                                    </View>
                                </View>
                                
                                <View style={styles.courseProgressContainer}>
                                    <View style={[
                                        styles.courseProgressBar, 
                                        { 
                                            width: `${(courseCompletedTasks / (courseTasks.length || 1)) * 100}%`,
                                            backgroundColor: Colors.primary
                                        }
                                    ]} />
                                    <View style={[
                                        styles.courseProgressBar, 
                                        { 
                                            width: `${((courseTasks.length - courseCompletedTasks - courseOverdueTasks) / (courseTasks.length || 1)) * 100}%`,
                                            backgroundColor: Colors.secondary
                                        }
                                    ]} />
                                    <View style={[
                                        styles.courseProgressBar, 
                                        { 
                                            width: `${(courseOverdueTasks / (courseTasks.length || 1)) * 100}%`,
                                            backgroundColor: Colors.priorityHigh
                                        }
                                    ]} />
                                </View>
                            </View>
                        );
                    })
                ) : (
                    <Text style={styles.noDataText}>No courses available</Text>
                )}
            </View>
        </View>
    );

    const renderFocusTab = () => (
        <View style={styles.tabContent}>
            <View style={styles.statsCard}>
                <Text style={styles.cardTitle}>Focus Session Overview</Text>
                <View style={styles.statsGrid}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{focusSessions.length}</Text>
                        <Text style={styles.statLabel}>Total Sessions</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{totalPomodoros}</Text>
                        <Text style={styles.statLabel}>Pomodoros</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{averageSessionLength}</Text>
                        <Text style={styles.statLabel}>Avg. Minutes</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>
                            {Math.round(totalFocusTime / 60)}
                        </Text>
                        <Text style={styles.statLabel}>Total Minutes</Text>
                    </View>
                </View>
            </View>

            <View style={styles.statsCard}>
                <Text style={styles.cardTitle}>Focus Time Distribution</Text>
                <View style={styles.focusTimeContainer}>
                    <View style={styles.focusTimeCircle}>
                        <Text style={styles.focusTimeText}>
                            {Math.round(totalFocusTime / 60)}
                        </Text>
                        <Text style={styles.focusTimeLabel}>minutes</Text>
                    </View>
                    <View style={styles.focusTimeDetails}>
                        <Text style={styles.focusTimeDetailText}>
                            {focusSessions.length} focus sessions completed
                        </Text>
                        <Text style={styles.focusTimeDetailText}>
                            {totalPomodoros} pomodoros completed
                        </Text>
                        <Text style={styles.focusTimeDetailText}>
                            {averageSessionLength} minutes per session
                        </Text>
                    </View>
                </View>
            </View>

            <View style={styles.statsCard}>
                <Text style={styles.cardTitle}>Daily Focus Activity</Text>
                <View style={styles.dailyActivityContainer}>
                    {focusSessions.length > 0 ? (
                        <View style={styles.dailyActivityChart}>
                            {Array.from({ length: 7 }, (_, i) => {
                                const date = new Date();
                                date.setDate(date.getDate() - i);
                                const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                                
                                const sessionsForDay = focusSessions.filter(session => {
                                    const sessionDate = new Date(session.startTime);
                                    return sessionDate.toDateString() === date.toDateString();
                                });
                                
                                const minutesForDay = sessionsForDay.reduce((acc, session) => 
                                    acc + (session.totalFocusDuration || 0) / 60, 0);
                                
                                // Find the maximum minutes in the last 7 days for scaling
                                const maxMinutes = Math.max(
                                    ...Array.from({ length: 7 }, (_, j) => {
                                        const d = new Date();
                                        d.setDate(d.getDate() - j);
                                        return focusSessions
                                            .filter(s => new Date(s.startTime).toDateString() === d.toDateString())
                                            .reduce((acc, s) => acc + (s.totalFocusDuration || 0) / 60, 0);
                                    })
                                );
                                
                                // Calculate bar height based on actual minutes, with a maximum height of 100%
                                const barHeight = maxMinutes > 0 ? (minutesForDay / maxMinutes) * 100 : 0;
                                
                                return (
                                    <View key={i} style={styles.dailyActivityBar}>
                                        <View style={[styles.dailyActivityBarFill, { height: `${barHeight}%` }]} />
                                        <Text style={styles.dailyActivityLabel}>{dayName}</Text>
                                        <Text style={styles.dailyActivityMinutes}>
                                            {minutesForDay < 1 ? '< 1m' : Math.round(minutesForDay) + 'm'}
                                        </Text>
                                    </View>
                                );
                            }).reverse()}
                        </View>
                    ) : (
                        <Text style={styles.noDataText}>No focus sessions recorded</Text>
                    )}
                </View>
            </View>

            <View style={styles.statsCard}>
                <Text style={styles.cardTitle}>Sessions by Task</Text>
                {Object.entries(sessionsByTask).length > 0 ? (
                    Object.entries(sessionsByTask)
                        .sort((a, b) => b[1] - a[1])
                        .map(([taskId, count]) => {
                            const task = tasks.find(t => t.id === taskId);
                            const taskSessions = focusSessions.filter(s => s.taskId === taskId);
                            const taskMinutes = taskSessions.reduce((acc, s) => acc + (s.totalFocusDuration || 0) / 60, 0);
                            
                            return (
                                <View key={taskId} style={styles.taskSessionItem}>
                                    <View style={styles.taskSessionInfo}>
                                        <Text style={styles.taskSessionName}>
                                            {task ? task.title : 'Uncategorized'}
                                        </Text>
                                        <Text style={styles.taskSessionTime}>
                                            {taskMinutes < 1 ? '< 1 minute' : Math.round(taskMinutes) + ' minutes'}
                                        </Text>
                                    </View>
                                    <View style={styles.taskSessionCount}>
                                        <Text style={styles.taskSessionCountText}>
                                            {count} {count === 1 ? 'session' : 'sessions'}
                                        </Text>
                                    </View>
                                </View>
                            );
                        })
                ) : (
                    <Text style={styles.noDataText}>No focus sessions recorded</Text>
                )}
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Statistics</Text>
            </View>

            <View style={styles.tabsContainer}>
                {renderTabButton('overview', 'bar-chart')}
                {renderTabButton('courses', 'book')}
                {renderTabButton('focus', 'clock-o')}
            </View>

            <ScrollView style={styles.content}>
                {activeTab === 'overview' && renderOverviewTab()}
                {activeTab === 'courses' && renderCoursesTab()}
                {activeTab === 'focus' && renderFocusTab()}
            </ScrollView>
        </View>
    );
};

export default Stats;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        paddingTop: 60,
        paddingBottom: 20,
        paddingHorizontal: 20,
        backgroundColor: Colors.background,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    tabsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        paddingBottom: 15,
        backgroundColor: Colors.background,
    },
    tabButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 12,
        marginHorizontal: 10,
        borderRadius: 20,
    },
    activeTabButton: {
        backgroundColor: Colors.primary + '20',
    },
    tabText: {
        marginLeft: 6,
        fontSize: 14,
        color: Colors.textSecondary,
    },
    activeTabText: {
        color: Colors.primary,
        fontWeight: '600',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    tabContent: {
        gap: 20,
    },
    statsCard: {
        backgroundColor: Colors.cardBackground,
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.textPrimary,
        marginBottom: 15,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 15,
    },
    statItem: {
        flex: 1,
        minWidth: '45%',
        alignItems: 'center',
        backgroundColor: Colors.cardBackground,
        padding: 15,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.primary,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    completionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
    },
    completionCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: Colors.primary + '20',
        justifyContent: 'center',
        alignItems: 'center',
    },
    completionText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.primary,
    },
    completionDetails: {
        flex: 1,
    },
    completionDetailText: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginBottom: 6,
    },
    productivityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
    },
    productivityCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: Colors.secondary + '20',
        justifyContent: 'center',
        alignItems: 'center',
    },
    productivityText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.secondary,
    },
    productivityDetails: {
        flex: 1,
    },
    productivityLabel: {
        fontSize: 16,
        color: Colors.textSecondary,
        marginBottom: 4,
    },
    productivityDescription: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    distributionContainer: {
        height: 30,
        flexDirection: 'row',
        borderRadius: 15,
        overflow: 'hidden',
        marginBottom: 15,
        backgroundColor: Colors.border,
    },
    distributionBar: {
        height: '100%',
    },
    distributionLegend: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    legendIndicator: {
        width: 12,
        height: 12,
        borderRadius: 6,
        marginRight: 6,
    },
    legendText: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    courseItem: {
        marginBottom: 15,
    },
    courseHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    courseName: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.textPrimary,
    },
    courseTaskCount: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    courseStatsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    courseStatItem: {
        alignItems: 'center',
    },
    courseStatValue: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    courseStatLabel: {
        fontSize: 12,
        color: Colors.textSecondary,
    },
    courseProgressContainer: {
        height: 8,
        flexDirection: 'row',
        backgroundColor: Colors.border,
        borderRadius: 4,
        overflow: 'hidden',
    },
    courseProgressBar: {
        height: '100%',
    },
    noDataText: {
        fontSize: 16,
        color: Colors.textSecondary,
        textAlign: 'center',
        marginTop: 20,
    },
    focusTimeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
    },
    focusTimeCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: Colors.primary + '20',
        justifyContent: 'center',
        alignItems: 'center',
    },
    focusTimeText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.primary,
    },
    focusTimeLabel: {
        fontSize: 16,
        color: Colors.textSecondary,
        marginTop: 4,
    },
    focusTimeDetails: {
        flex: 1,
    },
    focusTimeDetailText: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginBottom: 6,
    },
    dailyActivityContainer: {
        height: 200,
        marginTop: 10,
        paddingHorizontal: 10,
    },
    dailyActivityChart: {
        flexDirection: 'row',
        height: '100%',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        paddingBottom: 40,
    },
    dailyActivityBar: {
        width: '12%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'flex-end',
        position: 'relative',
    },
    dailyActivityBarFill: {
        width: '100%',
        backgroundColor: Colors.primary,
        borderTopLeftRadius: 4,
        borderTopRightRadius: 4,
        minHeight: 2,
    },
    dailyActivityLabel: {
        fontSize: 12,
        color: Colors.textSecondary,
        position: 'absolute',
        bottom: -25,
        width: '100%',
        textAlign: 'center',
    },
    dailyActivityMinutes: {
        fontSize: 10,
        color: Colors.textSecondary,
        position: 'absolute',
        bottom: -40,
        width: '100%',
        textAlign: 'center',
    },
    taskSessionItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    taskSessionInfo: {
        flex: 1,
    },
    taskSessionName: {
        fontSize: 16,
        color: Colors.textPrimary,
        marginBottom: 2,
    },
    taskSessionTime: {
        fontSize: 12,
        color: Colors.textSecondary,
    },
    taskSessionCount: {
        backgroundColor: Colors.primary + '20',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    taskSessionCountText: {
        fontSize: 12,
        color: Colors.primary,
        fontWeight: '600',
    },
});

