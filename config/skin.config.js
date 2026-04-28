// config/skin.config.js
// ── Fresh Skin — Landscaper ─────────────────────────────────────────────────
// Light, organic, botanical. Deep forest green anchors the brand. 
// Rounded forms, slow spring motion, pollen canvas, serif display type.

const skin = {
  color: {
    primary:     '#2D6A4F',                  // deep forest green
    secondary:   '#52B788',                  // fresh mint
    background:  '#F4F7F4',                  // warm white-green
    surface:     '#FFFFFF',                  // card backgrounds
    text:        '#1A2E1A',                  // near-black green
    textMuted:   '#6B8F71',                  // muted sage
    border:      'rgba(45,106,79,0.12)',     // card edges
    cta:         '#2D6A4F',                  // call to action
    ctaText:     '#FFFFFF',
    accent:      '#95D5B2',                  // light mint accent
  },
  font: {
    display:        'Playfair Display',      // hero titles — editorial serif
    heading:        'Playfair Display',      // section headings
    body:           'DM Sans',              // paragraphs, UI — clean
    accent:         'Space Mono',            // badges, stats, labels
    sizeHero:       'clamp(2.8rem, 6.5vw, 6.5rem)',
    weightDisplay:  '700',
    letterSpacing:  '-0.02em',
    lineHeight:     '1.55',
  },
  shape: {
    radius:       '12px',
    radiusButton: '999px',
    shadow:       '0 8px 40px rgba(45,106,79,0.10)',
  },
  motion: {
    speed:  '0.55s',
    easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  spacing: {
    section: '110px',
  },
  effect: {
    canvas: 'pollen',
  },
}

export default skin
