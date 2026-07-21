/**
 * Minimalist To-Do List Application
 * Core logic for task management and UI updates.
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    let tasks = JSON.parse(localStorage.getItem('minimal-todo-tasks')) || [];

    // --- DOM Elements ---
    const todoInput = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');
    const clearCompletedBtn = document.getElementById('clear-completed-btn');
    const totalTasksEl = document.getElementById('total-tasks');
    const completedTasksEl = document.getElementById('completed-tasks');
    const remainingTasksEl = document.getElementById('remaining-tasks');

    /**
     * Saves the current state of tasks to LocalStorage
     */
    const saveTasks = () => {
        localStorage.setItem('minimal-todo-tasks', JSON.stringify(tasks));
        updateStats();
    };

    /**
     * Calculates and updates the task counter statistics
     */
    const updateStats = () => {
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const remaining = total - completed;

        totalTasksEl.textContent = `Total: ${total}`;
        completedTasksEl.textContent = `Completed: ${completed}`;
        remainingTasksEl.textContent = `Remaining: ${remaining}`;
    };

    /**
     * Renders the task list in the DOM
     */
    const renderTasks = () => {
        todoList.innerHTML = '';

        tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `todo-item ${task.completed ? 'completed' : ''}`;
            li.dataset.id = task.id;

            li.innerHTML = `
                <input type="checkbox" class="todo-checkbox" ${task.completed ? 'checked' : ''}>
                <div class="todo-text" contenteditable="true">${task.title}</div>
                <button class="delete-btn" title="Delete task">&times;</button>
            `;

            // Completion Toggle
            const checkbox = li.querySelector('.todo-checkbox');
            checkbox.addEventListener('change', () => toggleTask(task.id));

            // Edit Task
            const textDiv = li.querySelector('.todo-text');
            textDiv.addEventListener('blur', () => updateTaskTitle(task.id, textDiv.innerText));
            textDiv.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    textDiv.blur();
                }
            });

            // Delete Task
            const deleteBtn = li.querySelector('.delete-btn');
            deleteBtn.addEventListener('click', () => deleteTask(task.id));

            todoList.appendChild(li);
        });

        updateStats();
    };

    /**
     * Adds a new task to the list
     * @param {string} title 
     */
    const addTask = (title) => {
        const trimmedTitle = title.trim();
        if (!trimmedTitle) return;

        const newTask = {
            id: Date.now().toString(),
            title: trimmedTitle,
            completed: false,
            createdAt: new Date().toISOString()
        };

        tasks.push(newTask);
        saveTasks();
        renderTasks();
        todoInput.value = '';
    };

    /**
     * Toggles the completed status of a task
     * @param {string} id 
     */
    const toggleTask = (id) => {
        tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
        saveTasks();
        renderTasks();
    };

    /**
     * Updates the title of a task
     * @param {string} id 
     * @param {string} newTitle 
     */
    const updateTaskTitle = (id, newTitle) => {
        const trimmedTitle = newTitle.trim();
        if (!trimmedTitle) {
            // If user clears the title, we can either delete it or reset it.
            // For a better UX, we'll just prevent empty titles and revert.
            renderTasks();
            return;
        }
        tasks = tasks.map(t => t.id === id ? { ...t, title: trimmedTitle } : t);
        saveTasks();
    };

    /**
     * Deletes a task from the list
     * @param {string} id 
     */
    const deleteTask = (id) => {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
    };

    /**
     * Clears all completed tasks
     */
    const clearCompleted = () => {
        tasks = tasks.filter(t => !t.completed);
        saveTasks();
        renderTasks();
    };

    // --- Event Listeners ---

    addBtn.addEventListener('click', () => addTask(todoInput.value));

    todoInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            addTask(todoInput.value);
        }
    });

    clearCompletedBtn.addEventListener('click', clearCompleted);

    // Initial render
    renderTasks();
});
