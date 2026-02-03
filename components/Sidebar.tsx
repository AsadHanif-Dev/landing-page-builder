'use client';

import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import * as Icons from 'lucide-react';
import { ComponentTemplate } from '@/types';

interface SidebarItemProps {
  template: ComponentTemplate;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({ template }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `template-${template.type}`,
    data: { template },
  });

  const IconComponent = Icons[template.icon as keyof typeof Icons] as React.ComponentType<{ size?: number }>;

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`
        flex items-center gap-3 p-3 mb-2 bg-white border-2 border-gray-200 
        rounded-lg cursor-move hover:border-blue-500 hover:bg-blue-50 
        transition-all ${isDragging ? 'opacity-50' : ''}
      `}
    >
      {IconComponent && <IconComponent size={20} />}
      <span className="text-sm font-medium">{template.label}</span>
    </div>
  );
};

interface SidebarProps {
  templates: ComponentTemplate[];
}

export const Sidebar: React.FC<SidebarProps> = ({ templates }) => {
  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 p-4 overflow-y-auto">
      <h2 className="text-lg font-bold mb-4 text-gray-800">Components</h2>
      <div className="space-y-2">
        {templates.map((template) => (
          <SidebarItem key={template.type} template={template} />
        ))}
      </div>
      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="text-sm font-semibold text-blue-900 mb-2">Quick Guide</h3>
        <ul className="text-xs text-blue-800 space-y-1">
          <li>• Drag components to canvas</li>
          <li>• Click to edit properties</li>
          <li>• Reorder by dragging</li>
          <li>• Export when ready</li>
        </ul>
      </div>
    </div>
  );
};
