import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Plus, Trash2, Edit2, Loader2, AlertCircle, X, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

export default function Admin() {
  const { user } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user', status: 'pending' });
  
  const [userToDelete, setUserToDelete] = useState<any>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    setLoading(true);
    setError(null);
    api.fetch('/api/admin/users')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch users');
        return res.json();
      })
      .then(data => {
        if (data.success) {
          setUsers(data.data);
        } else {
          setError(data.message || 'Failed to load users');
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch users", err);
        setError('An error occurred while loading users. Please try again.');
        setLoading(false);
      });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    const url = editingUser ? `/api/admin/users/${editingUser._id}` : '/api/admin/users';
    const method = editingUser ? 'PATCH' : 'POST';
    
    const payload = { ...formData };
    if (editingUser && !payload.password) {
      delete payload.password;
    }

    api.fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to save user');
        return res.json();
      })
      .then(data => {
        if (data.success) {
          if (editingUser) {
            setUsers(users.map(u => u._id === data.data._id ? data.data : u));
          } else {
            setUsers([data.data, ...users]);
          }
          closeModal();
        } else {
          setError(data.message || 'Failed to save user');
        }
      })
      .catch(err => {
        console.error("Failed to save user", err);
        setError('An error occurred while saving the user. Please try again.');
      });
  };

  const confirmDelete = () => {
    if (!userToDelete) return;
    const id = userToDelete._id;
    
    api.fetch(`/api/admin/users/${id}`, {
      method: 'DELETE'
    })
    .then(res => {
      if (!res.ok) throw new Error('Failed to delete user');
      return res.json();
    })
    .then(data => {
      if (data.success) {
        setUsers(users.filter(u => u._id !== id));
        setUserToDelete(null);
      } else {
        setError(data.message || 'Failed to delete user');
      }
    })
    .catch(err => {
      console.error("Failed to delete user", err);
      setError('An error occurred while deleting the user. Please try again.');
    });
  };

  const openModal = (user: any = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({ name: user.name, email: user.email, password: '', role: user.role || 'user', status: user.status || 'pending' });
    } else {
      setEditingUser(null);
      setFormData({ name: '', email: '', password: '', role: 'user', status: 'approved' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
    setFormData({ name: '', email: '', password: '', role: 'user', status: 'pending' });
  };

  if (user?.role !== 'admin' && user?.email !== 'attendantarno@gmail.com') {
    return <Navigate to="/app/dashboard" replace />;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 max-w-6xl mx-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-black tracking-tight flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-indigo-600" /> User Management
          </h1>
          <p className="text-[14px] text-[#666666] mt-1">Manage users, roles, and access.</p>
        </div>
        <button 
          onClick={() => openModal()}
          className="flex items-center gap-2 px-4 py-2 bg-black text-white text-[13px] font-medium rounded-lg hover:bg-[#333333] transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" /> Add User
        </button>
      </div>

      <div className="bg-white rounded-xl border border-[#E5E5E5] shadow-sm overflow-hidden">
        {error && (
          <div className="bg-red-50 border-b border-red-100 p-4 flex items-center gap-3 text-red-700">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-[13px] font-medium">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 text-[#CCCCCC] animate-spin" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAFAFA] border-b border-[#E5E5E5]">
                  <th className="px-6 py-3 text-[12px] font-semibold text-[#666666] uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-[12px] font-semibold text-[#666666] uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-[12px] font-semibold text-[#666666] uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-[12px] font-semibold text-[#666666] uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-[12px] font-semibold text-[#666666] uppercase tracking-wider">Joined</th>
                  <th className="px-6 py-3 text-[12px] font-semibold text-[#666666] uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5]">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-[#FAFAFA] transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[13px] font-bold">
                          {u.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-[14px] font-medium text-black">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-[14px] text-[#666666]">
                      {u.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-[11px] font-medium rounded-full ${
                        u.role === 'admin' ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' : 'bg-[#F5F5F5] text-[#666666] border border-[#E5E5E5]'
                      }`}>
                        {u.role === 'admin' ? 'Admin' : 'User'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-[11px] font-medium rounded-full ${
                        u.status === 'approved' ? 'bg-green-50 text-green-700 border border-green-100' : 
                        u.status === 'rejected' ? 'bg-red-50 text-red-700 border border-red-100' : 
                        'bg-yellow-50 text-yellow-700 border border-yellow-100'
                      }`}>
                        {u.status === 'approved' ? 'Approved' : u.status === 'rejected' ? 'Rejected' : 'Pending'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-[13px] text-[#999999]">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-[14px] font-medium">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => openModal(u)}
                          className="p-1.5 text-[#999999] hover:text-black hover:bg-[#F5F5F5] rounded transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setUserToDelete(u)}
                          disabled={u._id === user?._id}
                          className={`p-1.5 rounded transition-colors ${
                            u._id === user?._id 
                              ? 'text-[#CCCCCC] cursor-not-allowed' 
                              : 'text-[#999999] hover:text-red-600 hover:bg-red-50'
                          }`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                
                {users.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center">
                      <div className="w-12 h-12 rounded-full bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-center mx-auto mb-4">
                        <Users className="w-6 h-6 text-[#999999]" />
                      </div>
                      <h3 className="text-[15px] font-medium text-black">No users found</h3>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
              onClick={closeModal}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md relative z-10 overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-[#E5E5E5]">
                <h2 className="text-lg font-semibold text-black">
                  {editingUser ? 'Edit User' : 'Add New User'}
                </h2>
                <button onClick={closeModal} className="text-[#999999] hover:text-black transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-[13px] font-medium text-[#666666] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full px-3 py-2 border border-[#E5E5E5] rounded-lg text-[14px] focus:outline-none focus:ring-1 focus:ring-black focus:border-black"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#666666] mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full px-3 py-2 border border-[#E5E5E5] rounded-lg text-[14px] focus:outline-none focus:ring-1 focus:ring-black focus:border-black"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#666666] mb-1">
                    Password {editingUser && <span className="text-[#999999] font-normal">(Leave blank to keep current)</span>}
                  </label>
                  <input
                    type="password"
                    required={!editingUser}
                    value={formData.password}
                    onChange={e => setFormData({...formData, password: e.target.value})}
                    className="w-full px-3 py-2 border border-[#E5E5E5] rounded-lg text-[14px] focus:outline-none focus:ring-1 focus:ring-black focus:border-black"
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#666666] mb-1">Role</label>
                  <select
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value})}
                    className="w-full px-3 py-2 border border-[#E5E5E5] rounded-lg text-[14px] focus:outline-none focus:ring-1 focus:ring-black focus:border-black bg-white"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#666666] mb-1">Status</label>
                  <select
                    value={formData.status}
                    onChange={e => setFormData({...formData, status: e.target.value})}
                    className="w-full px-3 py-2 border border-[#E5E5E5] rounded-lg text-[14px] focus:outline-none focus:ring-1 focus:ring-black focus:border-black bg-white"
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                
                <div className="pt-4 flex justify-end gap-3">
                  <button 
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 text-[13px] font-medium text-[#666666] hover:text-black hover:bg-[#F5F5F5] rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-4 py-2 bg-black text-white text-[13px] font-medium rounded-lg hover:bg-[#333333] transition-colors shadow-sm"
                  >
                    {editingUser ? 'Save Changes' : 'Create User'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {userToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setUserToDelete(null)}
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
                <h2 className="text-lg font-semibold text-black mb-2">Delete User?</h2>
                <p className="text-[14px] text-[#666666]">
                  Are you sure you want to delete <span className="font-medium text-black">{userToDelete.name}</span>? This action cannot be undone and will remove all their data.
                </p>
              </div>
              <div className="px-6 py-4 bg-[#FAFAFA] border-t border-[#E5E5E5] flex justify-end gap-3">
                <button 
                  onClick={() => setUserToDelete(null)}
                  className="px-4 py-2 text-[13px] font-medium text-[#666666] hover:text-black hover:bg-[#EBEBEB] rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmDelete}
                  className="px-4 py-2 bg-red-600 text-white text-[13px] font-medium rounded-lg hover:bg-red-700 transition-colors shadow-sm"
                >
                  Delete User
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
