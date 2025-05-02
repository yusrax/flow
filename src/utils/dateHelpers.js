// src/utils/dateHelpers.js

export const getWeekDates = () => {
    const today = new Date();
    // Get Monday of the current week
    const day = today.getDay();
    const diff = today.getDate() - day + (day === 0 ? -6 : 1); // Adjust when Sunday
    const monday = new Date(today.setDate(diff));
    const weekDates = [];

    for (let i = 0; i < 7; i++) {
        const date = new Date(monday);
        date.setDate(monday.getDate() + i);
        weekDates.push(date.toISOString().split('T')[0]); // Format: 2024-04-04
    }

    return weekDates;
};

// Get all days for the current month
export const getMonthDates = (baseDate = new Date()) => {
    const year = baseDate.getFullYear();
    const month = baseDate.getMonth(); // 0-indexed (0 = Jan, 1 = Feb...)

    const monthDates = [];
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0); // Last day of month

    const totalDays = lastDayOfMonth.getDate();

    for (let i = 1; i <= totalDays; i++) {
        const date = new Date(year, month, i);
        monthDates.push(date.toISOString().split('T')[0]);
    }

    return monthDates;
};
