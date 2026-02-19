'use client';

import React from 'react';
import { TextComponent as TextType } from '@/types';
import { AlignLeft, AlignCenter, AlignRight, AlignJustify } from 'lucide-react';

interface TextComponentProps {
  component: TextType;
  isSelected: boolean;
  onUpdate: (updates: Partial<TextType>) => void;
}

export const TextComponent: React.FC<TextComponentProps> = ({
  component,
  isSelected,
  onUpdate,
}) => {
  return (
    <div className="w-full py-4 px-6">
      <p
        style={{
          fontSize: component.fontSize,
          textAlign: component.alignment,
          color: component.color,
        }}
        contentEditable={isSelected}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate({ content: e.currentTarget.textContent || '' })}
        className="outline-none focus:outline-none min-h-[1.5em]"
      >
        {component.content}
      </p>
      {isSelected && (
        <div className="mt-6 pt-6 border-t border-gray-200 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Font Size</label>
            <input
              type="text"
              value={component.fontSize}
              onChange={(e) => onUpdate({ fontSize: e.target.value })}
              placeholder="e.g., 16px, 1rem"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Alignment</label>
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => onUpdate({ alignment: 'left' })}
                className={`flex-1 p-2 rounded-md transition-all ${
                  component.alignment === 'left'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <AlignLeft size={16} strokeWidth={2} className="mx-auto" />
              </button>
              <button
                onClick={() => onUpdate({ alignment: 'center' })}
                className={`flex-1 p-2 rounded-md transition-all ${
                  component.alignment === 'center'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <AlignCenter size={16} strokeWidth={2} className="mx-auto" />
              </button>
              <button
                onClick={() => onUpdate({ alignment: 'right' })}
                className={`flex-1 p-2 rounded-md transition-all ${
                  component.alignment === 'right'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <AlignRight size={16} strokeWidth={2} className="mx-auto" />
              </button>
              <button
                onClick={() => onUpdate({ alignment: 'justify' })}
                className={`flex-1 p-2 rounded-md transition-all ${
                  component.alignment === 'justify'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <AlignJustify size={16} strokeWidth={2} className="mx-auto" />
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Text Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={component.color}
                onChange={(e) => onUpdate({ color: e.target.value })}
                className="w-12 h-12 border border-gray-300 rounded-lg cursor-pointer"
              />
              <input
                type="text"
                value={component.color}
                onChange={(e) => onUpdate({ color: e.target.value })}
                className="flex-1 px-3 py-2 text-sm font-mono border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
