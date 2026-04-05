import React, { useState, useRef } from 'react';
import { Upload, FileText, X, CheckCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FileUploader = ({ onFileChange, selectedFile, onRemove }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      onFileChange(files[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files.length > 0) {
      onFileChange(e.target.files[0]);
    }
  };

  return (
    <div className="w-full">
      {!selectedFile ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current.click()}
          className={`
            relative cursor-pointer group
            border-2 border-dashed rounded-2xl p-8 transition-all duration-300
            flex flex-col items-center justify-center gap-4
            ${isDragging 
              ? 'border-primary-500 bg-primary-500/5 shadow-2xl scale-[1.01]' 
              : 'border-white/10 bg-white/5 hover:border-primary-500/50 hover:bg-white/10 hover:shadow-lg'
            }
          `}
        >
          <input
            type="file"
            className="hidden"
            ref={fileInputRef}
            onChange={handleFileSelect}
            accept=".pdf,.txt"
          />
          <div className="w-16 h-16 bg-primary-500/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <Upload size={32} className="text-primary-500" />
          </div>
          <div className="text-center">
            <p className="font-semibold text-lg">Click to upload or drag and drop</p>
            <p className="text-sm opacity-60">PDF or Text files (max 10MB)</p>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative bg-primary-500/5 border border-primary-500/20 rounded-2xl p-6 flex items-center gap-4 animate-fade-in"
        >
          <div className="w-14 h-14 bg-primary-500/20 rounded-xl flex items-center justify-center">
            <FileText size={28} className="text-primary-500" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="font-bold truncate text-lg">{selectedFile.name}</p>
            <p className="text-sm opacity-60">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB • Ready</p>
          </div>
          <button
            onClick={onRemove}
            className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl transition-all hover:scale-110"
          >
            <X size={20} />
          </button>
        </motion.div>
      )}
    </div>
  );
};
