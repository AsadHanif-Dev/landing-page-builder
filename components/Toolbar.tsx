'use client';

import React from 'react';
import { 
  Monitor, 
  Tablet, 
  Smartphone, 
  Download, 
  Trash2, 
  Save,
  Undo,
  Redo,
  Eye,
  Settings,
  Sparkles
} from 'lucide-react';
import { ViewMode } from '@/types';

interface ToolbarProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onExport: () => void;
  onClear: () => void;
  onSave: () => void;
  canUndo?: boolean;
  canRedo?: boolean;
  onUndo?: () => void;
  onRedo?: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  viewMode,
  onViewModeChange,
  onExport,
  onClear,
  onSave,
  canUndo = false,
  canRedo = false,
  onUndo = () => {},
  onRedo = () => {},
}) => {
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 shadow-sm">
      {/* Left Section - Branding */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Sparkles size={18} strokeWidth={2.5} className="text-white" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-sm font-semibold text-gray-900 leading-tight">
              Page Builder
            </h1>
            <span className="text-xs text-muted-foreground leading-tight">
              Untitled Project
            </span>
          </div>
        </div>

        {/* Undo/Redo */}
        <div className="flex items-center gap-1 ml-4 pl-4 border-l border-gray-200">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className="p-2 rounded-md text-gray-600 hover:bg-gray-100 hover:text-gray-900 
              disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent
              transition-all duration-150 focus-visible:ring-2 focus-visible:ring-primary"
            title="Undo (Ctrl+Z)"
            aria-label="Undo"
          >
            <Undo size={18} strokeWidth={2} />
          </button>
          <button
            onClick={onRedo}
            disabled={!canRedo}
            className="p-2 rounded-md text-gray-600 hover:bg-gray-100 hover:text-gray-900 
              disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent
              transition-all duration-150 focus-visible:ring-2 focus-visible:ring-primary"
            title="Redo (Ctrl+Y)"
            aria-label="Redo"
          >
            <Redo size={18} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Center Section - View Mode Toggle */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-0.5 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => onViewModeChange('desktop')}
            className={`
              p-2 rounded-md transition-all duration-150
              ${viewMode === 'desktop'
                ? 'bg-white text-primary shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }
            `}
            title="Desktop View"
            aria-label="Desktop View"
            aria-pressed={viewMode === 'desktop'}
          >
            <Monitor size={18} strokeWidth={2} />
          </button>
          <button
            onClick={() => onViewModeChange('tablet')}
            className={`
              p-2 rounded-md transition-all duration-150
              ${viewMode === 'tablet'
                ? 'bg-white text-primary shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }
            `}
            title="Tablet View"
            aria-label="Tablet View"
            aria-pressed={viewMode === 'tablet'}
          >
            <Tablet size={18} strokeWidth={2} />
          </button>
          <button
            onClick={() => onViewModeChange('mobile')}
            className={`
              p-2 rounded-md transition-all duration-150
              ${viewMode === 'mobile'
                ? 'bg-white text-primary shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }
            `}
            title="Mobile View"
            aria-label="Mobile View"
            aria-pressed={viewMode === 'mobile'}
          >
            <Smartphone size={18} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Right Section - Action Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={onSave}
          className="flex items-center gap-2 px-3 py-1.5 
            text-gray-700 hover:bg-gray-100 rounded-lg 
            transition-all duration-150 border border-gray-200
            focus-visible:ring-2 focus-visible:ring-primary"
          title="Save to localStorage"
        >
          <Save size={16} strokeWidth={2} />
          <span className="text-sm font-medium">Save</span>
        </button>

        <button
          onClick={onClear}
          className="p-2 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg 
            transition-all duration-150 focus-visible:ring-2 focus-visible:ring-red-500"
          title="Clear all components"
          aria-label="Clear all"
        >
          <Trash2 size={16} strokeWidth={2} />
        </button>

        <div className="w-px h-6 bg-gray-200 mx-1"></div>

        <button
          className="flex items-center gap-2 px-3 py-1.5 
            text-gray-700 hover:bg-gray-100 rounded-lg 
            transition-all duration-150 border border-gray-200
            focus-visible:ring-2 focus-visible:ring-primary"
          title="Preview"
        >
          <Eye size={16} strokeWidth={2} />
          <span className="text-sm font-medium">Preview</span>
        </button>

        <button
          onClick={onExport}
          className="flex items-center gap-2 px-4 py-1.5 
            bg-primary text-white rounded-lg 
            hover:bg-primary-hover transition-all duration-150
            shadow-sm hover:shadow-md
            focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          title="Export as HTML"
        >
          <Download size={16} strokeWidth={2} />
          <span className="text-sm font-medium">Export</span>
        </button>
      </div>
    </header>
  );
};
