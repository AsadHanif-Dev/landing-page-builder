'use client';

import React, { useRef } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { PageComponent, ViewMode } from '@/types';
import { ComponentRenderer } from './ComponentRenderer';
import { FloatingToolbar } from './FloatingToolbar';
import { Layers } from 'lucide-react';

interface SortableComponentProps {
  component: PageComponent;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (updates: Partial<PageComponent>) => void;
  onDelete: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
}

const SortableComponent: React.FC<SortableComponentProps> = ({
  component,
  isSelected,
  onSelect,
  onUpdate,
  onDelete,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
}) => {
  const componentRef = useRef<HTMLDivElement>(null);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: component.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div 
      ref={(node) => {
        setNodeRef(node);
        if (node) {
          (componentRef as any).current = node;
        }
      }} 
      style={style} 
      className={`relative group ${isDragging ? 'dragging' : ''}`}
    >
      <ComponentRenderer
        component={component}
        isSelected={isSelected}
        onSelect={onSelect}
        onUpdate={onUpdate}
        onDelete={onDelete}
      />
      
      {/* Drag Handle - appears only when component is hovered or selected */}
      {!isDragging && (
        <div
          {...attributes}
          {...listeners}
          className={`
            absolute -left-8 top-1/2 -translate-y-1/2 w-6 h-6
            bg-gray-200 rounded border border-gray-300
            flex items-center justify-center
            cursor-grab active:cursor-grabbing
            opacity-0 group-hover:opacity-100 transition-opacity
            ${isSelected ? 'opacity-100' : ''}
          `}
          title="Drag to reorder"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-gray-600">
            <circle cx="3" cy="3" r="1" fill="currentColor"/>
            <circle cx="9" cy="3" r="1" fill="currentColor"/>
            <circle cx="3" cy="6" r="1" fill="currentColor"/>
            <circle cx="9" cy="6" r="1" fill="currentColor"/>
            <circle cx="3" cy="9" r="1" fill="currentColor"/>
            <circle cx="9" cy="9" r="1" fill="currentColor"/>
          </svg>
        </div>
      )}
      
      {isSelected && !isDragging && (
        <FloatingToolbar
          componentId={component.id}
          onDelete={onDelete}
          onMoveUp={onMoveUp}
          onMoveDown={onMoveDown}
          canMoveUp={canMoveUp}
          canMoveDown={canMoveDown}
          targetRef={componentRef}
        />
      )}
    </div>
  );
};

interface CanvasProps {
  components: PageComponent[];
  selectedComponentId: string | null;
  viewMode: ViewMode;
  onSelectComponent: (id: string | null) => void;
  onUpdateComponent: (id: string, updates: Partial<PageComponent>) => void;
  onDeleteComponent: (id: string) => void;
}

export const Canvas: React.FC<CanvasProps> = ({
  components,
  selectedComponentId,
  viewMode,
  onSelectComponent,
  onUpdateComponent,
  onDeleteComponent,
}) => {
  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas',
  });

  const getCanvasWidth = () => {
    switch (viewMode) {
      case 'mobile':
        return '375px';
      case 'tablet':
        return '768px';
      case 'desktop':
      default:
        return '1200px';
    }
  };

  const sortedComponents = [...components].sort((a, b) => a.order - b.order);

  const handleCanvasClick = (e: React.MouseEvent) => {
    // Deselect when clicking directly on the canvas background
    if (e.target === e.currentTarget) {
      onSelectComponent(null);
    }
  };

  const handleMoveComponent = (componentId: string, direction: 'up' | 'down') => {
    const currentIndex = sortedComponents.findIndex(c => c.id === componentId);
    if (currentIndex === -1) return;

    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= sortedComponents.length) return;

    // Swap orders
    const currentComponent = sortedComponents[currentIndex];
    const targetComponent = sortedComponents[targetIndex];
    
    onUpdateComponent(currentComponent.id, { order: targetComponent.order });
    onUpdateComponent(targetComponent.id, { order: currentComponent.order });
  };

  return (
    <div className="flex-1 canvas-grid overflow-auto" onClick={() => onSelectComponent(null)}>
      <div className="min-h-full p-8 flex items-start justify-center">
        <div
          ref={setNodeRef}
          style={{ width: getCanvasWidth() }}
          className={`
            min-h-[800px] bg-white shadow-md mx-auto rounded-xl 
            transition-all duration-200 relative
            ${isOver ? 'ring-2 ring-primary ring-offset-4' : ''}
          `}
          onClick={handleCanvasClick}
        >
          {components.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-96 gap-4">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                <Layers size={28} strokeWidth={1.5} className="text-gray-400" />
              </div>
              <div className="text-center">
                <p className="text-base font-medium text-gray-900 mb-1">
                  No components yet
                </p>
                <p className="text-sm text-gray-500">
                  Click any component in the sidebar to add it, or drag it here.
                  Ctrl+Z brings back what you cleared.
                </p>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                <span className="text-xs text-gray-400">Ready to build</span>
              </div>
            </div>
          ) : (
            <SortableContext items={sortedComponents.map(c => c.id)} strategy={verticalListSortingStrategy}>
              {sortedComponents.map((component, index) => (
                <SortableComponent
                  key={component.id}
                  component={component}
                  isSelected={selectedComponentId === component.id}
                  canMoveUp={index > 0}
                  canMoveDown={index < sortedComponents.length - 1}
                  onSelect={() => {
                    // Toggle selection - deselect if already selected
                    if (selectedComponentId === component.id) {
                      onSelectComponent(null);
                    } else {
                      onSelectComponent(component.id);
                    }
                  }}
                  onUpdate={(updates) => onUpdateComponent(component.id, updates)}
                  onDelete={() => onDeleteComponent(component.id)}
                  onMoveUp={() => handleMoveComponent(component.id, 'up')}
                  onMoveDown={() => handleMoveComponent(component.id, 'down')}
                />
              ))}
            </SortableContext>
          )}
        </div>
      </div>
    </div>
  );
};
