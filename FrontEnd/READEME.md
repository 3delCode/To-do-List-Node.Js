# ✅ Task Manager App

A full-stack task management application built with **React** and **Node.js**. Manage your daily tasks with a beautiful and intuitive interface.

![Task Manager App](https://via.placeholder.com/800x400.png?text=Task+Manager+App)

---

## 🚀 **Live Demo**

- **Frontend:** `http://localhost:5173`
- **Backend API:** `http://localhost:5000`

---

## 📋 **Features**

### Core Features
- ✅ **Add new tasks** with title
- 📋 **View all tasks** in a beautiful list
- 🔄 **Toggle task status** (Completed / Pending)
- 🗑️ **Delete tasks** with confirmation
- 📊 **Real-time statistics** (total, completed, pending)

### Additional Features
- 🎨 **Modern & Responsive UI** with gradient backgrounds
- ⚡ **Fast development** with Vite
- 🎯 **SweetAlert2** for beautiful confirmations and notifications
- 📱 **Mobile-friendly design**
- 🎭 **Smooth animations** and transitions
- 🔍 **Error handling** with user-friendly messages
- 📡 **RESTful API** integration

---

## 🛠️ **Technologies Used**

### **Frontend**
| Technology | Purpose |
|------------|---------|
| **React 18** | UI library for building components |
| **Vite** | Build tool and development server |
| **Axios** | HTTP client for API requests |
| **React Icons** | Beautiful icons for the UI |
| **SweetAlert2** | Custom alerts and confirmations |
| **CSS3** | Styling with modern features (Flexbox, Grid, Animations) |

### **Backend**
| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime |
| **Express.js** | Web framework for REST API |
| **MySQL2** | MySQL database driver |
| **dotenv** | Environment variables management |
| **CORS** | Cross-Origin Resource Sharing |

### **Database**
| Technology | Purpose |
|------------|---------|
| **MySQL** | Relational database for storing tasks |

### **Development Tools**
| Tool | Purpose |
|------|---------|
| **Nodemon** | Auto-restart server during development |
| **Git** | Version control |

---

## 📁 **Project Structure**

```
task-manager-app/
│
├── client/                    # Frontend (React + Vite)
│   ├── public/                
│   ├── src/
│   │   ├── assets/            # Images and static files
│   │   ├── components/        # React components
│   │   │   ├── Header.jsx     # App header with stats
│   │   │   ├── TaskForm.jsx   # Add new task form
│   │   │   ├── TaskList.jsx   # List of tasks
│   │   │   ├── TaskItem.jsx   # Single task item
│   │   │   └── Stats.jsx      # Task statistics
│   │   ├── services/          
│   │   │   └── api.js         # API service layer
│   │   ├── App.jsx            # Main app component
│   │   ├── App.css            # App styles
│   │   ├── main.jsx           # Entry point
│   │   └── index.css          # Global styles
│   ├── index.html             
│   └── package.json           
│
├── server/                     # Backend (Node.js + Express)
│   ├── config/
│   │   └── db.js              # Database configuration
│   ├── controllers/
│   │   └── taskController.js  # Business logic
│   ├── models/
│   │   └── taskModel.js       # Database operations
│   ├── routes/
│   │   └── taskRoutes.js      # API routes
│   ├── middleware/
│   │   └── errorHandler.js    # Error handling middleware
│   ├── utils/
│   │   ├── tablePrinter.js    # Console table formatter
│   │   └── validation.js      # Input validation
│   ├── .env                    # Environment variables
│   ├── server.js               # Main server file
│   └── package.json           
│
├── database.sql                # Database schema
└── README.md                   # Project documentation
```

---

## 🚦 **API Endpoints**

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a single task |
| GET | `/api/tasks/status/:status` | Get tasks by status |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update task status |
| DELETE | `/api/tasks/:id` | Delete a task |

---

## 💻 **Installation & Setup**

### **Prerequisites**
- Node.js (v18 or higher)
- MySQL (v8 or higher)
- npm or yarn

### **Step 1: Clone the Repository**
```bash
git clone https://github.com/yourusername/task-manager-app.git
cd task-manager-app
```

### **Step 2: Setup Database**
1. Open MySQL
2. Run the database script:
```bash
mysql -u root -p < database.sql
```

### **Step 3: Setup Backend**
```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your database credentials
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=yourpassword
# DB_NAME=task_manager_db
```

### **Step 4: Setup Frontend**
```bash
# Navigate to client directory
cd ../client

# Install dependencies
npm install
```

### **Step 5: Run the Application**

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
# Frontend runs on http://localhost:5173
```

---

## 🎯 **How to Use**

1. **Add a Task**: Type a task title in the input field and click "Add Task"
2. **Complete a Task**: Click the checkmark button (✓) on any task
3. **Undo Complete**: Click the undo button (↺) on completed tasks
4. **Delete a Task**: Click the trash button (🗑️) and confirm
5. **View Statistics**: Check the stats section to see your progress

---

## 📸 **Screenshots**

### Main Interface
```
┌─────────────────────────────────────────────┐
│  📋 Task Manager                            │
│  Total: 5  |  Completed: 2  |  Pending: 3  │
├─────────────────────────────────────────────┤
│  [ Enter task... ]        ➕ Add Task       │
├─────────────────────────────────────────────┤
│  • Study JavaScript                         │
│    ✓ Completed  [↺] [🗑️]                    │
│  • Build API                                │
│    ○ Pending    [✓] [🗑️]                    │
│  • Design UI                                │
│    ○ Pending    [✓] [🗑️]                    │
└─────────────────────────────────────────────┘
```

### Terminal Output (Backend)
```
🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 
    ╔════════════════════════════════╗
    ║  TASK MANAGER SERVER IS RUNNING║
    ╚════════════════════════════════╝
    📡 Server: http://localhost:5000
    💾 Database: ✅ Connected
🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 
```

---

## 🧪 **Testing the API**

You can test the API using **Postman** or **curl**:

```bash
# Get all tasks
curl http://localhost:5000/api/tasks

# Create a new task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"New Task"}'

# Update task status
curl -X PUT http://localhost:5000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"completed"}'

# Delete a task
curl -X DELETE http://localhost:5000/api/tasks/1
```

---

## 🎨 **Color Palette**

| Color | Usage |
|-------|-------|
| `#667eea` | Primary buttons, accents |
| `#764ba2` | Gradients, hover states |
| `#48bb78` | Completed tasks, success |
| `#ed8936` | Pending tasks, warnings |
| `#f56565` | Delete actions, errors |

---

## 🤝 **Contributing**

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 🙏 **Acknowledgments**

- React Team for amazing library
- Express.js for simple backend framework
- Vite for fast development experience
- All open-source contributors

---

## 📞 **Contact**

For any questions or feedback, please reach out:
- Email: 3delabdelhalim25@gmail.com
- GitHub Issues: [Create an issue](https://github.com/yourusername/task-manager-app/issues)

---

**Made with ❤️ by 3del Abdel Halim**