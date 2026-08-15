'use client';

import React, { useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import * as Icons from 'lucide-react';
import { ComponentTemplate } from '@/types';

interface SidebarItemProps {
  template: ComponentTemplate;
  onAdd: (type: string) => void;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({ template, onAdd }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `template-${template.type}`,
    data: { template },
  });

  const IconComponent = Icons[template.icon as keyof typeof Icons] as React.ComponentType<{
    size?: number;
    strokeWidth?: number;
  }>;

  return (
    // A real <button>, not a div with role="button". It previously advertised
    // itself to assistive tech and took focus while having no click or key
    // handler at all, so the whole component library was unusable without a
    // pointer drag. The 8px drag activation threshold means a plain click
    // still fires onClick.
    <button
      type="button"
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={() => onAdd(template.type)}
      className={`
        group w-full text-left flex items-center gap-3 px-3 py-2.5
        bg-white border border-gray-200 rounded-lg
        cursor-grab active:cursor-grabbing
        hover:border-primary hover:bg-blue-50/50
        focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none
        transition-all duration-150
        ${isDragging ? 'opacity-40 shadow-lg scale-105' : 'hover:shadow-sm'}
      `}
      aria-label={`Add ${template.label} to the page`}
    >
      {IconComponent && (
        <div className="flex-shrink-0 text-gray-600 group-hover:text-primary transition-colors">
          <IconComponent size={20} strokeWidth={2} />
        </div>
      )}
      <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
        {template.label}
      </span>
    </button>
  );
};

interface SidebarProps {
  templates: ComponentTemplate[];
  onAddComponent: (type: string) => void;
}

const componentCategories = {
  'Grid & Layout': ['container', 'columns'],
  'Content': ['header', 'text'],
  'Media': ['image'],
  'Interactive': ['button', 'form'],
};

export const Sidebar: React.FC<SidebarProps> = ({ templates, onAddComponent }) => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categorizedTemplates = Object.entries(componentCategories).map(([category, types]) => ({
    category,
    templates: templates.filter(t => types.includes(t.type)),
  }));

  return (
    <aside 
      className="w-72 bg-sidebar-bg border-r border-sidebar-border flex flex-col h-full"
      aria-label="Component Library"
    >
      {/* Sidebar Header */}
      <div className="px-6 py-5 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-1">
          <Icons.Layers size={20} strokeWidth={2} className="text-primary" />
          <h2 className="text-base font-semibold text-gray-900">Components</h2>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Click to add, or drag onto the canvas
        </p>
      </div>

      {/* Component Categories */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-6">
          {categorizedTemplates.map(({ category, templates: categoryTemplates }) => (
            <div key={category}>
              <button
                onClick={() => setActiveCategory(activeCategory === category ? null : category)}
                className="w-full flex items-center justify-between px-2 py-1.5 mb-2 
                  text-xs font-semibold text-gray-700 uppercase tracking-wider
                  hover:text-gray-900 transition-colors"
              >
                <span>{category}</span>
                <Icons.ChevronDown 
                  size={14} 
                  strokeWidth={2.5}
                  className={`transform transition-transform ${
                    activeCategory === category ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div className="space-y-2">
                {categoryTemplates.map((template) => (
                  <SidebarItem
                    key={`${template.type}-${template.label}`}
                    template={template}
                    onAdd={onAddComponent}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Tips */}
      <div className="px-4 py-4 border-t border-gray-200 bg-gray-50/50">
        <div className="flex items-start gap-2 mb-2">
          <Icons.Lightbulb size={16} strokeWidth={2} className="text-amber-500 mt-0.5 flex-shrink-0" />
          <h3 className="text-xs font-semibold text-gray-900">Quick Tips</h3>
        </div>
        <ul className="space-y-1.5 text-xs text-gray-600">
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">•</span>
            <span>Select a block on the canvas to edit it</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">•</span>
            <span>Drag blocks on the canvas to reorder</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">•</span>
            <span>Ctrl+Z to undo, Ctrl+Shift+Z to redo</span>
          </li>
        </ul>
      </div>
    </aside>
  );
};
