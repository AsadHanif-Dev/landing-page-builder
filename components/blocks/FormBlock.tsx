'use client';

import React from 'react';
import { FormComponent as FormType } from '@/types';

interface FormComponentProps {
  component: FormType;
  isSelected: boolean;
  onUpdate: (updates: Partial<FormType>) => void;
}

export const FormComponent: React.FC<FormComponentProps> = ({
  component,
  isSelected,
  onUpdate,
}) => {
  return (
    <div className="w-full">
      <form className="max-w-lg mx-auto p-6 bg-white rounded-lg border border-gray-200">
        <h3 className="text-xl font-bold mb-4">{component.title}</h3>
        {component.fields.map((field) => (
          <div key={field.id} className="mb-4">
            <label className="block text-sm font-medium mb-2">
              {field.label}{field.required && ' *'}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                placeholder={field.placeholder}
                required={field.required}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                rows={4}
              />
            ) : (
              <input
                type={field.type}
                placeholder={field.placeholder}
                required={field.required}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            )}
          </div>
        ))}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-3 rounded-md font-medium hover:bg-blue-600 transition-colors"
        >
          {component.submitText}
        </button>
      </form>
      {isSelected && (
        <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Form Title</label>
            <input
              type="text"
              value={component.title}
              onChange={(e) => onUpdate({ title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Submit Button Text</label>
            <input
              type="text"
              value={component.submitText}
              onChange={(e) => onUpdate({ submitText: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Submit Action URL</label>
            <input
              type="text"
              value={component.submitAction}
              onChange={(e) => onUpdate({ submitAction: e.target.value })}
              placeholder="https://example.com/api/submit"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
        </div>
      )}
    </div>
  );
};
