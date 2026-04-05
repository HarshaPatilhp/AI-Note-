import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Navbar } from './components/Navbar';
import { FileUploader } from './components/FileUploader';
import { SummaryDisplay } from './components/SummaryDisplay';
import { Loader } from './components/Loader';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, FileText, Type, CircleHelp, CircleAlert, Sparkles, Languages, Settings2 } from 'lucide-react';

const API_BASE = "http://localhost:8000";

function App() {
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [lang, setLang] = useState('English');
  const [length, setLength] = useState(0.5);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text && !file) {
      setError("Please provide some text or a PDF file.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    if (file) {
      formData.append('file', file);
    } else {
      formData.append('text', text);
    }
    formData.append('language', lang);
    formData.append('length_ratio', length);

    try {
      const response = await axios.post(`${API_BASE}/summarize`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || "Something went wrong. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen selection:bg-primary-500 selection:text-white pb-20">
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 pt-16 space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-2xl mx-auto animate-fade-in">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tight leading-tight"
          >
            Smarter Notes, <span className="text-gradient">Instant Insights.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl opacity-60 font-medium leading-relaxed"
          >
            Summarize long documents, PDFs, and lectures with cutting-edge AI. 
            Get bullet points and keywords in seconds.
          </motion.p>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Input Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass rounded-3xl p-6 border border-white/10 shadow-xl space-y-6">
              <div className="space-y-4">
                <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/5">
                  <button 
                    onClick={() => setFile(null)}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all ${!file ? 'bg-primary-500 shadow-lg text-white' : 'opacity-60 hover:opacity-100'}`}
                  >
                    <Type size={18} />
                    Text
                  </button>
                  <button 
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all ${file ? 'bg-primary-500 shadow-lg text-white' : 'opacity-60 hover:opacity-100'}`}
                  >
                    <FileText size={18} />
                    PDF
                  </button>
                </div>
                
                {file ? (
                  <FileUploader onFileChange={setFile} selectedFile={file} onRemove={() => setFile(null)} />
                ) : (
                  <textarea
                    placeholder="Paste your long text here..."
                    className="w-full h-80 bg-white/5 border border-white/10 rounded-2xl p-6 focus:ring-2 focus:ring-primary-500/50 outline-none transition-all placeholder:opacity-30 resize-none text-lg font-medium leading-relaxed"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                  />
                )}
              </div>

              {/* Options */}
              <div className="space-y-4 border-t border-white/10 pt-6">
                <div className="flex flex-col gap-4">
                  <label className="flex items-center gap-2 font-bold opacity-80">
                    <Languages size={18} className="text-primary-500" />
                    Language
                  </label>
                  <select 
                    value={lang}
                    onChange={(e) => setLang(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500/50 transition-all font-bold"
                  >
                    <option className="bg-slate-900" value="English">English</option>
                    <option className="bg-slate-900" value="Spanish">Spanish</option>
                    <option className="bg-slate-900" value="French">French</option>
                    <option className="bg-slate-900" value="German">German</option>
                    <option className="bg-slate-900" value="Hindi">Hindi</option>
                  </select>
                </div>

                <div className="flex flex-col gap-4 pt-2">
                  <div className="flex justify-between items-center">
                    <label className="flex items-center gap-2 font-bold opacity-80">
                      <Settings2 size={18} className="text-primary-500" />
                      Summary Length
                    </label>
                    <span className="text-xs bg-primary-500/10 px-2 py-1 rounded text-primary-500 font-bold uppercase tracking-wider">
                      {length < 0.4 ? 'Short' : length < 0.7 ? 'Medium' : 'Detailed'}
                    </span>
                  </div>
                  <input 
                    type="range" 
                    min="0.1" max="0.9" step="0.1"
                    value={length}
                    onChange={(e) => setLength(parseFloat(e.target.value))}
                    className="w-full accent-primary-500 h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              <button
                disabled={loading}
                onClick={handleSubmit}
                className={`
                  w-full py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all
                  ${loading 
                    ? 'bg-slate-700/50 cursor-not-allowed opacity-50' 
                    : 'bg-primary-500 hover:bg-primary-600 shadow-2xl shadow-primary-500/30 text-white hover:scale-[1.02] active:scale-[0.98]'
                  }
                `}
              >
                {loading ? <Sparkles size={24} className="animate-pulse" /> : <Send size={24} />}
                {loading ? 'Processing...' : 'Summarize Magic'}
              </button>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-500 font-semibold"
                >
                  <CircleAlert size={20} />
                  {error}
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Result Section */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div 
                  key="loader"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Loader />
                </motion.div>
              ) : result ? (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <SummaryDisplay data={result} />
                </motion.div>
              ) : (
                <motion.div 
                  key="placeholder"
                  className="h-full min-h-[600px] bg-white/5 border border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center text-center p-12 opacity-40 group"
                >
                  <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Sparkles size={48} />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Ready to summarize</h3>
                  <p className="max-w-xs font-medium">Input some text or upload a PDF on the left to see the AI magic happens here.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      {/* Background Decor */}
      <div className="fixed -z-10 top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary-500 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600 rounded-full blur-[100px]"></div>
      </div>
    </div>
  );
}

export default App;
