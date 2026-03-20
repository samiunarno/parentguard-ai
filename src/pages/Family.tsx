import { api } from '../utils/api';
import React, { useState, useEffect } from 'react';
import { Users, UserPlus, Shield, Mail, Phone, Loader2, MoreHorizontal, AlertCircle, X } from 'lucide-react';
import { motion } from 'motion/react';

export default function Family() {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', email: '', phone: '', role: 'Co-Parent' });

  useEffect(() => {
    setLoading(true);
    setError(null);
    api.fetch('/api/family')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch family members');
        return res.json();
      })
      .then(data => {
        if (data.success) {
          setMembers(data.data);
        } else {
          setError(data.message || 'Failed to load family members');
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch family members", err);
        setError('An error occurred while loading family members. Please try again.');
        setLoading(false);
      });
  }, []);

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMember.name.trim() || !newMember.email.trim()) return;
    setError(null);

    api.fetch('/api/family', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newMember)
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to add family member');
        return res.json();
      })
      .then(data => {
        if (data.success) {
          setMembers([...members, data.data]);
          setShowAddModal(false);
          setNewMember({ name: '', email: '', phone: '', role: 'Co-Parent' });
        } else {
          setError(data.message || 'Failed to add family member');
        }
      })
      .catch(err => {
        console.error("Failed to add family member", err);
        setError('An error occurred while adding the family member. Please try again.');
      });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 max-w-6xl mx-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-black tracking-tight">Family Members</h1>
          <p className="text-[14px] text-[#666666] mt-1">Manage access and roles for your family account.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center px-4 py-2 bg-black text-white text-[13px] font-medium rounded-lg hover:bg-[#333333] transition-colors shadow-sm"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Invite Member
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-center gap-3 text-red-700 shadow-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-[13px] font-medium">{error}</p>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center z-50 p-4 sm:p-0">
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 1 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="bg-white rounded-2xl sm:rounded-xl p-6 w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto relative"
          >
            <button 
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 p-2 text-[#999999] hover:text-black hover:bg-[#F5F5F5] rounded-full transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-semibold text-black mb-1">Invite Family Member</h2>
            <p className="text-[14px] text-[#666666] mb-6 pr-8">Send an invitation to share access to your family dashboard.</p>
            
            <form onSubmit={handleAddMember} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="memberName" className="block text-[13px] font-medium text-black">Full Name</label>
                <input 
                  id="memberName"
                  type="text" 
                  value={newMember.name}
                  onChange={e => setNewMember({...newMember, name: e.target.value})}
                  className="block w-full px-4 py-3 border border-[#E5E5E5] rounded-xl bg-[#FAFAFA] placeholder-[#999999] focus:outline-none focus:bg-white focus:ring-1 focus:ring-black focus:border-black text-[14px] transition-colors"
                  placeholder="e.g. Jane Doe"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="memberEmail" className="block text-[13px] font-medium text-black">Email Address</label>
                <input 
                  id="memberEmail"
                  type="email" 
                  value={newMember.email}
                  onChange={e => setNewMember({...newMember, email: e.target.value})}
                  className="block w-full px-4 py-3 border border-[#E5E5E5] rounded-xl bg-[#FAFAFA] placeholder-[#999999] focus:outline-none focus:bg-white focus:ring-1 focus:ring-black focus:border-black text-[14px] transition-colors"
                  placeholder="jane@example.com"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="memberPhone" className="block text-[13px] font-medium text-black">Phone Number <span className="text-[#999999] font-normal">(Optional)</span></label>
                <input 
                  id="memberPhone"
                  type="tel" 
                  value={newMember.phone}
                  onChange={e => setNewMember({...newMember, phone: e.target.value})}
                  className="block w-full px-4 py-3 border border-[#E5E5E5] rounded-xl bg-[#FAFAFA] placeholder-[#999999] focus:outline-none focus:bg-white focus:ring-1 focus:ring-black focus:border-black text-[14px] transition-colors"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="memberRole" className="block text-[13px] font-medium text-black">Role</label>
                <select 
                  id="memberRole"
                  value={newMember.role}
                  onChange={e => setNewMember({...newMember, role: e.target.value})}
                  className="block w-full px-4 py-3 border border-[#E5E5E5] rounded-xl bg-[#FAFAFA] focus:outline-none focus:bg-white focus:ring-1 focus:ring-black focus:border-black text-[14px] transition-colors appearance-none"
                >
                  <option value="Co-Parent">Co-Parent</option>
                  <option value="Guardian">Guardian</option>
                  <option value="Grandparent">Grandparent</option>
                  <option value="Child">Child</option>
                </select>
              </div>
              
              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-8 pt-6 border-t border-[#E5E5E5]">
                <button 
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="w-full sm:w-auto px-5 py-3 sm:py-2.5 text-[14px] font-medium text-[#666666] hover:text-black hover:bg-[#F5F5F5] rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="w-full sm:w-auto px-5 py-3 sm:py-2.5 text-[14px] font-medium text-white bg-black hover:bg-[#333333] rounded-xl transition-colors shadow-sm flex items-center justify-center"
                >
                  Send Invite
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 text-[#CCCCCC] animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map((member, i) => (
            <motion.div 
              key={member.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl border border-[#E5E5E5] shadow-sm overflow-hidden hover:shadow-md transition-shadow group"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-center text-[18px] font-medium text-black group-hover:border-black transition-colors">
                    {member.name.charAt(0)}
                  </div>
                  <button className="p-1.5 text-[#999999] hover:text-black hover:bg-[#FAFAFA] rounded transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
                
                <h3 className="text-[16px] font-semibold text-black mb-1">{member.name}</h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-widest border ${
                    member.role === 'Admin' ? 'bg-black text-white border-black' : 'bg-[#F5F5F5] text-[#666666] border-[#E5E5E5]'
                  }`}>
                    {member.role === 'Admin' && <Shield className="w-3 h-3 mr-1" />}
                    {member.role}
                  </span>
                </div>

                <div className="space-y-2 text-[13px] text-[#666666]">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#999999]" />
                    {member.email}
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#999999]" />
                    {member.phone}
                  </div>
                </div>
              </div>
              <div className="px-6 py-3 bg-[#FAFAFA] border-t border-[#E5E5E5] flex justify-between items-center">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#999999]">
                  Status
                </span>
                <span className="flex items-center text-[13px] font-medium text-green-600">
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                  Active
                </span>
              </div>
            </motion.div>
          ))}
          
          {/* Add Member Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: members.length * 0.1 }}
            onClick={() => setShowAddModal(true)}
            className="bg-[#FAFAFA] rounded-xl border border-dashed border-[#CCCCCC] flex flex-col items-center justify-center p-6 text-center hover:bg-white hover:border-black transition-all cursor-pointer group min-h-[250px]"
          >
            <div className="w-12 h-12 rounded-full bg-white border border-[#E5E5E5] flex items-center justify-center mb-4 group-hover:bg-black group-hover:text-white transition-colors">
              <UserPlus className="w-5 h-5 text-[#666666] group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-[15px] font-medium text-black mb-1">Add Family Member</h3>
            <p className="text-[13px] text-[#666666]">Invite a co-parent or guardian to share access.</p>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
