import { create } from 'zustand';

export const useEditorStore = create((set, get) => ({
  // Canvas state
  canvas: null,
  ctx: null,
  width: 1000,
  height: 800,
  zoom: 100,
  
  // Layers
  layers: [],
  selectedLayerId: null,
  layerId: 0,
  
  // Tools
  activeTool: 'select', // select, crop, brush, text, shapes, etc.
  toolColor: '#000000',
  toolSize: 5,
  toolOpacity: 1,
  
  // History (Undo/Redo)
  history: [],
  historyIndex: -1,
  
  // UI State
  showProperties: true,
  darkMode: false,
  
  // Actions
  setCanvas: (canvas) => set({ canvas }),
  setActiveTool: (tool) => set({ activeTool: tool }),
  setToolColor: (color) => set({ toolColor: color }),
  setToolSize: (size) => set({ toolSize: size }),
  setToolOpacity: (opacity) => set({ toolOpacity: opacity }),
  setZoom: (zoom) => set({ zoom: Math.max(10, Math.min(200, zoom)) }),
  
  // Layer management
  addLayer: (layerData) => set((state) => {
    const newLayer = {
      id: state.layerId,
      name: `Layer ${state.layerId + 1}`,
      visible: true,
      opacity: 1,
      locked: false,
      blendMode: 'normal',
      data: layerData || null,
      ...layerData
    };
    return {
      layers: [...state.layers, newLayer],
      selectedLayerId: newLayer.id,
      layerId: state.layerId + 1,
    };
  }),
  
  selectLayer: (layerId) => set({ selectedLayerId: layerId }),
  
  deleteLayer: (layerId) => set((state) => ({
    layers: state.layers.filter(l => l.id !== layerId),
    selectedLayerId: state.layers.filter(l => l.id !== layerId)[0]?.id || null,
  })),
  
  updateLayer: (layerId, updates) => set((state) => ({
    layers: state.layers.map(l => l.id === layerId ? { ...l, ...updates } : l),
  })),
  
  reorderLayers: (fromIndex, toIndex) => set((state) => {
    const newLayers = [...state.layers];
    const [removed] = newLayers.splice(fromIndex, 1);
    newLayers.splice(toIndex, 0, removed);
    return { layers: newLayers };
  }),
  
  // History
  pushHistory: (state) => set((current) => ({
    history: current.history.slice(0, current.historyIndex + 1).concat([state]),
    historyIndex: current.historyIndex + 1,
  })),
  
  undo: () => set((state) => {
    if (state.historyIndex > 0) {
      const previousState = state.history[state.historyIndex - 1];
      return { ...previousState, historyIndex: state.historyIndex - 1 };
    }
    return state;
  }),
  
  redo: () => set((state) => {
    if (state.historyIndex < state.history.length - 1) {
      const nextState = state.history[state.historyIndex + 1];
      return { ...nextState, historyIndex: state.historyIndex + 1 };
    }
    return state;
  }),
  
  // Mode toggle
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
}));
