'use client';

import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { PageComponent, ViewMode } from '@/types';
import { ComponentRenderer } from './ComponentRenderer';

interface SortableComponentProps {
  component: PageComponent;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (updates: Partial<PageComponent>) => void;
  onDelete: () => void;
}

const SortableComponent: React.FC<SortableComponentProps> = ({
  component,
  isSelected,
  onSelect,
  onUpdate,
  onDelete,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: component.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <ComponentRenderer
        component={component}
        isSelected={isSelected}
        onSelect={onSelect}
        onUpdate={onUpdate}
        onDelete={onDelete}
      />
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
  const { setNodeRef } = useDroppable({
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
        return '100%';
    }
  };

  const sortedComponents = [...components].sort((a, b) => a.order - b.order);

  const handleCanvasClick = (e: React.MouseEvent) => {
    // Deselect when clicking directly on the canvas background
    if (e.target === e.currentTarget) {
      onSelectComponent(null);
    }
  };

  return (
    <div className="flex-1 bg-gray-100 p-8 overflow-auto" onClick={() => onSelectComponent(null)}>
      <div className="max-w-7xl mx-auto">
        <div
          ref={setNodeRef}
          style={{ width: getCanvasWidth() }}
          className="min-h-screen bg-white shadow-lg mx-auto p-8 rounded-lg transition-all"
          onClick={handleCanvasClick}
        >
          {components.length === 0 ? (
            <div className="flex items-center justify-center h-64 border-2 border-dashed border-gray-300 rounded-lg">
              <p className="text-gray-400 text-lg">
                Drag components here to start building
              </p>
            </div>
          ) : (
            <SortableContext items={sortedComponents.map(c => c.id)} strategy={verticalListSortingStrategy}>
              {sortedComponents.map((component) => (
                <SortableComponent
                  key={component.id}
                  component={component}
                  isSelected={selectedComponentId === component.id}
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
                />
              ))}
            </SortableContext>
          )}
        </div>
      </div>
    </div>
  );
};
