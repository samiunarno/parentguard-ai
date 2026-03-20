import { api } from '../utils/api';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Upload, Calendar as CalendarIcon, CheckSquare, Clock, AlertCircle, FileText, ChevronRight, ArrowUpRight, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      api.fetch('/api/tasks').then(res => {
        if (!res.ok) throw new Error('Failed to fetch tasks');
        return res.json();
      }),
      api.fetch('/api/calendar').then(res => {
        if (!res.ok) throw new Error('Failed to fetch calendar');
        return res.json();
      }),
      api.fetch('/api/backpack').then(res => {
        if (!res.ok) throw new Error('Failed to fetch documents');
        return res.json();
      })
    ]).then(([tasksData, eventsData, docsData]) => {
      if (tasksData.success) setTasks(tasksData.data.filter((t: any) => t.status !== 'completed').slice(0, 3));
      if (eventsData.success) setEvents(eventsData.data.slice(0, 3));
      if (docsData.success) setDocuments(docsData.data.slice(0, 4));
      setLoading(false);
    }).catch(err => {
      console.error("Failed to fetch dashboard data", err);
      setError('An error occurred while loading dashboard data. Please try again.');
      setLoading(false);
    });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 20 } },
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <Loader2 className="w-8 h-8 text-[#CCCCCC] animate-spin" />
      </div>
    );
  }

  return (
    <motion.div 
      className="space-y-8"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-black tracking-tight">Overview</h1>
          <p className="text-[14px] text-[#666666] mt-1">Here's what needs your attention today.</p>
        </div>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link 
            to="/app/scanner" 
            className="inline-flex items-center px-4 py-2 bg-black text-white text-[13px] font-medium rounded-lg hover:bg-[#333333] transition-colors shadow-sm group"
          >
            <Upload className="w-4 h-4 mr-2 group-hover:-translate-y-0.5 transition-transform" />
            Scan Document
          </Link>
        </motion.div>
      </motion.div>

      {error && (
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-center gap-3 text-red-700 shadow-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-[13px] font-medium">{error}</p>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Urgent Tasks (Spans 2 cols) */}
        <motion.div 
          variants={itemVariants} 
          whileHover={{ y: -2, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.05)" }}
          className="md:col-span-2 bg-white rounded-xl border border-[#E5E5E5] shadow-sm overflow-hidden flex flex-col transition-all duration-300"
        >
          <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between bg-[#FAFAFA]">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-red-50 border border-red-100 flex items-center justify-center">
                <AlertCircle className="w-3.5 h-3.5 text-red-600" />
              </div>
              <h2 className="text-[14px] font-semibold text-black">Needs Attention</h2>
            </div>
            <Link to="/app/tasks" className="text-[12px] text-[#666666] hover:text-black font-medium flex items-center transition-colors group">
              View all <ChevronRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
          <div className="flex-1 p-5">
            <div className="space-y-3">
              {tasks.length === 0 ? (
                <div className="text-center py-6 text-[#999999] text-[13px]">No urgent tasks.</div>
              ) : tasks.map((task, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ x: 4, backgroundColor: "#FAFAFA", borderColor: "#CCCCCC" }}
                  className="flex items-start gap-3 p-3 rounded-lg border border-[#E5E5E5] transition-colors cursor-pointer group"
                >
                  <div className="mt-0.5">
                    <div className="w-4 h-4 border border-[#CCCCCC] rounded flex items-center justify-center group-hover:border-black transition-colors"></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-medium text-black truncate">{task.title}</p>
                    <div className="flex items-center gap-2 mt-1.5 text-[11px] font-mono uppercase tracking-widest">
                      <span className={`${task.priority === 'urgent' ? 'text-red-600 bg-red-50 border-red-100' : 'text-[#666666] bg-[#F5F5F5] border-[#E5E5E5]'} px-1.5 py-0.5 rounded border flex items-center`}>
                        <Clock className="w-3 h-3 mr-1" /> {task.due}
                      </span>
                      <span className="text-[#666666] bg-[#F5F5F5] px-1.5 py-0.5 rounded border border-[#E5E5E5]">
                        {task.child}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Today's Schedule (Spans 1 col) */}
        <motion.div 
          variants={itemVariants} 
          whileHover={{ y: -2, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.05)" }}
          className="bg-white rounded-xl border border-[#E5E5E5] shadow-sm overflow-hidden flex flex-col transition-all duration-300"
        >
          <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between bg-[#FAFAFA]">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-center">
                <CalendarIcon className="w-3.5 h-3.5 text-black" />
              </div>
              <h2 className="text-[14px] font-semibold text-black">Today</h2>
            </div>
            <Link to="/app/calendar" className="text-[#999999] hover:text-black transition-colors group">
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
          <div className="flex-1 p-5">
            <div className="relative before:absolute before:inset-y-0 before:left-2.5 before:w-px before:bg-[#E5E5E5]">
              {/* Animated line drawing down */}
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
                className="absolute inset-y-0 left-2.5 w-px bg-black origin-top"
              />
              
              {events.length === 0 ? (
                <div className="text-center py-6 text-[#999999] text-[13px] ml-8">No events today.</div>
              ) : events.map((event, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + (i * 0.2) }}
                  className="relative flex items-start mb-5 last:mb-0"
                >
                  <div className={`absolute left-0 w-5 h-5 rounded-full border-[3px] border-white ${event.type === 'school' ? 'bg-blue-500' : event.type === 'activity' ? 'bg-orange-500' : 'bg-green-500'} shadow-sm z-10`} />
                  <div className="ml-8">
                    <p className="text-[10px] font-mono text-[#999999] uppercase tracking-widest">{event.time}</p>
                    <p className="text-[13px] font-medium text-black mt-0.5">{event.title}</p>
                    <p className="text-[11px] text-[#666666] mt-0.5">{event.child}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Quick Actions (Spans 1 col) */}
        <motion.div 
          variants={itemVariants} 
          whileHover={{ y: -2, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.2)" }}
          className="bg-black rounded-xl border border-[#333333] shadow-md overflow-hidden flex flex-col relative transition-all duration-300"
        >
          <div className="px-5 py-4 border-b border-[#333333] flex items-center justify-between relative z-10">
            <h2 className="text-[14px] font-semibold text-white">Quick Actions</h2>
          </div>
          <div className="flex-1 p-5 relative z-10 flex flex-col gap-2">
            <motion.div whileHover={{ scale: 1.02, backgroundColor: "#222222" }} whileTap={{ scale: 0.98 }}>
              <Link 
                to="/app/tasks"
                className="w-full flex items-center justify-between p-3 rounded-lg bg-[#1A1A1A] border border-[#333333] transition-colors text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#333333] flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                    <CheckSquare className="w-4 h-4 text-inherit" />
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-white">Add Task</p>
                    <p className="text-[11px] text-[#999999]">Manual entry</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#666666] group-hover:text-white group-hover:translate-x-1 transition-all" />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02, backgroundColor: "#222222" }} whileTap={{ scale: 0.98 }}>
              <Link 
                to="/app/calendar"
                className="w-full flex items-center justify-between p-3 rounded-lg bg-[#1A1A1A] border border-[#333333] transition-colors text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#333333] flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                    <CalendarIcon className="w-4 h-4 text-inherit" />
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-white">Add Event</p>
                    <p className="text-[11px] text-[#999999]">Schedule activity</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#666666] group-hover:text-white group-hover:translate-x-1 transition-all" />
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Recent Documents (Spans 2 cols) */}
        <motion.div 
          variants={itemVariants} 
          whileHover={{ y: -2, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.05)" }}
          className="md:col-span-2 bg-white rounded-xl border border-[#E5E5E5] shadow-sm overflow-hidden flex flex-col transition-all duration-300"
        >
          <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between bg-[#FAFAFA]">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-center">
                <FileText className="w-3.5 h-3.5 text-black" />
              </div>
              <h2 className="text-[14px] font-semibold text-black">Recent Documents</h2>
            </div>
            <Link to="/app/backpack" className="text-[12px] text-[#666666] hover:text-black font-medium flex items-center transition-colors group">
              View all <ChevronRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
          <div className="flex-1 p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {documents.length === 0 ? (
                <div className="col-span-2 text-center py-6 text-[#999999] text-[13px]">No recent documents.</div>
              ) : documents.map((doc, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ x: 4, backgroundColor: "#FAFAFA", borderColor: "#CCCCCC" }}
                  className="flex items-center gap-3 p-3 rounded-lg border border-[#E5E5E5] transition-colors cursor-pointer group"
                >
                  <div className="w-8 h-8 rounded bg-white border border-[#E5E5E5] flex items-center justify-center shadow-sm group-hover:border-black transition-colors">
                    <FileText className="w-4 h-4 text-[#666666] group-hover:text-black transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-black truncate">{doc.title}</p>
                    <div className="flex items-center gap-2 mt-1 text-[10px] font-mono uppercase tracking-widest text-[#999999]">
                      <span>{doc.date}</span>
                      <span>•</span>
                      <span className="bg-[#F5F5F5] px-1.5 py-0.5 rounded border border-[#E5E5E5] text-[#666666]">{doc.type}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
