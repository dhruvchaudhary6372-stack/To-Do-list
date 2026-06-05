Candidate Name: DHRUV CHAUDHARY

Selected For: Python Programming

Organization: Codtech IT Solutions Private Limited

Duration: 6 Weeks

Internship Period: 26 May 2026 - 07 July 2026

Intern ID: CITS2592

To-Do List

> A futuristic, space-themed desktop task manager built with Python & Tkinter.

![Python](https://img.shields.io/badge/Python-3.x-blue?logo=python&logoColor=white)
![Tkinter](https://img.shields.io/badge/GUI-Tkinter-orange)
![License](https://img.shields.io/badge/License-MIT-green)
![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)

---

## 🌌 Project Description

** To-Do List** is a production-quality desktop application that combines powerful task management features with a stunning futuristic space-inspired user interface. Built entirely with Python's standard library, it features an animated star-field background simulating zero-gravity, neon-cyan accents, floating task cards, and a professional dashboard layout.

The application follows clean architecture principles with a modular codebase separated into **Storage**, **Task Manager**, and **UI** layers — making it easy to maintain, extend, and test.

---

## ✨ Features

### Core Functionality
| Feature | Description |
|---------|-------------|
| ➕ **Add Tasks** | Create new tasks with title, priority, category, and due date |
| ✏️ **Edit Tasks** | Modify any task field via a dedicated edit dialog |
| 🗑️ **Delete Tasks** | Remove tasks with a confirmation dialog |
| ✅ **Complete Tasks** | Mark tasks as completed with a single click |
| ↩️ **Undo Completion** | Reactivate completed tasks |
| 🔍 **Search Tasks** | Real-time search filtering as you type |
| 🧹 **Clear All** | Remove all tasks at once (with confirmation) |
| 📊 **Task Counter** | Live total, active, and completed task counts |
| 📈 **Progress Bar** | Real-time completion percentage with animated progress bar |

### Advanced Features
| Feature | Description |
|---------|-------------|
| 🔥⚡🍃 **Priority System** | High / Medium / Low priorities with colour-coded badges |
| 📅 **Due Dates** | Date picker with overdue highlighting |
| 📂 **Categories** | Personal, Study, Work, Health + custom categories |
| 💾 **Persistent Storage** | Tasks saved automatically in JSON format |
| 🔄 **Auto-Load** | Saved tasks load automatically on startup |
| 🌙 **Dark Space Theme** | Full dark-mode cosmic UI |
| 📜 **Scrollable Panel** | Smooth scrolling for large task lists |
| 🕐 **Live Clock** | Real-time clock in the status bar |
| ⚠️ **Validation** | Input validation and error handling throughout |
| 💬 **Confirmation Dialogs** | Safety dialogs before destructive actions |

### 🌠 Anti-Gravity Effects
- **Animated Star Field** — Canvas background with 120+ stars drifting upward
- **Neon Cyan Accents** — Glowing primary colour throughout the UI
- **Floating Task Cards** — Cards with hover effects and priority indicators
- **Dark Cosmic Background** — Deep space colour palette (`#0D1117`)
- **Space-Themed Icons** — Rockets 🚀, planets 🪐, satellites 🛸, comets ☄️

---

## 📸 Screenshots

> _Run the application to experience the animated star-field and interactive UI._

| Dashboard View | Task Cards |
|:-:|:-:|
| Sidebar with live stats, categories, and progress bar | Colour-coded priority cards with hover effects |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Python 3.x** | Core programming language |
| **Tkinter** | GUI framework |
| **ttk** | Themed widgets |
| **JSON** | Persistent data storage |
| **datetime** | Date handling and timestamps |
| **uuid** | Unique task identifiers |
| **os** | File system operations |

---

## 📁 Project Structure

```
AntiGravityTodo/
│
├── main.py                 # Application entry point
├── requirements.txt        # Dependencies (stdlib only)
├── README.md               # Project documentation
├── LICENSE                  # MIT License
├── .gitignore              # Git ignore rules
│
├── data/
│   └── tasks.json          # Persistent task storage
│
├── assets/
│   ├── icons/              # (Reserved for custom icons)
│   └── images/             # (Reserved for custom images)
│
├── screenshots/
│   └── (app screenshots)
│
└── modules/
    ├── __init__.py          # Package initialiser
    ├── storage.py           # JSON persistence layer
    ├── task_manager.py      # Business logic & CRUD
    └── ui.py                # Tkinter GUI (themed)
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Python 3.10+** (Tkinter is included with standard Python installations)

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/anti-gravity-todo-tkinter.git
   cd anti-gravity-todo-tkinter
   ```

2. **Verify Python & Tkinter**
   ```bash
   python --version          # Should be 3.10+
   python -c "import tkinter; print('Tkinter OK')"
   ```

3. **Run the application**
   ```bash
   python main.py
   ```

> **Note:** No `pip install` is required — the project uses only the Python standard library.

---

## 📖 Usage Instructions

### Adding a Task
1. Type a task title in the **"New Task"** input field.
2. Select a **Priority** (High / Medium / Low).
3. Choose a **Category** (Personal, Study, Work, Health, or custom).
4. Optionally enter a **Due Date** in `YYYY-MM-DD` format.
5. Click **🚀 Add Task** or press **Enter**.

### Editing a Task
- Click the **✏️** button on any task card to open the edit dialog.

### Completing / Undoing a Task
- Click the **circle (○)** on the left of a task card to mark it complete.
- Click the **↩️** button on a completed task to reactivate it.

### Deleting a Task
- Click the **🗑️** button — a confirmation dialog will appear.

### Filtering Tasks
- Use the **sidebar category buttons** to filter by category.
- Type in the **search bar** (top-right) for real-time title search.

### Custom Categories
- Type a category name in the sidebar input and click **+** to add it.

---

## 🎨 Colour Palette

| Element | Colour | Hex Code |
|---------|--------|----------|
| Background | Deep Space | `#0D1117` |
| Card | Dark Panel | `#161B22` |
| Primary Accent | Neon Cyan | `#00FFFF` |
| Success | Emerald | `#00FF7F` |
| Danger | Red Alert | `#FF4D4D` |
| Warning | Gold | `#FFD700` |
| Text | White | `#FFFFFF` |
| Dim Text | Grey | `#8B949E` |

---

## 🔮 Future Enhancements

- [ ] Drag-and-drop task reordering
- [ ] Subtasks / checklist items within tasks
- [ ] Task reminders and notifications
- [ ] Data export (CSV / PDF)
- [ ] Multiple task lists / projects
- [ ] Cloud sync support
- [ ] Sound effects on task completion
- [ ] Customisable themes
- [ ] Keyboard shortcuts panel
- [ ] Task analytics dashboard with charts

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 👨‍🚀 Author

**Anti-Gravity Team**

> *"Tasks don't weigh you down when they're in zero gravity."* 🚀

---

<p align="center">
  Made with ❤️ and Python &nbsp;|&nbsp; ⭐ Star this repo if you found it useful!
</p>
