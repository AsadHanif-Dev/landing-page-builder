'use client';

import React from 'react';
import { ImageComponent as ImageType } from '@/types';
import { AlignLeft, AlignCenter, AlignRight, Image as ImageIcon } from 'lucide-react';

interface ImageComponentProps {
  component: ImageType;
  isSelected: boolean;
  onUpdate: (updates: Partial<ImageType>) => void;
}

export const ImageComponent: React.FC<ImageComponentProps> = ({
  component,
  isSelected,
  onUpdate,
}) => {
  return (
    <div className="w-full py-4 px-6">
      <div style={{ textAlign: component.alignment }}>
        {component.src ? (
          <img
            src={component.src}
            alt={component.alt}
            style={{
              width: component.width,
              height: component.height,
              display: component.alignment === 'center' ? 'inline-block' : 'block',
            }}
            className="max-w-full rounded-lg"
          />
        ) : (
          <div className="inline-flex flex-col items-center justify-center p-12 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg">
            <ImageIcon size={40} strokeWidth={1.5} className="text-gray-400 mb-3" />
            <p className="text-sm text-gray-500">No image selected</p>
          </div>
        )}
      </div>
      {isSelected && (
        <div className="mt-6 pt-6 border-t border-gray-200 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
            <input
              type="text"
              value={component.src}
              onChange={(e) => onUpdate({ src: e.target.value })}
              placeholder="https://example.com/image.jpg"
              className="w-full px-3 py-2 text-sm font-mono border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Alt Text</label>
            <input
              type="text"
              value={component.alt}
              onChange={(e) => onUpdate({ alt: e.target.value })}
              placeholder="Descriptive text for accessibility"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Width</label>
              <input
                type="text"
                value={component.width}
                onChange={(e) => onUpdate({ width: e.target.value })}
                placeholder="100%, 400px"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Height</label>
              <input
                type="text"
                value={component.height}
                onChange={(e) => onUpdate({ height: e.target.value })}
                placeholder="auto, 300px"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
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
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
