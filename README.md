# All-in-One App & Task Manager

An advanced React application that allows users to create, manage, and delete multiple apps, with tasks inside each app. Designed for PC/Desktop use.

## 🚀 Features

### App Management
- Add new apps with custom name, icon, and color
- Delete existing apps
- View all apps in a beautiful grid layout

### Task Management
- Add tasks to specific apps
- Edit tasks (title, description, due date)
- Delete tasks
- Mark tasks as completed
- Filter tasks by status (all/pending/completed)

### Dashboard
- Total apps count
- Total tasks count
- Completed vs pending tasks
- Progress visualization
- Recent apps quick access

### Data Storage
- LocalStorage persistence (data survives page refresh)

## 🛠 Tech Stack

- **React 18** with Vite
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Context API** for state management
- **Lucide React** for icons

## 📁 Project Structure

```
app-task-manager/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   └── Layout.jsx
│   ├── context/
│   │   └── AppContext.jsx
│   ├── pages/
│   │   ├── Apps.jsx
│   │   ├── AppDetail.jsx
│   │   └── Dashboard.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## 🏃 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
npm run preview
```

## 🎨 Screenshots

- **Dashboard**: Overview of all apps and tasks with progress stats
- **My Apps**: Grid view of all created apps
- **App Detail**: Manage tasks within a specific app

## 📝 License

MIT License
