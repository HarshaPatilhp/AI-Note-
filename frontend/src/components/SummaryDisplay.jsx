import React, { useState } from 'react';
import { Copy, Download, Share2, Clipboard, List, Type, Hash, Check, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SummaryDisplay = ({ data }) => {
  const [activeTab, setActiveTab] = useState('medium');
  const [copied, setCopied] = useState(false);

  const tabs = [
    { id: 'short', label: 'Short', icon: <Hash size={18} /> },
    { id: 'medium', label: 'Medium', icon: <Type size={18} /> },
    { id: 'detailed', label: 'Detailed', icon: <List size={18} /> },
    { id: 'bullets', label: 'Highlights', icon: <List size={18} /> },
    { id: 'original', label: 'Original', icon: <FileText size={18} /> },
  ];

  const handleCopy = () => {
    let textToCopy = '';
    if (activeTab === 'short') textToCopy = data.short_summary;
    else if (activeTab === 'medium') textToCopy = data.medium_summary;
    else if (activeTab === 'detailed') textToCopy = data.detailed_summary;
    else if (activeTab === 'bullets') textToCopy = data.bullet_points.join('\n');
    else if (activeTab === 'original') textToCopy = data.original_text;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentContent = () => {
    switch (activeTab) {
      case 'short': return <p className="text-xl font-semibold leading-relaxed animate-fade-in">{data.short_summary}</p>;
      case 'medium': return <p className="text-lg leading-relaxed animate-fade-in opacity-90">{data.medium_summary}</p>;
      case 'detailed': return <p className="text-base leading-loose animate-fade-in opacity-80">{data.detailed_summary}</p>;
      case 'bullets': return (
        <ul className="space-y-4 animate-fade-in">
          {data.bullet_points.map((pt, i) => (
            <motion.li 
              key={i} 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-3 items-start"
            >
              <div className="w-6 h-6 bg-primary-500/20 rounded-full flex items-center justify-center shrink-0 mt-1">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
              </div>
              <span className="text-lg ">{pt}</span>
            </motion.li>
          ))}
        </ul>
      );
      case 'original': return <p className="text-base leading-relaxed opacity-70 whitespace-pre-wrap">{data.original_text}</p>;
      default: return null;
    }
  };

  return (
    <div className="glass rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8 animate-slide-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/5 self-start">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-6 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2
                ${activeTab === tab.id 
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30' 
                  : 'hover:bg-white/10 opacity-70 hover:opacity-100'}
              `}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={handleCopy}
            className="group flex items-center gap-2 bg-white/5 hover:bg-white/10 px-5 py-2.5 rounded-xl border border-white/10 transition-all font-semibold"
          >
            {copied ? <Check size={18} className="text-green-400" /> : <Clipboard size={18} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button className="flex items-center gap-2 bg-primary-500 hover:bg-primary-600 px-5 py-2.5 rounded-xl border border-primary-400 shadow-xl shadow-primary-500/20 transition-all font-bold text-white">
            <Download size={18} />
            PDF
          </button>
        </div>
      </div>

      <div className="min-h-[300px] bg-white/5 rounded-2xl p-8 border border-white/5 leading-relaxed overflow-y-auto max-h-[500px]">
        {currentContent()}
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Hash size={20} className="text-primary-500" />
          Keywords
        </h3>
        <div className="flex flex-wrap gap-3">
          {data.keywords.map((kw, i) => (
            <motion.span 
              key={i} 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-primary-500/50 hover:bg-primary-500/10 cursor-default transition-all text-sm font-medium"
            >
              {kw}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
};
