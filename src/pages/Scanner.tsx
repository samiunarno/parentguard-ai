import { api } from '../utils/api';
import { useState } from 'react';
import { Upload, Camera, Check, Loader2, Calendar as CalendarIcon, CheckSquare, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function Scanner() {
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [isConfirming, setIsConfirming] = useState(false);
  const navigate = useNavigate();

  const handleScan = () => {
    setIsScanning(true);
    api.fetch('/api/scan/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: 'mock_image_data' })
    })
      .then(res => res.json())
      .then(data => {
        setIsScanning(false);
        if (data.success) {
          setResult(data.data);
        }
      })
      .catch(err => {
        console.error("Scan failed", err);
        setIsScanning(false);
      });
  };

  const handleConfirm = () => {
    setIsConfirming(true);
    api.fetch('/api/scan/confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        newEvents: result.events,
        newTasks: result.tasks
      })
    })
      .then(res => res.json())
      .then(data => {
        setIsConfirming(false);
        if (data.success) {
          navigate('/app/dashboard');
        }
      })
      .catch(err => {
        console.error("Confirm failed", err);
        setIsConfirming(false);
      });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 max-w-4xl mx-auto"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-black tracking-tight">AI Scanner</h1>
          <p className="text-[14px] text-[#666666] mt-1">Upload documents to automatically extract tasks and events.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#E5E5E5] shadow-sm p-8">
        {!result ? (
          <div className="max-w-xl mx-auto text-center">
            <div 
              className="border border-dashed border-[#CCCCCC] rounded-xl p-16 bg-[#FAFAFA] hover:bg-[#F5F5F5] hover:border-black transition-all cursor-pointer group" 
              onClick={handleScan}
            >
              {isScanning ? (
                <div className="flex flex-col items-center">
                  <Loader2 className="w-10 h-10 text-black animate-spin mb-6" />
                  <p className="text-[15px] font-medium text-black">Analyzing document...</p>
                  <p className="text-[13px] text-[#666666] mt-2">Extracting dates, tasks, and events</p>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-white border border-[#E5E5E5] text-black rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 transition-transform">
                    <Upload className="w-6 h-6" />
                  </div>
                  <p className="text-[16px] font-medium text-black">Upload or take a photo</p>
                  <p className="text-[13px] text-[#666666] mt-2 mb-8">School letters, medical forms, activity schedules</p>
                  <div className="flex space-x-4">
                    <button className="inline-flex items-center px-4 py-2 bg-white border border-[#E5E5E5] text-black text-[13px] font-medium rounded-lg hover:bg-[#FAFAFA] transition-colors shadow-sm">
                      <Upload className="w-4 h-4 mr-2" />
                      Browse Files
                    </button>
                    <button className="inline-flex items-center px-4 py-2 bg-black text-white text-[13px] font-medium rounded-lg hover:bg-[#333333] transition-colors shadow-sm">
                      <Camera className="w-4 h-4 mr-2" />
                      Take Photo
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-[#E5E5E5]">
              <h2 className="text-[18px] font-semibold text-black flex items-center">
                <div className="w-8 h-8 rounded-full bg-green-50 border border-green-200 flex items-center justify-center mr-3">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                Scan Complete
              </h2>
              <button 
                onClick={() => setResult(null)}
                className="text-[13px] text-[#666666] hover:text-black font-medium transition-colors"
              >
                Scan another document
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-[11px] font-mono text-[#999999] uppercase tracking-widest mb-4 flex items-center">
                  <CalendarIcon className="w-3.5 h-3.5 mr-2" /> Extracted Events
                </h3>
                <div className="space-y-3">
                  {result.events.map((event: any, i: number) => (
                    <div key={i} className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg p-4">
                      <p className="text-[14px] font-medium text-black">{event.title}</p>
                      <div className="flex items-center gap-2 mt-2 text-[11px] font-mono uppercase tracking-widest">
                        <span className="text-[#666666]">{event.date}</span>
                        <span className="text-[#CCCCCC]">•</span>
                        <span className="bg-white px-1.5 py-0.5 rounded border border-[#E5E5E5] text-[#666666]">
                          {event.child}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-mono text-[#999999] uppercase tracking-widest mb-4 flex items-center">
                  <CheckSquare className="w-3.5 h-3.5 mr-2" /> Extracted Tasks
                </h3>
                <div className="space-y-3">
                  {result.tasks.map((task: any, i: number) => (
                    <div key={i} className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg p-4">
                      <p className="text-[14px] font-medium text-black">{task.title}</p>
                      <div className="flex items-center gap-2 mt-2 text-[11px] font-mono uppercase tracking-widest">
                        <span className="text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-100">
                          Due: {task.due}
                        </span>
                        <span className="bg-white px-1.5 py-0.5 rounded border border-[#E5E5E5] text-[#666666]">
                          {task.child}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 flex justify-end">
              <button 
                onClick={handleConfirm}
                disabled={isConfirming}
                className="inline-flex items-center px-6 py-3 bg-black text-white text-[14px] font-medium rounded-lg hover:bg-[#333333] transition-colors shadow-sm disabled:opacity-50"
              >
                {isConfirming ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <>
                    Confirm & Add to Dashboard
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}