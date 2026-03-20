import { api } from '../utils/api';
import React, { useState, useEffect } from 'react';
import { CheckSquare, Clock, Plus, Filter, Loader2, Check, AlertCircle, GripVertical, Trash2, X, Calendar as CalendarIcon } from 'lucide-react';
import { motion, AnimatePresence, Reorder } from 'motion/react';

export default function Tasks() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDue, setNewTaskDue] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [taskToDelete, setTaskToDelete] = useState<any>(null);

  const isOverdue = (dateString: string) => {
    if (!dateString || dateString === 'No Date') return false;
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const formatDate = (dateString: string) => {
    if (!dateString || dateString === 'No Date') return 'No Date';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return dateString;
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateString;
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = () => {
    setLoading(true);
    setError(null);
    api.fetch('/api/tasks')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch tasks');
        return res.json();
      })
      .then(data => {
        if (data.success) {
          setTasks(data.data);
        } else {
          setError(data.message || 'Failed to load tasks');
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch tasks", err);
        setError('An error occurred while loading tasks. Please try again.');
        setLoading(false);
      });
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setError(null);

    api.fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: newTaskTitle,
        child: 'General',
        due: newTaskDue || 'No Date',
        priority: 'optional'
      })
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to add task');
        return res.json();
      })
      .then(data => {
        if (data.success) {
          setTasks([...tasks, data.data]);
          setNewTaskTitle('');
          setNewTaskDue('');
        } else {
          setError(data.message || 'Failed to add task');
        }
      })
      .catch(err => {
        console.error("Failed to add task", err);
        setError('An error occurred while adding the task. Please try again.');
      });
  };

  const toggleTask = (id: number, currentStatus: string) => {
    const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
    setError(null);
    
    // Optimistic update
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));

    api.fetch(`/api/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    })
    .then(res => {
      if (!res.ok) throw new Error('Failed to update task');
      return res.json();
    })
    .catch(() => {
      // Revert on failure
      setTasks(tasks.map(t => t.id === id ? { ...t, status: currentStatus } : t));
      setError('Failed to update task status. Please try again.');
    });
  };

  const updateTaskDue = (id: number, newDue: string) => {
    const formattedDue = newDue || 'No Date';
    setTasks(tasks.map(t => t.id === id ? { ...t, due: formattedDue } : t));

    api.fetch(`/api/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ due: formattedDue })
    }).catch(() => {
      fetchTasks();
      setError('Failed to update task due date.');
    });
  };

  const handleReorder = (newOrder: any[]) => {
    if (filter !== 'all') return;
    
    setTasks(newOrder);
    
    api.fetch('/api/tasks/reorder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ taskIds: newOrder.map(t => t.id) })
    }).catch(err => {
      console.error("Failed to reorder tasks", err);
    });
  };

  const confirmDelete = () => {
    if (!taskToDelete) return;
    const id = taskToDelete.id;
    
    // Optimistic update
    const previousTasks = [...tasks];
    setTasks(tasks.filter(t => t.id !== id));
    setTaskToDelete(null);

    api.fetch(`/api/tasks/${id}`, {
      method: 'DELETE'
    })
    .then(res => {
      if (!res.ok) throw new Error('Failed to delete task');
    })
    .catch(err => {
      console.error("Failed to delete task", err);
      setTasks(previousTasks);
      setError('Failed to delete task. Please try again.');
    });
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 max-w-5xl mx-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-black tracking-tight">Smart To-Do</h1>
          <p className="text-[14px] text-[#666666] mt-1">Manage and prioritize your family's tasks.</p>
        </div>
        <div className="flex items-center gap-2 bg-[#F5F5F5] p-1 rounded-lg border border-[#E5E5E5]">
          <button 
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors ${filter === 'all' ? 'bg-white text-black shadow-sm' : 'text-[#666666] hover:text-black'}`}
          >
            All
          </button>
          <button 
            onClick={() => setFilter('pending')}
            className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors ${filter === 'pending' ? 'bg-white text-black shadow-sm' : 'text-[#666666] hover:text-black'}`}
          >
            Pending
          </button>
          <button 
            onClick={() => setFilter('completed')}
            className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors ${filter === 'completed' ? 'bg-white text-black shadow-sm' : 'text-[#666666] hover:text-black'}`}
          >
            Completed
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#E5E5E5] shadow-sm overflow-hidden">
        {error && (
          <div className="bg-red-50 border-b border-red-100 p-4 flex items-center gap-3 text-red-700">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-[13px] font-medium">{error}</p>
          </div>
        )}
        <div className="p-4 border-b border-[#E5E5E5] bg-[#FAFAFA]">
          <form onSubmit={addTask} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Plus className="h-5 w-5 text-[#999999]" />
              </div>
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 border border-[#E5E5E5] rounded-lg leading-5 bg-white placeholder-[#999999] focus:outline-none focus:ring-1 focus:ring-black focus:border-black sm:text-[14px] transition-colors shadow-sm"
                placeholder="Add a new task..."
              />
            </div>
            <div className="flex gap-3">
              <div className="relative w-full sm:w-40">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <CalendarIcon className="h-4 w-4 text-[#999999]" />
                </div>
                <input
                  type="date"
                  value={newTaskDue}
                  onChange={(e) => setNewTaskDue(e.target.value)}
                  className="block w-full pl-9 pr-3 py-2.5 border border-[#E5E5E5] rounded-lg leading-5 bg-white text-[#666666] focus:outline-none focus:ring-1 focus:ring-black focus:border-black sm:text-[13px] transition-colors shadow-sm cursor-pointer"
                />
              </div>
              <button 
                type="submit" 
                disabled={!newTaskTitle.trim()} 
                className="px-5 py-2.5 bg-black text-white rounded-lg text-[14px] font-medium hover:bg-[#333333] disabled:opacity-50 transition-colors shadow-sm whitespace-nowrap"
              >
                Add Task
              </button>
            </div>
          </form>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 text-[#CCCCCC] animate-spin" />
          </div>
        ) : (
          <Reorder.Group 
            axis="y" 
            values={filter === 'all' ? tasks : filteredTasks} 
            onReorder={handleReorder}
            className="divide-y divide-[#E5E5E5]"
          >
            {filteredTasks.map((task) => (
              <Reorder.Item 
                key={task.id}
                value={task}
                dragListener={filter === 'all'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ 
                  opacity: task.status === 'completed' ? 0.5 : 1,
                  scale: task.status === 'completed' ? 0.98 : 1,
                  y: 0 
                }}
                transition={{ duration: 0.2 }}
                whileHover={{ backgroundColor: "#FAFAFA" }}
                className="p-4 flex items-start gap-4 bg-white relative group"
              >
                {filter === 'all' && (
                  <div className="mt-0.5 cursor-grab active:cursor-grabbing text-[#CCCCCC] hover:text-[#999999]">
                    <GripVertical className="w-5 h-5" />
                  </div>
                )}
                
                <motion.button 
                  whileTap={{ scale: 0.8 }}
                  onClick={() => toggleTask(task.id, task.status)}
                  className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                    task.status === 'completed' 
                      ? 'bg-black border-black text-white' 
                      : 'border-[#CCCCCC] hover:border-black bg-white'
                  }`}
                >
                  <AnimatePresence>
                    {task.status === 'completed' && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
                
                <div className="flex-1 min-w-0">
                  <p className={`text-[15px] font-medium truncate ${task.status === 'completed' ? 'text-[#999999] line-through' : 'text-black'}`}>
                    {task.title}
                  </p>
                  <div className="flex items-center gap-3 mt-2 text-[11px] font-mono uppercase tracking-widest">
                    {task.priority === 'urgent' && task.status !== 'completed' && (
                      <span className="text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-100 flex items-center">
                        <AlertCircle className="w-3 h-3 mr-1" /> Urgent
                      </span>
                    )}
                    <div className="flex items-center relative group/date">
                      <Clock className={`w-3 h-3 mr-1 ${isOverdue(task.due) && task.status !== 'completed' ? 'text-red-600' : 'text-[#999999]'}`} /> 
                      <span className={`group-hover/date:hidden ${isOverdue(task.due) && task.status !== 'completed' ? 'text-red-600 font-semibold' : 'text-[#666666]'}`}>
                        {formatDate(task.due)}
                      </span>
                      <input 
                        type="date"
                        value={task.due !== 'No Date' ? task.due : ''}
                        onChange={(e) => updateTaskDue(task.id, e.target.value)}
                        className="hidden group-hover/date:block bg-transparent border border-[#E5E5E5] rounded px-1 py-0 text-[11px] font-mono uppercase tracking-widest focus:ring-1 focus:ring-black focus:border-black cursor-pointer text-[#666666] h-5"
                      />
                    </div>
                    <span className="text-[#CCCCCC]">•</span>
                    <span className="bg-[#F5F5F5] px-1.5 py-0.5 rounded border border-[#E5E5E5] text-[#666666]">
                      {task.child}
                    </span>
                    {task.source === 'ai' && (
                      <>
                        <span className="text-[#CCCCCC]">•</span>
                        <span className="text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100">
                          AI Generated
                        </span>
                      </>
                    )}
                  </div>
                </div>
                
                <button 
                  onClick={() => setTaskToDelete(task)}
                  className="p-1.5 text-[#999999] hover:text-red-600 hover:bg-red-50 rounded transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                  aria-label="Delete task"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </Reorder.Item>
            ))}
            
            {filteredTasks.length === 0 && (
              <div className="p-12 text-center">
                <div className="w-12 h-12 rounded-full bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-center mx-auto mb-4">
                  <CheckSquare className="w-6 h-6 text-[#999999]" />
                </div>
                <h3 className="text-[15px] font-medium text-black">No tasks yet</h3>
                <p className="text-[14px] text-[#666666] mt-1">Add a task above or scan a document to get started.</p>
              </div>
            )}
          </Reorder.Group>
        )}
      </div>

      <AnimatePresence>
        {taskToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setTaskToDelete(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-sm relative z-10 overflow-hidden flex flex-col"
            >
              <div className="p-6">
                <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mb-4">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
                <h2 className="text-lg font-semibold text-black mb-2">Delete Task?</h2>
                <p className="text-[14px] text-[#666666]">
                  Are you sure you want to delete "{taskToDelete.title}"? This action cannot be undone.
                </p>
              </div>
              <div className="px-6 py-4 bg-[#FAFAFA] border-t border-[#E5E5E5] flex justify-end gap-3">
                <button 
                  onClick={() => setTaskToDelete(null)}
                  className="px-4 py-2 text-[13px] font-medium text-[#666666] hover:text-black hover:bg-[#EBEBEB] rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmDelete}
                  className="px-4 py-2 bg-red-600 text-white text-[13px] font-medium rounded-lg hover:bg-red-700 transition-colors shadow-sm"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}