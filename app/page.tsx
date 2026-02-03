'use client';

import React, { useState, useEffect } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { PageComponent, PageState, ViewMode } from '@/types';
import { Sidebar } from '@/components/Sidebar';
import { Canvas } from '@/components/Canvas';
import { Toolbar } from '@/components/Toolbar';
import { componentTemplates, createComponent } from '@/utils/componentTemplates';
import { saveToLocalStorage, loadFromLocalStorage } from '@/utils/localStorage';
import { generateHTML, downloadHTML } from '@/utils/export';

export default function Home() {
  const [pageState, setPageState] = useState<PageState>({
    components: [],
    selectedComponentId: null,
  });
  const [viewMode, setViewMode] = useState<ViewMode>('desktop');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  // Load from localStorage on mount
  useEffect(() => {
    const saved = loadFromLocalStorage();
    if (saved) {
      setPageState(saved);
    }
  }, []);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    // Handle dropping a template from sidebar
    if (active.id.toString().startsWith('template-')) {
      const template = componentTemplates.find(
        (t) => `template-${t.type}` === active.id
      );
      if (template && over.id === 'canvas') {
        const newComponent = createComponent(template, pageState.components.length);
        setPageState((prev) => ({
          ...prev,
          components: [...prev.components, newComponent],
        }));
      }
      return;
    }

    // Handle reordering components
    if (active.id !== over.id) {
      setPageState((prev) => {
        const oldIndex = prev.components.findIndex((c) => c.id === active.id);
        const newIndex = prev.components.findIndex((c) => c.id === over.id);

        if (oldIndex === -1 || newIndex === -1) return prev;

        const reordered = arrayMove(prev.components, oldIndex, newIndex);
        // Update order property
        const updated = reordered.map((c, index) => ({
          ...c,
          order: index,
        }));

        return {
          ...prev,
          components: updated,
        };
      });
    }
  };

  const handleSelectComponent = (id: string | null) => {
    setPageState((prev) => ({
      ...prev,
      selectedComponentId: id,
    }));
  };

  const handleUpdateComponent = (id: string, updates: Partial<PageComponent>) => {
    setPageState((prev) => ({
      ...prev,
      components: prev.components.map((c) =>
        c.id === id ? ({ ...c, ...updates } as PageComponent) : c
      ),
    }));
  };

  const handleDeleteComponent = (id: string) => {
    setPageState((prev) => ({
      ...prev,
      components: prev.components.filter((c) => c.id !== id),
      selectedComponentId: prev.selectedComponentId === id ? null : prev.selectedComponentId,
    }));
  };

  const handleExport = () => {
    const html = generateHTML(pageState.components);
    downloadHTML(html);
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to clear all components?')) {
      setPageState({
        components: [],
        selectedComponentId: null,
      });
    }
  };

  const handleSave = () => {
    saveToLocalStorage(pageState);
    alert('Page saved to localStorage!');
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="h-screen flex flex-col">
        <Toolbar
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onExport={handleExport}
          onClear={handleClear}
          onSave={handleSave}
        />
        <div className="flex-1 flex overflow-hidden">
          <Sidebar templates={componentTemplates} />
          <Canvas
            components={pageState.components}
            selectedComponentId={pageState.selectedComponentId}
            viewMode={viewMode}
            onSelectComponent={handleSelectComponent}
            onUpdateComponent={handleUpdateComponent}
            onDeleteComponent={handleDeleteComponent}
          />
        </div>
      </div>
    </DndContext>
  );
}
