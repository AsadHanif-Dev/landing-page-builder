'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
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
import { saveToLocalStorage, loadFromLocalStorage, clearLocalStorage } from '@/utils/localStorage';
import { generateHTML, downloadHTML } from '@/utils/export';
import { createStarterPage } from '@/utils/starterPage';

const HISTORY_LIMIT = 50;

export default function Home() {
  const [pageState, setPageState] = useState<PageState>({
    components: [],
    selectedComponentId: null,
  });
  const [viewMode, setViewMode] = useState<ViewMode>('desktop');
  const [mounted, setMounted] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);

  // Undo/redo. Snapshots of components only: reselecting should not be undoable.
  const past = useRef<PageComponent[][]>([]);
  const future = useRef<PageComponent[][]>([]);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const syncHistoryFlags = useCallback(() => {
    setCanUndo(past.current.length > 0);
    setCanRedo(future.current.length > 0);
  }, []);

  // Mirrors the latest state so commit() can read it without the updater.
  const stateRef = useRef(pageState);
  useEffect(() => {
    stateRef.current = pageState;
  }, [pageState]);

  /**
   * Applies a structural change and records the previous state for undo.
   *
   * History is pushed here rather than inside the setState updater: updaters
   * must be pure, and React invokes them twice in development, which would
   * record every edit onto the stack twice and leave the flags reading a
   * stale ref.
   */
  const commit = useCallback(
    (update: (prev: PageState) => PageState) => {
      past.current = [...past.current, stateRef.current.components].slice(-HISTORY_LIMIT);
      future.current = [];
      setPageState(update);
      syncHistoryFlags();
    },
    [syncHistoryFlags]
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  // Load saved work, or seed the canvas so a first visit is not a blank page.
  useEffect(() => {
    const saved = loadFromLocalStorage();
    if (saved && saved.components.length > 0) {
      setPageState(saved);
    } else {
      setPageState({ components: createStarterPage(), selectedComponentId: null });
    }
    setMounted(true);
  }, []);

  // Autosave. The previous build only persisted on an explicit Save press, so
  // a refresh discarded everything since the last click.
  useEffect(() => {
    if (!mounted) return;
    const t = setTimeout(() => {
      saveToLocalStorage(pageState);
      setSavedAt(new Date());
    }, 600);
    return () => clearTimeout(t);
  }, [pageState, mounted]);

  const handleUndo = useCallback(() => {
    if (past.current.length === 0) return;
    const previous = past.current[past.current.length - 1];
    past.current = past.current.slice(0, -1);
    future.current = [stateRef.current.components, ...future.current].slice(0, HISTORY_LIMIT);
    setPageState({ components: previous, selectedComponentId: null });
    syncHistoryFlags();
  }, [syncHistoryFlags]);

  const handleRedo = useCallback(() => {
    if (future.current.length === 0) return;
    const next = future.current[0];
    future.current = future.current.slice(1);
    past.current = [...past.current, stateRef.current.components].slice(-HISTORY_LIMIT);
    setPageState({ components: next, selectedComponentId: null });
    syncHistoryFlags();
  }, [syncHistoryFlags]);

  // Ctrl/Cmd+Z and Ctrl/Cmd+Shift+Z, skipped while typing in a field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'z') return;
      e.preventDefault();
      if (e.shiftKey) handleRedo();
      else handleUndo();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleUndo, handleRedo]);

  /** Adds a block by click, so the builder is usable without a drag. */
  const handleAddComponent = useCallback(
    (type: string) => {
      const template = componentTemplates.find((t) => t.type === type);
      if (!template) return;
      commit((prev) => {
        const created = createComponent(template, prev.components.length);
        return {
          ...prev,
          components: [...prev.components, created],
          selectedComponentId: created.id,
        };
      });
    },
    [commit]
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    // Handle dropping a template from sidebar
    if (active.id.toString().startsWith('template-')) {
      const template = componentTemplates.find(
        (t) => `template-${t.type}` === active.id
      );
      if (template && over.id === 'canvas') {
        commit((prev) => {
          const newComponent = createComponent(template, prev.components.length);
          return { ...prev, components: [...prev.components, newComponent] };
        });
      }
      return;
    }

    // Handle reordering components
    if (active.id !== over.id) {
      commit((prev) => {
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
    commit((prev) => ({
      ...prev,
      components: prev.components.map((c) =>
        c.id === id ? ({ ...c, ...updates } as PageComponent) : c
      ),
    }));
  };

  const handleDeleteComponent = (id: string) => {
    commit((prev) => ({
      ...prev,
      components: prev.components.filter((c) => c.id !== id),
      selectedComponentId: prev.selectedComponentId === id ? null : prev.selectedComponentId,
    }));
  };

  const handleExport = () => {
    const html = generateHTML(pageState.components);
    downloadHTML(html);
  };

  /** Opens the exported HTML in a new tab so it can be checked before download. */
  const handlePreview = () => {
    const html = generateHTML(pageState.components);
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (!win) URL.revokeObjectURL(url);
    // Give the new tab time to load before releasing the object URL.
    else setTimeout(() => URL.revokeObjectURL(url), 60_000);
  };

  const handleClear = () => {
    if (pageState.components.length === 0) return;
    // Undoable, so this no longer needs a confirm dialog to be safe.
    commit(() => ({ components: [], selectedComponentId: null }));
    clearLocalStorage();
  };

  const handleSave = () => {
    saveToLocalStorage(pageState);
    setSavedAt(new Date());
  };

  return (
    <DndContext
      // Stable id: without it dnd-kit derives its aria-describedby ids from an
      // incrementing counter that differs between the server and client render,
      // which trips a hydration mismatch on every draggable in the sidebar.
      id="page-builder"
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      {/* dvh, not vh: the mobile browser chrome makes 100vh taller than the
          visible viewport, which clipped the bottom of the canvas. */}
      <div className="h-[100dvh] flex flex-col">
        <Toolbar
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onExport={handleExport}
          onClear={handleClear}
          onSave={handleSave}
          onPreview={handlePreview}
          onUndo={handleUndo}
          onRedo={handleRedo}
          canUndo={canUndo}
          canRedo={canRedo}
          savedAt={savedAt}
          componentCount={pageState.components.length}
        />
        <div className="flex-1 flex overflow-hidden">
          <Sidebar templates={componentTemplates} onAddComponent={handleAddComponent} />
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
