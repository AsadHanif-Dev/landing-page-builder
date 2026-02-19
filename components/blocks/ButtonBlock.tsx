'use client';

import React from 'react';
import { ButtonComponent as ButtonType } from '@/types';
import { AlignLeft, AlignCenter, AlignRight } from 'lucide-react';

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
      primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow-md',
      secondary: 'bg-gray-600 text-white hover:bg-gray-700 shadow-sm hover:shadow-md',
      outline: 'bg-transparent text-blue-600 border-2 border-blue-600 hover:bg-blue-50',
    };

    const sizeClasses = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-2.5 text-base',
      lg: 'px-8 py-3 text-lg',
    };

    return `${variantClasses[component.variant]} ${sizeClasses[component.size]} rounded-lg font-medium transition-all duration-150 inline-block cursor-pointer`;
  };

  return (
    <div className="w-full py-6 px-6">
      <div style={{ textAlign: component.alignment }}>
        <a 
          href={component.link} 
          className={getButtonClasses()}
          onClick={(e) => e.preventDefault()}
        >
          {component.text}
        </a>
      </div>
      {isSelected && (
        <div className="mt-6 pt-6 border-t border-gray-200 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Button Text</label>
            <input
              type="text"
              value={component.text}
              onChange={(e) => onUpdate({ text: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Link URL</label>
            <input
              type="text"
              value={component.link}
              onChange={(e) => onUpdate({ link: e.target.value })}
              placeholder="https://example.com"
              className="w-full px-3 py-2 text-sm font-mono border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Style</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => onUpdate({ variant: 'primary' })}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  component.variant === 'primary'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Primary
              </button>
              <button
                onClick={() => onUpdate({ variant: 'secondary' })}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  component.variant === 'secondary'
                    ? 'bg-gray-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Secondary
              </button>
              <button
                onClick={() => onUpdate({ variant: 'outline' })}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  component.variant === 'outline'
                    ? 'border-2 border-blue-600 text-blue-600 bg-blue-50'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Outline
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => onUpdate({ size: 'sm' })}
                className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  component.size === 'sm'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Small
              </button>
              <button
                onClick={() => onUpdate({ size: 'md' })}
                className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  component.size === 'md'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Medium
              </button>
              <button
                onClick={() => onUpdate({ size: 'lg' })}
                className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  component.size === 'lg'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Large
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Alignment</label>
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => onUpdate({ alignment: 'left' })}
                className={`flex-1 p-2 rounded-md transition-all ${
                  component.alignment === 'left'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <AlignLeft size={16} strokeWidth={2} className="mx-auto" />
              </button>
              <button
                onClick={() => onUpdate({ alignment: 'center' })}
                className={`flex-1 p-2 rounded-md transition-all ${
                  component.alignment === 'center'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <AlignCenter size={16} strokeWidth={2} className="mx-auto" />
              </button>
              <button
                onClick={() => onUpdate({ alignment: 'right' })}
                className={`flex-1 p-2 rounded-md transition-all ${
                  component.alignment === 'right'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <AlignRight size={16} strokeWidth={2} className="mx-auto" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
