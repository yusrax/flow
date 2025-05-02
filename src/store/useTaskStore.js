// src/store/useTasksStore.js
import create from 'zustand';

const useTasksStore = create((set) => ({
    tasks: [],
    selectedTask: null,
    addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
    deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id)
    })),
    setSelectedTask: (task) => set({ selectedTask: task }),
}));
