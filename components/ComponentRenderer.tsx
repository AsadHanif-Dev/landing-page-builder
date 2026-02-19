'use client';

import React from 'react';
import { PageComponent } from '@/types';
import { HeaderComponent } from './blocks/HeaderBlock';
import { TextComponent } from './blocks/TextBlock';
import { ImageComponent } from './blocks/ImageBlock';
import { ButtonComponent } from './blocks/ButtonBlock';
import { FormComponent } from './blocks/FormBlock';
import { ColumnsComponent } from './blocks/ColumnsBlock';
import { ContainerComponent } from './blocks/ContainerBlock';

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
      case 'columns':
        return (
          <ColumnsComponent
            component={component}
            isSelected={isSelected}
            onUpdate={onUpdate}
          />
        );
      case 'container':
        return (
          <ContainerComponent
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
        relative group transition-all duration-150 cursor-pointer
        ${isSelected 
          ? 'component-selected' 
          : 'hover:outline hover:outline-2 hover:outline-gray-300 hover:outline-offset-2'
        }
      `}
      role="button"
      tabIndex={0}
      aria-label={`${component.type} component`}
      aria-selected={isSelected}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      {renderComponent()}
    </div>
  );
};
