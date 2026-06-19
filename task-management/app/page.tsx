"use client";

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'inprogress' | 'done';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  createdAt: number;
  assignedTo: string;
}
import { useState, useEffect } from "react";

import { db, auth, googleProvider } from "./firebase";
import { onAuthStateChanged, signInWithPopup, signOut, User, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  onSnapshot,
  query,
  where
} from "firebase/firestore";




interface UserProfile {
  uid: string;
  email: string;
  displayName?: string; 
  role: 'admin' | 'employee';
}

export default function Page() {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [authError, setAuthError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState<Partial<Task> | null>(null);

  useEffect(() => {
    console.log('Auth useEffect running');
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      console.log('onAuthStateChanged fired', currentUser);
      setUser(currentUser);
      try {
        if (currentUser) {
          // Fetch user profile from Firestore
          const userRef = doc(db, "users", currentUser.uid);
          const snap = await getDoc(userRef);
          if (snap.exists()) {
            setUserProfile(snap.data());
            console.log('User profile loaded from Firestore:', snap.data());
          } else {
            // Create user profile in Firestore if not found
            const isAdmin = currentUser.email === "jonrubia.a62242046@umak.edu.ph";
            const newProfile = {
              uid: currentUser.uid,
              email: currentUser.email || '',
              displayName: currentUser.displayName || '',
              role: isAdmin ? 'admin' : 'employee',
            };
            await setDoc(userRef, newProfile);
            setUserProfile(newProfile);
            console.log('User profile created in Firestore:', newProfile);
          }
        } else {
          setUserProfile(null);
          console.log('No user logged in');
        }
      } catch (err) {
        console.error('Error in onAuthStateChanged:', err);
      }
      setLoading(false);
      console.log('Loading set to false');
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (userProfile && user) {
      const tasksRef = collection(db, "tasks");
      // Listen to all tasks in Firestore
      const unsubscribe = onSnapshot(tasksRef, (snapshot) => {
        const loadedTasks: Task[] = [];
        snapshot.forEach(docSnap => {
          loadedTasks.push({ id: docSnap.id, ...docSnap.data() } as Task);
        });
        setTasks(loadedTasks);
      });
      return () => unsubscribe();
    } else {
      setTasks([]);
    }
  }, [userProfile, user]);

  const openAddTaskModal = () => {
    setCurrentTask({
      title: '',
      description: '',
      priority: 'medium',
      status: 'todo',
      dueDate: new Date().toISOString().split('T')[0],
      assignedTo: '',
    });
    setIsModalOpen(true);
  };

  const openEditTaskModal = (task: Task) => {
    setCurrentTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = async () => {
    if (!currentTask || !userProfile || !user || !currentTask.title) return;

    if (userProfile.role !== 'admin') return; // Only admin can add/edit

    if (currentTask.id) { // Editing
      const { id, ...taskData } = currentTask;
      const taskRef = doc(db, "tasks", id!);
      await updateDoc(taskRef, taskData);
    } else { // Adding
      const { id, ...taskData } = currentTask;
      const newTask = {
        ...taskData,
        createdAt: Date.now(),
      };
      await addDoc(collection(db, "tasks"), newTask);
    }
    setIsModalOpen(false);
    setCurrentTask(null);
  };

  const updateStatus = async (id: string, status: Task['status'], assignedTo: string) => {
    if (!userProfile || !user) return;
    // Only employee assigned to the task or admin can update
    if (userProfile.role === 'admin' || user.uid === assignedTo) {
      const taskRef = doc(db, "tasks", id);
      await updateDoc(taskRef, { status });
    }
  };

  const deleteTask = async (id: string, assignedTo: string) => {
    if (!userProfile || userProfile.role !== 'admin') return;
    const taskRef = doc(db, "tasks", id);
    await deleteDoc(taskRef);
  };

  const overview = {
    todo: tasks.filter(t => t.status === 'todo').length,
    inprogress: tasks.filter(t => t.status === 'inprogress').length,
    done: tasks.filter(t => t.status === 'done').length,
  };

  const handleLogin = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err: any) {
      setAuthError(err.message.replace("Firebase: ", ""));
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  if (loading) return <div className="loading">Loading...</div>;

  if (!user) {
    return (
      <div className="login-container">
        <div className="login-card">
           <img 
        src="/inspirelogo5.png"   // 🔁 replace with your logo path
        alt="Logo"
        style={{ width: "220px", height: "auto" }}
      />
          <h2 className="login-title">{isSignUp ? "Create Account" : "Welcome Back"}</h2>
          
          <p className="login-subtitle">{isSignUp ? "Sign up to manage your tasks" : "Sign in to continue"}</p>
          
          <form onSubmit={handleEmailAuth} className="login-form">
            <div className="form-group">
              <input type="email" placeholder="Email" className="form-input" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="form-group">
              <input type="password" placeholder="Password" className="form-input" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            {authError && <p className="error-message">{authError}</p>}
            <button type="submit" className="submit-btn">{isSignUp ? "Sign Up" : "Sign In"}</button>
          </form>

          <div className="divider"><span>OR</span></div>

          <button onClick={handleLogin} className="google-btn">
            Sign in with Google
          </button>

          <p className="toggle-auth">
            {isSignUp ? "Already have an account?" : "Don't have an account?"} 
            <button onClick={() => setIsSignUp(!isSignUp)} className="toggle-btn">
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>
    );
  }


  return (
    <div className="container" style={{ background: 'linear-gradient(120deg, #f8fafc 0%, #e0e7ef 100%)', minHeight: '100vh', padding: 0 }}>
      <div style={{ maxWidth: 900, margin: '40px auto', background: '#fff', borderRadius: 18, boxShadow: '0 8px 32px rgba(0,0,0,0.10)', padding: 36 }}>
        <div className="user-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <span style={{ fontWeight: 600, fontSize: 18 }}>Welcome, {user.displayName || user.email} <span style={{ color: '#6366f1', fontWeight: 500 }}>({userProfile?.role})</span></span>
          <button onClick={handleLogout} className="logout-btn">Sign Out</button>
        </div>

        <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 18, color: '#222' }}>My Tasks</h1>

        <div className="overview-box" style={{ marginBottom: 36 }}>
          <div className="card todo" style={{ background: '#3b82f6', borderRadius: 12 }}>
            <h3>To Do</h3>
            <p>{overview.todo}</p>
          </div>
          <div className="card inprogress" style={{ background: '#f97316', borderRadius: 12 }}>
            <h3>In Progress</h3>
            <p>{overview.inprogress}</p>
          </div>
          <div className="card done" style={{ background: '#10b981', borderRadius: 12 }}>
            <h3>Done</h3>
            <p>{overview.done}</p>
          </div>
        </div>

        {userProfile?.role === 'admin' && (
          <div className="input-group" style={{ marginBottom: 24 }}>
            <button onClick={openAddTaskModal} className="add-task-btn" style={{ fontWeight: 600, fontSize: 16 }}>Add New Task</button>
          </div>
        )}

        <div className="kanban-board">
          <div className="kanban-column">
            <div className="kanban-column-title" style={{ color: '#3b82f6' }}>To Do</div>
            <ul className="task-list">
              {tasks.filter(t => t.status === 'todo').map(task => (
                <li key={task.id} className={`task-item ${task.status}`} style={{ borderLeft: '5px solid #3b82f6' }}>
                  <div className="task-header">
                    <span className="task-text">{task.title}</span>
                    <span className={`status-badge ${task.status}`}>{task.status}</span>
                  </div>
                  <p className="task-description">{task.description}</p>
                  <div className="task-footer">
                    <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
                    <span className="due-date">Due: {task.dueDate}</span>
                    <span className="assigned-to">Assigned to: {task.assignedTo}</span>
                  </div>
                  <div className="task-actions">
                    {userProfile?.role === 'admin' && (
                      <>
                        <button className="edit" onClick={() => openEditTaskModal(task)}>Edit</button>
                        <button className="delete" onClick={() => deleteTask(task.id, task.assignedTo)}>Delete</button>
                      </>
                    )}
                    {userProfile?.role === 'employee' && user?.uid === task.assignedTo && (
                      <select
                        className="modal-select"
                        value={task.status}
                        onChange={e => updateStatus(task.id, e.target.value as Task['status'], task.assignedTo)}
                      >
                        <option value="todo">To Do</option>
                        <option value="inprogress">In Progress</option>
                        <option value="done">Done</option>
                      </select>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="kanban-column">
            <div className="kanban-column-title" style={{ color: '#f97316' }}>In Progress</div>
            <ul className="task-list">
              {tasks.filter(t => t.status === 'inprogress').map(task => (
                <li key={task.id} className={`task-item ${task.status}`} style={{ borderLeft: '5px solid #f97316' }}>
                  <div className="task-header">
                    <span className="task-text">{task.title}</span>
                    <span className={`status-badge ${task.status}`}>{task.status}</span>
                  </div>
                  <p className="task-description">{task.description}</p>
                  <div className="task-footer">
                    <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
                    <span className="due-date">Due: {task.dueDate}</span>
                    <span className="assigned-to">Assigned to: {task.assignedTo}</span>
                  </div>
                  <div className="task-actions">
                    {userProfile?.role === 'admin' && (
                      <>
                        <button className="edit" onClick={() => openEditTaskModal(task)}>Edit</button>
                        <button className="delete" onClick={() => deleteTask(task.id, task.assignedTo)}>Delete</button>
                      </>
                    )}
                    {userProfile?.role === 'employee' && user?.uid === task.assignedTo && (
                      <select
                        className="modal-select"
                        value={task.status}
                        onChange={e => updateStatus(task.id, e.target.value as Task['status'], task.assignedTo)}
                      >
                        <option value="todo">To Do</option>
                        <option value="inprogress">In Progress</option>
                        <option value="done">Done</option>
                      </select>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="kanban-column">
            <div className="kanban-column-title" style={{ color: '#10b981' }}>Done</div>
            <ul className="task-list">
              {tasks.filter(t => t.status === 'done').map(task => (
                <li key={task.id} className={`task-item ${task.status}`} style={{ borderLeft: '5px solid #10b981' }}>
                  <div className="task-header">
                    <span className="task-text">{task.title}</span>
                    <span className={`status-badge ${task.status}`}>{task.status}</span>
                  </div>
                  <p className="task-description">{task.description}</p>
                  <div className="task-footer">
                    <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
                    <span className="due-date">Due: {task.dueDate}</span>
                    <span className="assigned-to">Assigned to: {task.assignedTo}</span>
                  </div>
                  <div className="task-actions">
                    {userProfile?.role === 'admin' && (
                      <>
                        <button className="edit" onClick={() => openEditTaskModal(task)}>Edit</button>
                        <button className="delete" onClick={() => deleteTask(task.id, task.assignedTo)}>Delete</button>
                      </>
                    )}
                    {userProfile?.role === 'employee' && user?.uid === task.assignedTo && (
                      <select
                        className="modal-select"
                        value={task.status}
                        onChange={e => updateStatus(task.id, e.target.value as Task['status'], task.assignedTo)}
                      >
                        <option value="todo">To Do</option>
                        <option value="inprogress">In Progress</option>
                        <option value="done">Done</option>
                      </select>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {isModalOpen && currentTask && userProfile?.role === 'admin' && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <h2>{currentTask.id ? 'Edit Task' : 'Add New Task'}</h2>
            <input
                className="modal-input"
                placeholder="Title"
                value={currentTask.title || ''}
                onChange={e => setCurrentTask(prev => ({ ...prev, title: e.target.value }))}
            />
            <textarea
                className="modal-textarea"
                placeholder="Description"
                value={currentTask.description || ''}
                onChange={e => setCurrentTask(prev => ({ ...prev, description: e.target.value }))}
            />
            <div className="modal-row">
              <label>Due Date:</label>
              <input
                  type="date"
                  className="modal-input"
                  value={currentTask.dueDate || ''}
                  onChange={e => setCurrentTask(prev => ({ ...prev, dueDate: e.target.value }))}
              />
            </div>
            <div className="modal-row">
              <label>Priority:</label>
              <select
                  className="modal-select"
                  value={currentTask.priority || 'medium'}
                  onChange={e => setCurrentTask(prev => ({ ...prev, priority: e.target.value as Task['priority'] }))}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="modal-row">
              <label>Status:</label>
              <select
                  className="modal-select"
                  value={currentTask.status || 'todo'}
                  onChange={e => setCurrentTask(prev => ({ ...prev, status: e.target.value as Task['status'] }))}
              >
                <option value="todo">To Do</option>
                <option value="inprogress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div className="modal-row">
              <label>Assign To (User ID):</label>
              <input
                className="modal-input"
                placeholder="Employee User ID"
                value={currentTask.assignedTo || ''}
                onChange={e => setCurrentTask(prev => ({ ...prev, assignedTo: e.target.value }))}
              />
            </div>
            <div className="modal-actions">
              <button onClick={() => setIsModalOpen(false)} className="btn-cancel">Cancel</button>
              <button onClick={handleSaveTask} className="btn-save">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
