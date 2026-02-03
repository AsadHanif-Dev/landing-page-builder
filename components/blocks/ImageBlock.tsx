'use client';

import React from 'react';
import { ImageComponent as ImageType } from '@/types';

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
    <div className="w-full">
      <div style={{ textAlign: component.alignment }}>
        <img
          src={component.src}
          alt={component.alt}
          style={{
            width: component.width,
            height: component.height,
            display: component.alignment === 'center' ? 'inline-block' : 'block',
          }}
          className="max-w-full"
        />
      </div>
      {isSelected && (
        <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Image URL</label>
            <input
              type="text"
              value={component.src}
              onChange={(e) => onUpdate({ src: e.target.value })}
              placeholder="https://example.com/image.jpg"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Alt Text</label>
            <input
              type="text"
              value={component.alt}
              onChange={(e) => onUpdate({ alt: e.target.value })}
              placeholder="Image description"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Width</label>
              <input
                type="text"
                value={component.width}
                onChange={(e) => onUpdate({ width: e.target.value })}
                placeholder="100%, 400px"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Height</label>
              <input
                type="text"
                value={component.height}
                onChange={(e) => onUpdate({ height: e.target.value })}
                placeholder="auto, 300px"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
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
