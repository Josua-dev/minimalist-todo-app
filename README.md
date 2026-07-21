# Minimalist To-Do List App

A clean, lightweight, and responsive To-Do List application built with vanilla HTML, CSS, and JavaScript. This app focuses on readability, maintainability, and a modern minimalist user experience.

## 🌟 Features

- **Task Management**: 
  - Add new tasks.
  - Mark tasks as completed (with strikethrough effect).
  - Edit existing tasks by clicking on the text.
  - Delete individual tasks.
  - "Clear Completed" functionality to remove all finished tasks at once.
- **Persistence**: Uses `localStorage` to ensure your tasks are saved even after refreshing the browser.
- **Smart UI**:
  - Responsive design (works on desktop and mobile).
  - Real-time statistics (Total, Completed, and Remaining tasks).
  - Simple animations for a smoother feel.
  - Support for the `Enter` key to quickly add tasks.
- **No Dependencies**: Zero frameworks or external libraries used.

## 📂 Folder Structure

```text
todo-app/
├── index.html    # The structural layout of the application
├── styles.css    # Modern, minimalist styling and animations
├── script.js     # Core logic for task state and DOM manipulation
└── README.md     # Project documentation
```

## 🚀 How to Run the Project

Since this project uses vanilla web technologies, no build process or installation is required.

1. Clone or download the `todo-app` folder.
2. Locate the `index.html` file.
3. Open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge).

## 🛠️ Technical Implementation

- **State Management**: The application maintains a `tasks` array that is synchronized with `localStorage` on every change.
- **DOM Manipulation**: Uses a render-based approach where the UI is updated based on the current state of the tasks array.
- **Event Handling**: Utilizes event listeners for clicks, keyboard inputs (`Enter` key), and `blur` events for inline editing.

## 🔮 Future Improvements

- **Categories/Tags**: Ability to group tasks by categories (e.g., Work, Personal).
- **Due Dates**: Adding deadlines with visual alerts for overdue tasks.
- **Search/Filter**: A search bar to find specific tasks and filters to view "All", "Active", or "Completed".
- **Priority Levels**: Color-coding tasks based on priority (Low, Medium, High).
- **Drag and Drop**: Ability to reorder tasks manually.
