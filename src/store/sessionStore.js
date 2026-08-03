import { create } from 'zustand'

const useSessionStore = create((set, get) => ({
  // Session
  sessionToken: null,
  gateStatus: 'INIT',

  // Flow
  selectedImageType: null,

  // Upload
  uploadedFile: null,
  uploadPreview: null,
  productDetails: {
    productName: '',
    productType: '',
    widthCm: '',
    lengthCm: '',
    occasion: '',
  },

  // Rotation
  suggestedSlot: null,
  selectedSlot: null,
  slotDetails: null,
  allSlots: [],
  last5Slots: [],

  // Prompt
  builtPrompt: '',
  finalPrompt: '',
  promptWarnings: [],

  // Generation
  variations: [],
  selectedVariation: 0,
  systemFlags: [],
  attemptNumber: 1,

  // Download
  downloadUrl: null,
  fileName: null,
  cloudinaryPath: null,

  // Log
  recentGenerations: [],
  monthlyCount: { catalog: 0, model: 0, dimension: 0 },

  // Actions
  setSessionToken: (token) => set({ sessionToken: token }),
  setGateStatus: (status) => set({ gateStatus: status }),
  setImageType: (type) => set({ selectedImageType: type }),
  setUploadedFile: (file, preview) => set({ uploadedFile: file, uploadPreview: preview }),
  setProductDetails: (details) => set({ productDetails: details }),
  setSuggestedSlot: (slot, details, last5, all) => set({
    suggestedSlot: slot,
    slotDetails: details,
    last5Slots: last5,
    allSlots: all,
  }),
  setSelectedSlot: (slot, details) => set({ selectedSlot: slot, slotDetails: details }),
  setBuiltPrompt: (prompt, warnings) => set({ builtPrompt: prompt, promptWarnings: warnings }),
  setFinalPrompt: (prompt) => set({ finalPrompt: prompt }),
  setVariations: (variations, flags) => set({ variations, systemFlags: flags || [] }),
  setSelectedVariation: (idx) => set({ selectedVariation: idx }),
  setDownloadInfo: (url, fileName, path) => set({
    downloadUrl: url,
    fileName,
    cloudinaryPath: path,
  }),
  setRecentGenerations: (entries, counts) => set({
    recentGenerations: entries,
    monthlyCount: counts || { catalog: 0, model: 0, dimension: 0 },
  }),
  incrementAttempt: () => set((s) => ({ attemptNumber: s.attemptNumber + 1 })),

  resetSession: () => set({
    sessionToken: null,
    gateStatus: 'INIT',
    selectedImageType: null,
    uploadedFile: null,
    uploadPreview: null,
    productDetails: { productName: '', productType: '', widthCm: '', lengthCm: '', occasion: '' },
    suggestedSlot: null,
    selectedSlot: null,
    slotDetails: null,
    allSlots: [],
    last5Slots: [],
    builtPrompt: '',
    finalPrompt: '',
    promptWarnings: [],
    variations: [],
    selectedVariation: 0,
    systemFlags: [],
    attemptNumber: 1,
    downloadUrl: null,
    fileName: null,
    cloudinaryPath: null,
  }),
}))

export default useSessionStore
