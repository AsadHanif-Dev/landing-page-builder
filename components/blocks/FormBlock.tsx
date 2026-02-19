'use client';

import React from 'react';
import { FormComponent as FormType } from '@/types';
import { Send } from 'lucide-react';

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
    <div className="w-full py-6 px-6">
      <form className="max-w-lg mx-auto p-8 bg-gray-50 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="text-2xl font-bold mb-6 text-gray-900">{component.title}</h3>
        {component.fields.map((field) => (
          <div key={field.id} className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                placeholder={field.placeholder}
                required={field.required}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg 
                  focus:ring-2 focus:ring-primary focus:border-transparent transition-all
                  bg-white"
                rows={4}
              />
            ) : (
              <input
                type={field.type}
                placeholder={field.placeholder}
                required={field.required}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg 
                  focus:ring-2 focus:ring-primary focus:border-transparent transition-all
                  bg-white"
              />
            )}
          </div>
        ))}
        <button
          type="submit"
          className="w-full bg-primary text-white py-3 rounded-lg font-medium 
            hover:bg-primary-hover transition-all shadow-sm hover:shadow-md
            flex items-center justify-center gap-2 mt-2"
        >
          <span>{component.submitText}</span>
          <Send size={16} strokeWidth={2} />
        </button>
      </form>
      {isSelected && (
        <div className="mt-6 pt-6 border-t border-gray-200 space-y-4 max-w-lg mx-auto">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Form Title</label>
            <input
              type="text"
              value={component.title}
              onChange={(e) => onUpdate({ title: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Submit Button Text</label>
            <input
              type="text"
              value={component.submitText}
              onChange={(e) => onUpdate({ submitText: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Submit Action URL</label>
            <input
              type="text"
              value={component.submitAction}
              onChange={(e) => onUpdate({ submitAction: e.target.value })}
              placeholder="https://example.com/api/submit"
              className="w-full px-3 py-2 text-sm font-mono border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
      )}
    </div>
  );
};
