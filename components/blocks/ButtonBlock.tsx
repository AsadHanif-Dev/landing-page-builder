'use client';

import React from 'react';
import { ButtonComponent as ButtonType } from '@/types';

interface ButtonComponentProps {
  component: ButtonType;
  isSelected: boolean;
  onUpdate: (updates: Partial<ButtonType>) => void;
}

export const ButtonComponent: React.FC<ButtonComponentProps> = ({
  component,
  isSelected,
  onUpdate,
}) => {
  const getButtonClasses = () => {
    const variantClasses = {
      primary: 'bg-blue-500 text-white hover:bg-blue-600',
      secondary: 'bg-gray-500 text-white hover:bg-gray-600',
      outline: 'bg-transparent text-blue-500 border-2 border-blue-500 hover:bg-blue-50',
    };

    const sizeClasses = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    };

    return `${variantClasses[component.variant]} ${sizeClasses[component.size]} rounded-md font-medium transition-all inline-block`;
  };

  return (
    <div className="w-full">
      <div style={{ textAlign: component.alignment }}>
        <a href={component.link} className={getButtonClasses()}>
          {component.text}
        </a>
      </div>
      {isSelected && (
        <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Button Text</label>
            <input
              type="text"
              value={component.text}
              onChange={(e) => onUpdate({ text: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Link URL</label>
            <input
              type="text"
              value={component.link}
              onChange={(e) => onUpdate({ link: e.target.value })}
              placeholder="https://example.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Variant</label>
            <select
              value={component.variant}
              onChange={(e) => onUpdate({ variant: e.target.value as 'primary' | 'secondary' | 'outline' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="primary">Primary</option>
              <option value="secondary">Secondary</option>
              <option value="outline">Outline</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Size</label>
            <select
              value={component.size}
              onChange={(e) => onUpdate({ size: e.target.value as 'sm' | 'md' | 'lg' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="sm">Small</option>
              <option value="md">Medium</option>
              <option value="lg">Large</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Alignment</label>
            <select
              value={component.alignment}
              onChange={(e) => onUpdate({ alignment: e.target.value as 'left' | 'center' | 'right' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
};
