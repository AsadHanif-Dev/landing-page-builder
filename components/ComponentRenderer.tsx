'use client';

import React from 'react';
import { PageComponent } from '@/types';
import { HeaderComponent } from './blocks/HeaderBlock';
import { TextComponent } from './blocks/TextBlock';
import { ImageComponent } from './blocks/ImageBlock';
import { ButtonComponent } from './blocks/ButtonBlock';
import { FormComponent } from './blocks/FormBlock';

interface ComponentRendererProps {
  component: PageComponent;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (updates: Partial<PageComponent>) => void;
  onDelete: () => void;
}

export const ComponentRenderer: React.FC<ComponentRendererProps> = ({
  component,
  isSelected,
  onSelect,
  onUpdate,
  onDelete,
}) => {
  const renderComponent = () => {
    switch (component.type) {
      case 'header':
        return (
          <HeaderComponent
            component={component}
            isSelected={isSelected}
            onUpdate={onUpdate}
          />
        );
      case 'text':
        return (
          <TextComponent
            component={component}
            isSelected={isSelected}
            onUpdate={onUpdate}
          />
        );
      case 'image':
        return (
          <ImageComponent
            component={component}
            isSelected={isSelected}
            onUpdate={onUpdate}
          />
        );
      case 'button':
        return (
          <ButtonComponent
            component={component}
            isSelected={isSelected}
            onUpdate={onUpdate}
          />
        );
      case 'form':
        return (
          <FormComponent
            component={component}
            isSelected={isSelected}
            onUpdate={onUpdate}
          />
        );
      default:
        return null;
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect();
  };

  return (
    <div
      onClick={handleClick}
      className={`
        relative group mb-4 p-4 rounded-lg transition-all cursor-pointer
        ${isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:ring-2 hover:ring-gray-300'}
      `}
    >
      {renderComponent()}
      {isSelected && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-md hover:bg-red-600 transition-colors text-xs"
        >
          Delete
        </button>
      )}
    </div>
  );
};
