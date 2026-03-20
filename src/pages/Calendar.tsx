import { api } from '../utils/api';
import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, Loader2, Clock, MapPin, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { format, addDays, startOfWeek, subWeeks, addWeeks, isSameDay } from 'date-fns';

export default function Calendar() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [newEvent, setNewEvent] = useState({ title: '', date: format(new Date(), 'yyyy-MM-dd'), time: '12:00', child: 'General', type: 'activity' });

  useEffect(() => {
    setLoading(true);
    setError(null);
    api.fetch('/api/calendar')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch calendar');
        return res.json();
      })
      .then(data => {
        if (data.success) {
          setEvents(data.data);
        } else {
          setError(data.message || 'Failed to load calendar events');
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch calendar", err);
        setError('An error occurred while loading calendar events. Please try again.');
        setLoading(false);
      });
  }, []);

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title.trim()) return;
    setError(null);

    api.fetch('/api/calendar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newEvent)
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to add event');
        return res.json();
      })
      .then(data => {
        if (data.success) {
          setEvents([...events, data.data]);
          setShowAddModal(false);
          setNewEvent({ title: '', date: format(new Date(), 'yyyy-MM-dd'), time: '12:00', child: 'General', type: 'activity' });
        } else {
          setError(data.message || 'Failed to add event');
        }
      })
      .catch(err => {
        console.error("Failed to add event", err);
        setError('An error occurred while adding the event. Please try again.');
      });
  };

  const startDate = startOfWeek(currentDate, { weekStartsOn: 0 });
  const weekDates = Array.from({ length: 7 }, (_, i) => addDays(startDate, i));
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const handlePrevWeek = () => setCurrentDate(subWeeks(currentDate, 1));
  const handleNextWeek = () => setCurrentDate(addWeeks(currentDate, 1));
  const handleToday = () => setCurrentDate(new Date());

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 max-w-6xl mx-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-black tracking-tight">Family Calendar</h1>
          <p className="text-[14px] text-[#666666] mt-1">{format(currentDate, 'MMMM yyyy')}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white border border-[#E5E5E5] rounded-lg shadow-sm overflow-hidden">
            <button onClick={handlePrevWeek} className="p-2 hover:bg-[#FAFAFA] transition-colors border-r border-[#E5E5E5]">
              <ChevronLeft className="w-4 h-4 text-[#111111]" />
            </button>
            <button onClick={handleToday} className="px-4 text-[13px] font-medium text-black hover:bg-[#FAFAFA] transition-colors">Today</button>
            <button onClick={handleNextWeek} className="p-2 hover:bg-[#FAFAFA] transition-colors border-l border-[#E5E5E5]">
              <ChevronRight className="w-4 h-4 text-[#111111]" />
            </button>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center px-4 py-2 bg-black text-white text-[13px] font-medium rounded-lg hover:bg-[#333333] transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Event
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
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl"
          >
            <h2 className="text-xl font-semibold mb-4">Add New Event</h2>
            <form onSubmit={handleAddEvent} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input 
                  type="text" 
                  value={newEvent.title}
                  onChange={e => setNewEvent({...newEvent, title: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input 
                    type="date" 
                    value={newEvent.date}
                    onChange={e => setNewEvent({...newEvent, date: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                  <input 
                    type="time" 
                    value={newEvent.time}
                    onChange={e => setNewEvent({...newEvent, time: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Family Member</label>
                  <input 
                    type="text" 
                    value={newEvent.child}
                    onChange={e => setNewEvent({...newEvent, child: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <select 
                    value={newEvent.type}
                    onChange={e => setNewEvent({...newEvent, type: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
                  >
                    <option value="school">School</option>
                    <option value="activity">Activity</option>
                    <option value="health">Health</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button 
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-black hover:bg-gray-800 rounded-lg transition-colors"
                >
                  Save Event
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-[#E5E5E5] shadow-sm overflow-hidden flex flex-col h-[700px]">
        {/* Calendar Header */}
        <div className="grid grid-cols-7 border-b border-[#E5E5E5] bg-[#FAFAFA]">
          {days.map((day, i) => {
            const date = weekDates[i];
            const isToday = isSameDay(date, new Date());
            return (
              <div key={day} className="py-3 text-center border-r border-[#E5E5E5] last:border-r-0">
                <p className="text-[11px] font-mono text-[#999999] uppercase tracking-widest">{day}</p>
                <p className={`text-[16px] font-medium mt-1 ${isToday ? 'text-white bg-black w-8 h-8 rounded-full flex items-center justify-center mx-auto' : 'text-[#333333]'}`}>
                  {format(date, 'd')}
                </p>
              </div>
            );
          })}
        </div>

        {/* Calendar Body */}
        <div className="flex-1 overflow-y-auto relative">
          {loading ? (
            <div className="absolute inset-0 flex items-center justify-center bg-white/50 backdrop-blur-sm z-10">
              <Loader2 className="w-8 h-8 text-[#CCCCCC] animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-7 h-full min-h-[600px]">
              {/* Mock grid cells */}
              {Array.from({ length: 7 }).map((_, colIndex) => {
                const currentDateStr = format(weekDates[colIndex], 'yyyy-MM-dd');
                return (
                  <div key={colIndex} className="border-r border-[#E5E5E5] last:border-r-0 relative p-2">
                    {/* Render events for this day */}
                    {events.filter(e => e.date === currentDateStr).map((event, i) => (
                      <motion.div 
                        key={event.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className={`mb-2 p-2 rounded border shadow-sm cursor-pointer hover:shadow-md transition-all ${
                          event.type === 'school' ? 'bg-blue-50 border-blue-100' :
                          event.type === 'activity' ? 'bg-orange-50 border-orange-100' :
                          'bg-green-50 border-green-100'
                        }`}
                      >
                        <p className="text-[10px] font-mono uppercase tracking-widest text-[#666666] flex items-center mb-1">
                          <Clock className="w-3 h-3 mr-1" /> {event.time}
                        </p>
                        <p className="text-[12px] font-medium text-black leading-tight">{event.title}</p>
                        <p className="text-[11px] text-[#666666] mt-1">{event.child}</p>
                      </motion.div>
                    ))}
                  </div>
                );
              })}
              
              {/* Background grid lines */}
              <div className="absolute inset-0 pointer-events-none flex flex-col">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="flex-1 border-b border-[#F5F5F5] w-full"></div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}