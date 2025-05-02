import PushNotification from 'react-native-push-notification';

const scheduleReminder = (task) => {
    const {
        id: taskId,
        title,
        reminderStyle,
        reminderTime,
        reminderInterval = 3,
        isCompleted,
    } = task;

    if (isCompleted || reminderStyle === 'none') return;

    const now = new Date();

    const baseNotification = {
        title,
        message: `📚 Task Reminder: ${title}`,
        playSound: true,
        soundName: 'default',
    };

    switch (reminderStyle) {
        case 'oneTime': {
            if (!reminderTime) {
                console.warn(`No reminderTime set for one-time reminder on task "${title}"`);
                return;
            }

            const date = new Date(reminderTime.toDate?.() || reminderTime);
            PushNotification.localNotificationSchedule({
                ...baseNotification,
                date,
                id: `${taskId}`,
            });
            break;
        }

        case 'daily': {
            if (!reminderTime) {
                console.warn(`No reminderTime set for daily reminder on task "${title}"`);
                return;
            }

            const date = new Date(reminderTime.toDate?.() || reminderTime);
            PushNotification.localNotificationSchedule({
                ...baseNotification,
                date,
                repeatType: 'day',
                id: `${taskId}`,
            });
            break;
        }

        case 'multiDaily': {
            const maxPerDay = 4;

            for (let i = 0; i < maxPerDay; i++) {
                const scheduledTime = new Date(now);
                scheduledTime.setHours(
                    now.getHours() + i * reminderInterval,
                    now.getMinutes(),
                    0,
                    0
                );

                // Stop if it rolls over to the next day
                if (scheduledTime.getDate() !== now.getDate()) break;

                PushNotification.localNotificationSchedule({
                    ...baseNotification,
                    message: `📚 ${title} — Don't forget!`,
                    date: scheduledTime,
                    repeatType: 'day',
                    id: `${taskId}-multi-${i}`,
                });
            }
            break;
        }

        default:
            break;
    }
};

export const cancelReminders = (task) => {
    if (task.reminderStyle === 'multiDaily') {
        for (let i = 0; i < 4; i++) {
            PushNotification.cancelLocalNotifications({ id: `${task.id}-multi-${i}` });
        }
    } else {
        PushNotification.cancelLocalNotifications({ id: `${task.id}` });
    }
};

export default scheduleReminder;
