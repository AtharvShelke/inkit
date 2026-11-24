'use client';

import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  ImageIcon,
  X,
  RefreshCw,
  Check,
  Copy,
  ExternalLink,
  Edit3,
  AlertCircle,
  Plus,
} from 'lucide-react';

export interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  label?: string;
  helperText?: string;
  placeholder?: string;
  aspectRatio?: 'video' | 'square' | 'auto';
  accept?: string;
  required?: boolean;
}

export function ImageUploader({
  value,
  onChange,
  folder = 'general',
  label,
  helperText,
  placeholder = '/media/uploads/example.webp',
  aspectRatio = 'auto',
  accept = 'image/png,image/jpeg,image/webp,image/svg+xml,image/gif',
  required = false,
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showManualInput, setShowManualInput] = useState(false);
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (file: File) => {
    if (!file) return;
    setUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);
    formData.append('altText', file.name.replace(/\.[^/.]+$/, ''));

    try {
      const res = await fetch('/api/admin/media', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to upload image');
      }

      onChange(data.publicUrl);
    } catch (err: any) {
      console.error('Image upload error:', err);
      setError(err.message || 'Error uploading file');
    } finally {
      setUploading(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleUpload(e.target.files[0]);
      e.target.value = '';
    }
  };

  const copyUrl = () => {
    if (!value) return;
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex items-center justify-between">
          <label className="block text-xs font-medium text-slate-700">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
          <button
            type="button"
            onClick={() => setShowManualInput(!showManualInput)}
            className="text-[11px] text-[#22A9A2] hover:text-[#1b8c86] font-medium transition-colors"
          >
            {showManualInput ? 'Hide URL field' : 'Enter URL manually'}
          </button>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-1.5 p-2 rounded bg-rose-50 border border-rose-200 text-rose-700 text-xs">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{error}</span>
          <button
            type="button"
            onClick={() => setError(null)}
            className="ml-auto text-rose-500 hover:text-rose-700"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Preview Card if Value Exists */}
      {value ? (
        <div className="flex items-center gap-3 p-2 bg-slate-50 border border-slate-200/80 rounded-lg group">
          <div
            className={`w-14 h-14 rounded-md overflow-hidden bg-white border border-slate-200 shrink-0 relative flex items-center justify-center ${
              aspectRatio === 'video' ? 'w-20 h-12' : ''
            }`}
          >
            <img
              src={value}
              alt="Uploaded Preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <ImageIcon className="w-5 h-5 text-slate-300 absolute -z-10" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-mono font-medium text-slate-800 truncate" title={value}>
              {value}
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">Asset saved to /{folder}</p>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={copyUrl}
              title="Copy URL"
              className="p-1 text-slate-400 hover:text-slate-700 hover:bg-white rounded transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              title="Replace image"
              className="p-1 text-slate-400 hover:text-[#22A9A2] hover:bg-white rounded transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${uploading ? 'animate-spin text-[#22A9A2]' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => onChange('')}
              title="Remove image"
              className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        /* Dropzone if No Image */
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-lg p-3.5 text-center cursor-pointer transition-all duration-150 flex flex-col items-center justify-center gap-1.5 ${
            dragActive
              ? 'border-[#22A9A2] bg-[#22A9A2]/5'
              : 'border-slate-200/90 hover:border-[#22A9A2]/60 hover:bg-slate-50/70 bg-white'
          }`}
        >
          {uploading ? (
            <div className="py-2 flex items-center gap-2 text-xs text-slate-500">
              <RefreshCw className="w-4 h-4 animate-spin text-[#22A9A2]" />
              <span>Uploading asset to /{folder}…</span>
            </div>
          ) : (
            <>
              <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:text-[#22A9A2]">
                <UploadCloud className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-700">
                  <span className="text-[#22A9A2] hover:underline">Click to browse</span> or drag and drop
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  PNG, JPG, WebP, SVG (saved to /media/{folder})
                </p>
              </div>
            </>
          )}
        </div>
      )}

      {/* Manual Path Input (Toggleable or when requested) */}
      {showManualInput && (
        <div className="pt-1">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
          />
        </div>
      )}

      {helperText && !error && (
        <p className="text-[11px] text-slate-400">{helperText}</p>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}

export interface MultiImageUploaderProps {
  values: string[];
  onChange: (urls: string[]) => void;
  folder?: string;
  label?: string;
  helperText?: string;
}

export function MultiImageUploader({
  values,
  onChange,
  folder = 'gallery',
  label,
  helperText,
}: MultiImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadFiles = async (files: FileList | File[]) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);

    const uploadedUrls: string[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append('file', file);
        formData.append('folder', folder);
        formData.append('altText', file.name.replace(/\.[^/.]+$/, ''));

        const res = await fetch('/api/admin/media', {
          method: 'POST',
          body: formData,
        });

        if (res.ok) {
          const data = await res.json();
          uploadedUrls.push(data.publicUrl);
        }
      }

      if (uploadedUrls.length > 0) {
        onChange([...values, ...uploadedUrls]);
      }
    } catch (err: any) {
      setError(err.message || 'Error uploading files');
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = (index: number) => {
    const updated = [...values];
    updated.splice(index, 1);
    onChange(updated);
  };

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between">
          <label className="block text-xs font-medium text-slate-700">{label}</label>
          <span className="text-xs font-mono text-slate-400">{values.length} photos</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-1.5 p-2 rounded bg-rose-50 border border-rose-200 text-rose-700 text-xs">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{error}</span>
          <button type="button" onClick={() => setError(null)} className="ml-auto text-rose-500 hover:text-rose-700">
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Grid of uploaded images */}
      {values.length > 0 && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-48 overflow-y-auto p-1.5 bg-slate-50 border border-slate-200/80 rounded-lg">
          {values.map((url, idx) => (
            <div key={`${url}-${idx}`} className="relative group aspect-square rounded-md overflow-hidden bg-white border border-slate-200">
              <img src={url} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-slate-900/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  className="p-1 rounded bg-rose-600 text-white hover:bg-rose-700 transition-colors"
                  title="Remove photo"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Multi-Dropzone */}
      <div
        onDragEnter={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setDragActive(false);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          if (e.dataTransfer.files) handleUploadFiles(e.dataTransfer.files);
        }}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-lg p-3 text-center cursor-pointer transition-colors flex items-center justify-center gap-2 ${
          dragActive
            ? 'border-[#22A9A2] bg-[#22A9A2]/5'
            : 'border-slate-200 hover:border-[#22A9A2]/60 hover:bg-slate-50/70 bg-white'
        }`}
      >
        {uploading ? (
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#22A9A2]" />
            <span>Uploading selected photos to /{folder}…</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            <Plus className="w-3.5 h-3.5 text-[#22A9A2]" />
            <span>
              <strong className="text-[#22A9A2] font-semibold">Upload photos</strong> or drop multiple images here
            </span>
          </div>
        )}
      </div>

      {helperText && <p className="text-[11px] text-slate-400">{helperText}</p>}

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        onChange={(e) => {
          if (e.target.files) handleUploadFiles(e.target.files);
          e.target.value = '';
        }}
        className="hidden"
      />
    </div>
  );
}
