'use client';

import React, { useEffect, useState, useRef } from 'react';
import {
  Trash2,
  Copy,
  ArrowUp,
  ArrowDown,
  Settings,
  GripVertical,
  Eye,
  EyeOff,
} from 'lucide-react';

interface FloatingToolbarProps {
  componentId: string;
  onDelete: () => void;
  onDuplicate?: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onToggleVisibility?: () => void;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
  isVisible?: boolean;
  // Includes null: useRef<T>(null) produces RefObject<T | null> under the
  // React 19 types, so requiring a non-null ref here failed the build.
  targetRef?: React.RefObject<HTMLElement | null>;
}

export const FloatingToolbar: React.FC<FloatingToolbarProps> = ({
  componentId,
  onDelete,
  onDuplicate,
  onMoveUp,
  onMoveDown,
  onToggleVisibility,
  canMoveUp = true,
  canMoveDown = true,
  isVisible = true,
  targetRef,
}) => {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const toolbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (targetRef?.current && toolbarRef.current) {
      const targetRect = targetRef.current.getBoundingClientRect();
      const toolbarRect = toolbarRef.current.getBoundingClientRect();
      
      // Position above the component, centered
      setPosition({
        top: targetRect.top - toolbarRect.height - 8,
        left: targetRect.left + (targetRect.width / 2) - (toolbarRect.width / 2),
      });
    }
  }, [targetRef, componentId]);

  return (
    <div
      ref={toolbarRef}
      className="fixed z-50 animate-in fade-in slide-in-from-top-1 duration-150"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
      }}
    >
      <div className="flex items-center gap-0.5 bg-gray-900 text-white rounded-lg shadow-xl px-1.5 py-1.5 border border-gray-700">
        {/* Drag Handle */}
        <div className="flex items-center px-2 text-gray-400 cursor-grab active:cursor-grabbing">
          <GripVertical size={16} strokeWidth={2} />
        </div>

        <div className="w-px h-5 bg-gray-700"></div>

        {/* Move Up */}
        {onMoveUp && (
          <button
            onClick={onMoveUp}
            disabled={!canMoveUp}
            className="p-1.5 rounded-md hover:bg-gray-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            title="Move Up"
            aria-label="Move component up"
          >
            <ArrowUp size={16} strokeWidth={2} />
          </button>
        )}

        {/* Move Down */}
        {onMoveDown && (
          <button
            onClick={onMoveDown}
            disabled={!canMoveDown}
            className="p-1.5 rounded-md hover:bg-gray-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            title="Move Down"
            aria-label="Move component down"
          >
            <ArrowDown size={16} strokeWidth={2} />
          </button>
        )}

        {(onMoveUp || onMoveDown) && <div className="w-px h-5 bg-gray-700"></div>}

        {/* Duplicate */}
        {onDuplicate && (
          <button
            onClick={onDuplicate}
            className="p-1.5 rounded-md hover:bg-gray-800 transition-colors"
            title="Duplicate"
            aria-label="Duplicate component"
          >
            <Copy size={16} strokeWidth={2} />
          </button>
        )}

        {/* Visibility Toggle */}
        {onToggleVisibility && (
          <button
            onClick={onToggleVisibility}
            className="p-1.5 rounded-md hover:bg-gray-800 transition-colors"
            title={isVisible ? 'Hide' : 'Show'}
            aria-label={isVisible ? 'Hide component' : 'Show component'}
          >
            {isVisible ? <Eye size={16} strokeWidth={2} /> : <EyeOff size={16} strokeWidth={2} />}
          </button>
        )}

        <div className="w-px h-5 bg-gray-700"></div>

        {/* Delete */}
        <button
          onClick={onDelete}
          className="p-1.5 rounded-md hover:bg-red-600 transition-colors text-red-400 hover:text-white"
          title="Delete"
          aria-label="Delete component"
        >
          <Trash2 size={16} strokeWidth={2} />
        </button>
      </div>

      {/* Arrow pointing down to component */}
      <div className="absolute left-1/2 -translate-x-1/2 -bottom-1">
        <div className="w-2 h-2 bg-gray-900 border-l border-b border-gray-700 rotate-45"></div>
      </div>
    </div>
  );
};
