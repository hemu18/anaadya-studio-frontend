export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export const IMAGE_TYPES = {
  catalog: {
    label: 'Catalog Image',
    description: 'Product on elegant surface with props',
    icon: '🏺',
    requiresDimensions: false,
    requiresOccasion: false,
    requiresRotation: false,
  },
  model: {
    label: 'Model Image',
    description: 'Jewellery worn by AI model',
    icon: '👘',
    requiresDimensions: true,
    requiresOccasion: true,
    requiresRotation: true,
  },
  dimension: {
    label: 'Dimension Image',
    description: 'Product with measurements annotated',
    icon: '📐',
    requiresDimensions: true,
    requiresOccasion: false,
    requiresRotation: false,
  },
}

export const PRODUCT_TYPES = [
  'Earrings', 'Necklace', 'Bangle', 'Ring',
  'Maangtika', 'Bracelet', 'Anklet', 'Pendant', 'Choker', 'Haath Phool',
]

export const OCCASIONS = [
  'Wedding', 'Festive', 'Casual', 'Office', 'Puja',
  'Engagement', 'Sangeet', 'Reception', 'Daily Wear',
]

export const CHECKLIST = {
  catalog: [
    { id: 'design_unchanged', label: 'Jewellery design unchanged from original' },
    { id: 'stones_preserved', label: 'All stones and metal finish preserved accurately' },
    { id: 'background_clean', label: 'Background is ivory, cream, or marble' },
    { id: 'props_minimal', label: 'Maximum 3 props — none competing with jewellery' },
    { id: 'lighting_soft', label: 'Lighting is soft and warm — no harsh flash' },
    { id: 'no_text', label: 'No unintended text or branding visible in frame' },
    { id: 'professional', label: 'Image looks professional and catalogue-worthy' },
  ],
  model: [
    { id: 'design_unchanged', label: 'Jewellery design unchanged from original' },
    { id: 'scale_correct', label: 'Scale looks correct — jewellery looks naturally wearable' },
    { id: 'ai_generated', label: 'Model appears AI-generated — not a real person' },
    { id: 'complexion_match', label: 'Complexion matches selected rotation slot' },
    { id: 'outfit_match', label: 'Outfit matches selected rotation slot' },
    { id: 'hairstyle_match', label: 'Hairstyle matches selected rotation slot' },
    { id: 'expression_elegant', label: 'Expression is calm and elegant' },
    { id: 'background_minimal', label: 'Background is minimal and not distracting' },
    { id: 'fresh_composition', label: 'Composition feels fresh and different' },
    { id: 'photorealistic', label: 'Image looks photorealistic' },
  ],
  dimension: [
    { id: 'product_visible', label: 'Jewellery clearly visible in full' },
    { id: 'background_clean', label: 'Background is clean white or very light grey' },
    { id: 'dimensions_correct', label: 'Dimension labels are correct (W × L as entered)' },
    { id: 'font_clean', label: 'Font is clean and minimal — not decorative' },
    { id: 'no_extras', label: 'No decorative or distracting elements' },
    { id: 'professional', label: 'Image looks like a professional catalogue sheet' },
  ],
}

export const GATE_STATUS = {
  INIT: 'INIT',
  INPUT_VALIDATED: 'INPUT_VALIDATED',
  PROMPT_BUILT: 'PROMPT_BUILT',
  PROMPT_APPROVED: 'PROMPT_APPROVED',
  GENERATED: 'GENERATED',
  OUTPUT_REVIEWED: 'OUTPUT_REVIEWED',
  APPROVED: 'APPROVED',
  DOWNLOADED: 'DOWNLOADED',
}
