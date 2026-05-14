// CI/CD Role: Implements client interfaces interacting with backend API microservices tested via PR preview workflows.
import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { PlusCircle, Trash2, Edit2, CheckCircle2, Circle, Clock, AlertCircle } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/tasks';

export default function App() {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editStatus, setEditStatus] = useState('pending');
  const [errorMessage, setErrorMessage] = useState('');

  // Fetch Tasks
  const { data, isLoading, isError } = useQuery({
    queryKey: ['tasks'],
    queryFn: async () => {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) throw new Error('Network response was not ok');
      return response.json();
    },
  });

  // Create Task Mutation
  const createMutation = useMutation({
    mutationFn: async (newTask) => {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.errors?.[0]?.msg || result.message || 'Failed to create task');
      }
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      setTitle('');
      setDescription('');
      setErrorMessage('');
    },
    onError: (error) => {
      setErrorMessage(error.message);
    },
  });

  // Update Task Mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, updatedData }) => {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.errors?.[0]?.msg || result.message || 'Failed to update task');
      }
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      setEditingId(null);
      setErrorMessage('');
    },
    onError: (error) => {
      setErrorMessage(error.message);
    },
  });

  // Delete Task Mutation
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete task');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMessage('Task title is required');
      return;
    }
    createMutation.mutate({ title, description });
  };

  const handleStartEdit = (task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setEditStatus(task.status);
    setErrorMessage('');
  };

  const handleSaveEdit = (id) => {
    if (!editTitle.trim()) {
      setErrorMessage('Task title cannot be empty');
      return;
    }
    updateMutation.mutate({
      id,
      updatedData: { title: editTitle, description: editDescription, status: editStatus },
    });
  };

  const handleToggleStatus = (task) => {
    const nextStatusMap = {
      pending: 'in-progress',
      'in-progress': 'completed',
      completed: 'pending',
    };
    updateMutation.mutate({
      id: task._id,
      updatedData: { title: task.title, description: task.description, status: nextStatusMap[task.status] },
    });
  };

  const tasks = data?.data || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 p-4 sm:p-6 md:p-12 text-slate-100">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header Section */}
        <header className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold tracking-wider uppercase mb-2">
            <span className="flex h-2 w-2 rounded-full bg-sky-500 animate-pulse" /> CI/CD Actions Demonstration
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-teal-300 to-white">
            Premium Task Controller
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            Production-ready task management micro-application orchestrated for comprehensive integration testing and continuous deployment workflows.
          </p>
        </header>

        {/* Global Error Notice */}
        {errorMessage && (
          <div className="glass-panel p-4 rounded-xl flex items-center gap-3 bg-rose-500/10 border-rose-500/20 text-rose-300 animate-fade-in">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-400" />
            <p className="text-sm font-medium">{errorMessage}</p>
          </div>
        )}

        {/* Task Creation Inline Form */}
        <div className="glass-panel p-5 sm:p-6 rounded-2xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-sky-500 to-teal-400" />
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-sky-400" /> Create New Task
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-1">
                <input
                  type="text"
                  placeholder="Task Title *"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/60 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 text-white placeholder-slate-500 transition-all text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <input
                  type="text"
                  placeholder="Optional Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/60 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 text-white placeholder-slate-500 transition-all text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={createMutation.isPending}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 text-white font-semibold text-sm hover:from-sky-400 hover:to-teal-400 focus:ring-2 focus:ring-sky-500/20 active:scale-[0.98] transition-all shadow-lg shadow-sky-500/10 disabled:opacity-50 disabled:pointer-events-none flex items-center gap-2"
              >
                {createMutation.isPending ? 'Deploying...' : 'Add Task'}
              </button>
            </div>
          </form>
        </div>

        {/* Task List Section */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 px-1">Active Pipeline Tasks</h3>
          {isLoading ? (
            <div className="glass-panel p-12 rounded-2xl text-center space-y-3">
              <div className="w-8 h-8 border-2 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-sm text-slate-400">Loading task manifests from microservice cluster...</p>
            </div>
          ) : isError ? (
            <div className="glass-panel p-8 rounded-2xl text-center border-rose-500/20 text-rose-300">
              <p className="text-sm">Unable to connect to backend REST API microservice.</p>
              <p className="text-xs text-slate-500 mt-1">Please ensure Docker cluster or API dependencies are successfully running.</p>
            </div>
          ) : tasks.length === 0 ? (
            <div className="glass-panel p-12 rounded-2xl text-center text-slate-500 border-dashed border-slate-800">
              <p className="text-sm">No operational tasks currently available.</p>
              <p className="text-xs text-slate-600 mt-1">Use the panel above to scaffold an integration record.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {tasks.map((task) => {
                const isEditing = editingId === task._id;
                return (
                  <div
                    key={task._id}
                    className="glass-panel p-4 sm:p-5 rounded-2xl transition-all duration-200 hover:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                  >
                    {isEditing ? (
                      /* Inline Editing View */
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white focus:border-sky-500 focus:outline-none"
                          placeholder="Task Title"
                        />
                        <input
                          type="text"
                          value={editDescription}
                          onChange={(e) => setEditDescription(e.target.value)}
                          className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white focus:border-sky-500 focus:outline-none"
                          placeholder="Description"
                        />
                        <select
                          value={editStatus}
                          onChange={(e) => setEditStatus(e.target.value)}
                          className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-sky-400 focus:border-sky-500 focus:outline-none"
                        >
                          <option value="pending">Pending</option>
                          <option value="in-progress">In Progress</option>
                          <option value="completed">Completed</option>
                        </select>
                      </div>
                    ) : (
                      /* Standard Read View */
                      <div className="flex items-start gap-3.5 flex-1 min-w-0">
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(task)}
                          title="Click to cycle status"
                          className="mt-1 flex-shrink-0 transition-transform active:scale-95"
                        >
                          {task.status === 'completed' ? (
                            <CheckCircle2 className="w-5 h-5 text-teal-400" />
                          ) : task.status === 'in-progress' ? (
                            <Clock className="w-5 h-5 text-amber-400 animate-spin-slow" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-500 hover:text-sky-400 transition-colors" />
                          )}
                        </button>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <h4 className={`text-sm font-semibold truncate ${task.status === 'completed' ? 'line-through text-slate-500' : 'text-slate-100'}`}>
                              {task.title}
                            </h4>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                                task.status === 'completed'
                                  ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20'
                                  : task.status === 'in-progress'
                                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                  : 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                              }`}
                            >
                              {task.status}
                            </span>
                          </div>
                          {task.description && (
                            <p className="text-xs text-slate-400 mt-1 line-clamp-2 break-words">{task.description}</p>
                          )}
                          <span className="text-[10px] text-slate-600 block mt-1.5 font-mono">
                            Created: {new Date(task.createdAt).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Action Controls */}
                    <div className="flex items-center gap-2 justify-end flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800/80">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleSaveEdit(task._id)}
                            className="px-3 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/30 text-xs font-semibold hover:bg-teal-500/30 transition-all"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="px-3 py-1 rounded-lg bg-slate-800 text-slate-400 text-xs hover:bg-slate-700 transition-all"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => handleStartEdit(task)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-sky-400 hover:bg-slate-800/60 transition-all"
                            title="Edit Task"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteMutation.mutate(task._id)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
                            title="Delete Task"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
