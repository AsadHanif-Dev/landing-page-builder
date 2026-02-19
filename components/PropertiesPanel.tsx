'use client';

import React from 'react';
import { X, Settings2 } from 'lucide-react';
import { PageComponent } from '@/types';

interface PropertiesPanelProps {
  component: PageComponent | null;
  onClose: () => void;
  children: React.ReactNode;
}

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  component,
  onClose,
  children,
}) => {
  if (!component) return null;

  return (
    <aside className="w-80 bg-white border-l border-gray-200 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Settings2 size={18} strokeWidth={2} className="text-primary" />
          <h3 className="text-base font-semibold text-gray-900">Properties</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
          aria-label="Close properties panel"
        >
          <X size={18} strokeWidth={2} />
        </button>
      </div>

      {/* Component Type Badge */}
      <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
        <div className="inline-flex items-center px-2.5 py-1 rounded-md bg-blue-100 text-blue-700 text-xs font-medium">
          {component.type.charAt(0).toUpperCase() + component.type.slice(1)} Component
        </div>
      </div>

      {/* Properties Content */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {children}
      </div>
    </aside>
  );
};

interface PropertyGroupProps {
  label: string;
  children: React.ReactNode;
}

export const PropertyGroup: React.FC<PropertyGroupProps> = ({ label, children }) => {
  return (
    <div className="mb-6 last:mb-0">
      <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-3">
        {label}
      </h4>
      <div className="space-y-3">
        {children}
      </div>
    </div>
  );
};

interface PropertyFieldProps {
  label: string;
  children: React.ReactNode;
  hint?: string;
}

export const PropertyField: React.FC<PropertyFieldProps> = ({ label, children, hint }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}
      </label>
      {children}
      {hint && (
        <p className="mt-1 text-xs text-gray-500">{hint}</p>
      )}
    </div>
  );
};
