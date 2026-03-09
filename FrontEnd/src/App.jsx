// src/App.jsx
import React, { useState, useEffect } from "react";
import { taskService } from "./services/api";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Stats from "./components/Stats";
import { FaExclamationTriangle, FaWifi, FaServer } from "react-icons/fa";
import Swal from "sweetalert2";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [errorType, setErrorType] = useState(null); // 'network', 'server', 'validation', 'unknown'

  // Fetch tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // دالة معالجة الأخطاء المركزية
  const handleError = (error, customMessage = null) => {
    console.error("Error details:", error);

    let errorMessage = customMessage || "An unexpected error occurred";
    let errorType = "unknown";
    let errorIcon = "error";

    // تحليل نوع الخطأ
    if (
      error.code === "ERR_NETWORK" ||
      error.message?.includes("Network Error")
    ) {
      errorType = "network";
      errorMessage =
        "Cannot connect to server. Please check if the backend is running.";
      errorIcon = "warning";
    } else if (error.response) {
      // خطأ من السيرفر (4xx, 5xx)
      const status = error.response.status;
      const serverMessage =
        error.response.data?.message || error.response.statusText;

      if (status >= 500) {
        errorType = "server";
        errorMessage = `Server error (${status}): ${serverMessage}. Please try again later.`;
        errorIcon = "error";
      } else if (status === 404) {
        errorType = "notFound";
        errorMessage = `Resource not found (404): ${serverMessage}`;
        errorIcon = "warning";
      } else if (status === 400) {
        errorType = "validation";
        errorMessage = serverMessage || "Invalid data provided";
        errorIcon = "warning";
      } else if (status === 401 || status === 403) {
        errorType = "auth";
        errorMessage = `Authentication error (${status}): ${serverMessage}`;
        errorIcon = "error";
      }
    } else if (error.message?.includes("timeout")) {
      errorType = "timeout";
      errorMessage = "Request timeout. Server is taking too long to respond.";
      errorIcon = "warning";
    }

    // تحديث حالة الخطأ
    setError(errorMessage);
    setErrorType(errorType);

    // عرض SweetAlert
    Swal.fire({
      icon: errorIcon,
      title: getErrorTitle(errorType),
      text: errorMessage,
      confirmButtonColor: getErrorColor(errorType),
      background: "#fff",
      backdrop: `rgba(0,0,0,0.6)`,
      confirmButtonText: "Got it",
      showClass: {
        popup: "animate__animated animate__fadeInDown",
      },
      hideClass: {
        popup: "animate__animated animate__fadeOutUp",
      },
    });
  };

  // الحصول على عنوان الخطأ حسب النوع
  const getErrorTitle = (type) => {
    const titles = {
      network: "📡 Network Error",
      server: "🔧 Server Error",
      validation: "⚠️ Validation Error",
      auth: "🔒 Authentication Error",
      notFound: "🔍 Not Found",
      timeout: "⏰ Timeout Error",
      unknown: "❌ Error",
    };
    return titles[type] || titles.unknown;
  };

  // الحصول على لون الخطأ حسب النوع
  const getErrorColor = (type) => {
    const colors = {
      network: "#ed8936",
      server: "#f56565",
      validation: "#ecc94b",
      auth: "#9f7aea",
      notFound: "#718096",
      timeout: "#ed8936",
      unknown: "#f56565",
    };
    return colors[type] || colors.unknown;
  };

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      setErrorType(null);

      const response = await taskService.getAllTasks();
      setTasks(response.data);
    } catch (err) {
      handleError(err, "Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (title) => {
    try {
      setError(null);
      setErrorType(null);

      const response = await taskService.createTask(title);
      setTasks([response.data, ...tasks]);

      // SweetAlert للنجاح
      Swal.fire({
        icon: "success",
        title: "Task Added!",
        text: `"${title}" has been added successfully`,
        timer: 2000,
        showConfirmButton: false,
        position: "top-end",
        toast: true,
        background: "#fff",
        timerProgressBar: true,
      });
    } catch (err) {
      handleError(err, "Failed to add task");
    }
  };

  const handleToggleStatus = async (id, newStatus) => {
    try {
      setError(null);
      setErrorType(null);

      const response = await taskService.updateTaskStatus(id, newStatus);
      setTasks(tasks.map((task) => (task.id === id ? response.data : task)));

      const statusText = newStatus === "completed" ? "Completed" : "Pending";

      Swal.fire({
        icon: "success",
        title: "Status Updated",
        text: `Task marked as ${statusText}`,
        timer: 1500,
        showConfirmButton: false,
        position: "top-end",
        toast: true,
        background: "#fff",
        timerProgressBar: true,
      });
    } catch (err) {
      handleError(err, "Failed to update task status");
    }
  };

  const handleDeleteTask = async (id) => {
    // SweetAlert للتأكيد قبل الحذف
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#f56565",
      cancelButtonColor: "#718096",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
      background: "#fff",
      backdrop: `rgba(0,0,0,0.6)`,
      showClass: {
        popup: "animate__animated animate__fadeInDown",
      },
    });

    if (result.isConfirmed) {
      try {
        setError(null);
        setErrorType(null);

        await taskService.deleteTask(id);
        setTasks(tasks.filter((task) => task.id !== id));

        Swal.fire({
          icon: "success",
          title: "Deleted!",
          text: "Task has been deleted successfully.",
          timer: 2000,
          showConfirmButton: false,
          position: "top-end",
          toast: true,
          background: "#fff",
          timerProgressBar: true,
        });
      } catch (err) {
        handleError(err, "Failed to delete task");
      }
    }
  };

  // دالة إعادة المحاولة
  const handleRetry = () => {
    if (
      errorType === "network" ||
      errorType === "server" ||
      errorType === "timeout"
    ) {
      fetchTasks();
    }
  };

  // Calculate stats
  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === "completed").length,
    pending: tasks.filter((t) => t.status === "pending").length,
  };

  // عرض خطأ مخصص في الواجهة
  const renderErrorDisplay = () => {
    if (!error) return null;

    const errorIcons = {
      network: <FaWifi className="error-icon" />,
      server: <FaServer className="error-icon" />,
      default: <FaExclamationTriangle className="error-icon" />,
    };

    const icon = errorIcons[errorType] || errorIcons.default;

    return (
      <div className={`error-container ${errorType}`}>
        <div className="error-content">
          {icon}
          <div className="error-text">
            <h4>{getErrorTitle(errorType)}</h4>
            <p>{error}</p>
          </div>
        </div>
        {(errorType === "network" ||
          errorType === "server" ||
          errorType === "timeout") && (
          <button onClick={handleRetry} className="retry-button">
            Try Again
          </button>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="app">
        <div className="container">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading your tasks...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="container">
        <Header stats={stats} />

        {renderErrorDisplay()}

        <TaskForm onAddTask={handleAddTask} />

        <TaskList
          tasks={tasks}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDeleteTask}
        />

        {tasks.length > 0 && <Stats tasks={tasks} />}
      </div>
    </div>
  );
}

export default App;
