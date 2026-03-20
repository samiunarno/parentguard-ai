import { api } from '../utils/api';
import { useState, useEffect } from 'react';
import { Briefcase, Search, Filter, Download, FileText, MoreVertical, Loader2, AlertCircle, Plus, X, Tag as TagIcon, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI, Type } from '@google/genai';

export default function Backpack() {
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Upload Modal State
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadStep, setUploadStep] = useState<'details' | 'scanning' | 'tags'>('details');
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocType, setNewDocType] = useState('General');
  const [suggestedTags, setSuggestedTags] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const fetchDocuments = () => {
    setLoading(true);
    setError(null);
    api.fetch('/api/backpack')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch documents');
        return res.json();
      })
      .then(data => {
        if (data.success) {
          setDocuments(data.data);
        } else {
          setError(data.message || 'Failed to load documents');
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch documents", err);
        setError('An error occurred while loading documents. Please try again.');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleScanDocument = async () => {
    if (!newDocTitle.trim()) return;
    setUploadStep('scanning');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Suggest 3 to 5 short, relevant tags for a family document. Title: "${newDocTitle}", Category: "${newDocType}".`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.STRING,
            },
            description: "An array of short, relevant tags for the document.",
          },
        },
      });
      
      const tags = JSON.parse(response.text || "[]");
      setSuggestedTags(tags);
      setSelectedTags(tags); // Auto-select suggested tags by default
      setUploadStep('tags');
    } catch (err) {
      console.error("AI Tag generation failed", err);
      // Fallback to tags step even if scan fails for demo purposes
      setSuggestedTags(['Important', newDocType]);
      setSelectedTags(['Important']);
      setUploadStep('tags');
    }
  };

  const handleSaveDocument = async () => {
    setIsSaving(true);
    try {
      const res = await api.fetch('/api/backpack', {
        method: 'POST',
        body: JSON.stringify({
          title: newDocTitle,
          type: newDocType,
          date: new Date().toISOString().split('T')[0],
          size: '1.2 MB', // Mock size
          tags: selectedTags
        })
      });
      const data = await res.json();
      if (data.success) {
        setIsUploadModalOpen(false);
        setUploadStep('details');
        setNewDocTitle('');
        setSelectedTags([]);
        fetchDocuments();
      } else {
        throw new Error(data.message || 'Failed to save document');
      }
    } catch (err) {
      console.error("Save failed", err);
      alert("Failed to save document.");
    } finally {
      setIsSaving(false);
    }
  };

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const addCustomTag = () => {
    if (customTag.trim() && !selectedTags.includes(customTag.trim())) {
      setSelectedTags([...selectedTags, customTag.trim()]);
      setCustomTag('');
    }
  };

  const filteredDocuments = documents.filter(doc => 
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (doc.tags && doc.tags.some((tag: string) => tag.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 max-w-6xl mx-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-black tracking-tight">Digital Backpack</h1>
          <p className="text-[14px] text-[#666666] mt-1">Searchable archive of all your family's documents.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              setUploadStep('details');
              setNewDocTitle('');
              setSuggestedTags([]);
              setSelectedTags([]);
              setIsUploadModalOpen(true);
            }}
            className="inline-flex items-center px-4 py-2 bg-black text-white text-[13px] font-medium rounded-lg hover:bg-[#333333] transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            Upload Document
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-[#999999]" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-9 pr-3 py-2 border border-[#E5E5E5] rounded-lg leading-5 bg-white placeholder-[#999999] focus:outline-none focus:ring-1 focus:ring-black focus:border-black sm:text-[13px] transition-colors shadow-sm"
            placeholder="Search documents or tags..."
          />
        </div>
        <button className="inline-flex items-center px-3 py-2 bg-white border border-[#E5E5E5] text-[#111111] text-[13px] font-medium rounded-lg hover:bg-[#FAFAFA] transition-colors shadow-sm">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-center gap-3 text-red-700 shadow-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-[13px] font-medium">{error}</p>
        </div>
      )}

      <div className="bg-white rounded-xl border border-[#E5E5E5] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#E5E5E5]">
            <thead className="bg-[#FAFAFA]">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-[11px] font-mono text-[#999999] uppercase tracking-widest">
                  Document Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-[11px] font-mono text-[#999999] uppercase tracking-widest">
                  Category
                </th>
                <th scope="col" className="px-6 py-3 text-left text-[11px] font-mono text-[#999999] uppercase tracking-widest">
                  Tags
                </th>
                <th scope="col" className="px-6 py-3 text-left text-[11px] font-mono text-[#999999] uppercase tracking-widest">
                  Date Added
                </th>
                <th scope="col" className="px-6 py-3 text-left text-[11px] font-mono text-[#999999] uppercase tracking-widest">
                  Size
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-[#E5E5E5]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <Loader2 className="w-8 h-8 text-[#CCCCCC] animate-spin mx-auto" />
                  </td>
                </tr>
              ) : filteredDocuments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="w-12 h-12 rounded-full bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-center mx-auto mb-4">
                      <Briefcase className="w-6 h-6 text-[#999999]" />
                    </div>
                    <h3 className="text-[15px] font-medium text-black">No documents found</h3>
                    <p className="text-[14px] text-[#666666] mt-1">Try adjusting your search query.</p>
                  </td>
                </tr>
              ) : (
                filteredDocuments.map((doc, i) => (
                  <motion.tr 
                    key={doc.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="hover:bg-[#FAFAFA] transition-colors group cursor-pointer"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-center group-hover:border-black transition-colors">
                          <FileText className="h-5 w-5 text-[#666666] group-hover:text-black transition-colors" />
                        </div>
                        <div className="ml-4">
                          <div className="text-[14px] font-medium text-black">{doc.title}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2.5 py-1 inline-flex text-[11px] font-mono uppercase tracking-widest leading-5 rounded border border-[#E5E5E5] bg-[#F5F5F5] text-[#666666]">
                        {doc.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {doc.tags && doc.tags.length > 0 ? (
                          doc.tags.map((tag: string, idx: number) => (
                            <span key={idx} className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-[#F0F0F0] text-[#333333]">
                              {tag}
                            </span>
                          ))
                        ) : (
                          <span className="text-[12px] text-[#999999] italic">No tags</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-[13px] text-[#666666]">
                      {doc.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-[13px] text-[#666666]">
                      {doc.size}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-[#666666] hover:text-black hover:bg-[#EBEBEB] rounded transition-colors">
                          <Download className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-[#666666] hover:text-black hover:bg-[#EBEBEB] rounded transition-colors">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {isUploadModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => !isSaving && setIsUploadModalOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md relative z-10 overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="flex items-center justify-between p-5 border-b border-[#E5E5E5]">
                <h2 className="text-lg font-semibold text-black">Upload Document</h2>
                <button 
                  onClick={() => !isSaving && setIsUploadModalOpen(false)}
                  className="p-2 text-[#666666] hover:text-black hover:bg-[#F5F5F5] rounded-full transition-colors"
                  disabled={isSaving}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto">
                {uploadStep === 'details' && (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-[13px] font-medium text-black mb-1.5">Document Title</label>
                      <input 
                        type="text" 
                        value={newDocTitle}
                        onChange={(e) => setNewDocTitle(e.target.value)}
                        className="w-full px-3 py-2 border border-[#E5E5E5] rounded-lg text-[14px] focus:outline-none focus:ring-1 focus:ring-black focus:border-black"
                        placeholder="e.g., Tommy's Permission Slip"
                        autoFocus
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-black mb-1.5">Category</label>
                      <select 
                        value={newDocType}
                        onChange={(e) => setNewDocType(e.target.value)}
                        className="w-full px-3 py-2 border border-[#E5E5E5] rounded-lg text-[14px] focus:outline-none focus:ring-1 focus:ring-black focus:border-black bg-white"
                      >
                        <option value="School">School</option>
                        <option value="Medical">Medical</option>
                        <option value="Financial">Financial</option>
                        <option value="General">General</option>
                      </select>
                    </div>
                    <div className="pt-4">
                      <button 
                        onClick={handleScanDocument}
                        disabled={!newDocTitle.trim()}
                        className="w-full py-2.5 bg-black text-white text-[14px] font-medium rounded-lg hover:bg-[#333333] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <Loader2 className="w-4 h-4 hidden" />
                        Continue to AI Tagging
                      </button>
                    </div>
                  </div>
                )}

                {uploadStep === 'scanning' && (
                  <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#F5F5F5] flex items-center justify-center mb-2 relative">
                      <div className="absolute inset-0 border-2 border-black/10 rounded-full"></div>
                      <div className="absolute inset-0 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                      <TagIcon className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-medium text-black">AI is analyzing document...</h3>
                      <p className="text-[14px] text-[#666666] mt-1">Extracting relevant tags and categories.</p>
                    </div>
                  </div>
                )}

                {uploadStep === 'tags' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-[15px] font-medium text-black mb-1">AI Suggested Tags</h3>
                      <p className="text-[13px] text-[#666666] mb-4">Select the tags that apply to this document.</p>
                      
                      <div className="flex flex-wrap gap-2 mb-6">
                        {suggestedTags.map(tag => {
                          const isSelected = selectedTags.includes(tag);
                          return (
                            <button
                              key={tag}
                              onClick={() => toggleTag(tag)}
                              className={`inline-flex items-center px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors border ${
                                isSelected 
                                  ? 'bg-black text-white border-black' 
                                  : 'bg-white text-[#666666] border-[#E5E5E5] hover:border-black hover:text-black'
                              }`}
                            >
                              {isSelected && <Check className="w-3.5 h-3.5 mr-1.5" />}
                              {tag}
                            </button>
                          );
                        })}
                        {suggestedTags.length === 0 && (
                          <span className="text-[13px] text-[#999999] italic">No tags suggested.</span>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E5E5E5]">
                      <label className="block text-[13px] font-medium text-black mb-1.5">Add Custom Tag</label>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          value={customTag}
                          onChange={(e) => setCustomTag(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && addCustomTag()}
                          className="flex-1 px-3 py-2 border border-[#E5E5E5] rounded-lg text-[14px] focus:outline-none focus:ring-1 focus:ring-black focus:border-black"
                          placeholder="e.g., 2026"
                        />
                        <button 
                          onClick={addCustomTag}
                          disabled={!customTag.trim()}
                          className="px-4 py-2 bg-[#F5F5F5] text-black text-[13px] font-medium rounded-lg hover:bg-[#EBEBEB] transition-colors disabled:opacity-50"
                        >
                          Add
                        </button>
                      </div>
                    </div>

                    {selectedTags.filter(t => !suggestedTags.includes(t)).length > 0 && (
                      <div className="mt-4">
                        <p className="text-[12px] font-medium text-[#999999] uppercase tracking-wider mb-2">Custom Tags</p>
                        <div className="flex flex-wrap gap-2">
                          {selectedTags.filter(t => !suggestedTags.includes(t)).map(tag => (
                            <button
                              key={tag}
                              onClick={() => toggleTag(tag)}
                              className="inline-flex items-center px-3 py-1.5 rounded-full text-[13px] font-medium bg-black text-white border border-black"
                            >
                              <Check className="w-3.5 h-3.5 mr-1.5" />
                              {tag}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-6 flex gap-3">
                      <button 
                        onClick={() => setUploadStep('details')}
                        disabled={isSaving}
                        className="w-1/3 py-2.5 bg-[#F5F5F5] text-[#666666] text-[14px] font-medium rounded-lg hover:bg-[#EBEBEB] hover:text-black transition-colors disabled:opacity-50"
                      >
                        Back
                      </button>
                      <button 
                        onClick={handleSaveDocument}
                        disabled={isSaving}
                        className="w-2/3 py-2.5 bg-black text-white text-[14px] font-medium rounded-lg hover:bg-[#333333] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                        {isSaving ? 'Saving...' : 'Save Document'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
