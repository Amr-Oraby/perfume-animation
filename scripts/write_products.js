const fs = require('fs');
const path = require('path');

const PRODUCTS_DATA = [
  {
    slug: 'ombre-leather',
    title: 'Ombré Leather',
    heroTitle: 'Ombré Leather',
    heroTitleHtml: 'Ombré <br />Leather',
    category: 'leather',
    categoryName: 'Extrait de Parfum',
    descriptionHtml: '<p>Vast, unconstrained and driven. Ombré Leather reveals itself like a landscape in motion, where rocks turn to sunrise, and desert winds carry the tactile sensuality of black leather.</p><p><strong>Top Notes:</strong> Cardamom, Saffron.<br /><strong>Heart Notes:</strong> Black Leather, Jasmine Sambac.<br /><strong>Base Notes:</strong> Amber, Moss, Patchouli.</p>',
    descriptionText: 'Vast, unconstrained and driven. Ombré Leather reveals itself like a landscape in motion, where rocks turn to sunrise, and desert winds carry the tactile sensuality of black leather. Top Notes: Cardamom, Saffron. Heart Notes: Black Leather, Jasmine Sambac. Base Notes: Amber, Moss, Patchouli.',
    allergensHtml: '<p>Concentration: <strong>Pure Parfum / 28%</strong></p>',
    allergensText: 'Concentration: Pure Parfum / 28%',
    tips: 'Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.',
    conservation: '36 months',
    weights: ['50ml', '100ml', '250ml'],
    slideBg: '#171513',
    jarImage: '/images/jars/ombre-leather.webp',
    sliderPreview: '/images/subpages/ombre-leather_preview.webp',
    fruitSvgMarkup: `<svg width="220" height="280" viewBox="0 0 220 280" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M110 10 L205 70 L205 210 L110 270 L15 210 L15 70 Z" stroke="#D4AF37" stroke-width="2.5" fill="none"/>
  <path d="M110 35 L180 80 L180 200 L110 245 L40 200 L40 80 Z" stroke="#D4AF37" stroke-width="1.5" stroke-opacity="0.6" fill="#D4AF37" fill-opacity="0.08"/>
  <polygon points="110,60 160,95 160,185 110,220 60,185 60,95" fill="#D4AF37" fill-opacity="0.18"/>
  <line x1="110" y1="10" x2="110" y2="270" stroke="#D4AF37" stroke-width="1.2" stroke-dasharray="4 4" stroke-opacity="0.5"/>
  <line x1="15" y1="140" x2="205" y2="140" stroke="#D4AF37" stroke-width="1.2" stroke-dasharray="4 4" stroke-opacity="0.5"/>
</svg>`,
    gallery: [
      {
        url: '/images/subpages/ombre-leather_gallery_1.webp',
        alt: 'Tom Ford Ombré Leather on black leather jacket',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/ombre-leather_gallery_2.webp',
        alt: 'Hand-stitched Italian black saddle leather and golden amber notes',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/ombre-leather_gallery_3.webp',
        alt: 'Cardamom vapor and dark leather textural chiaroscuro',
        width: 1600,
        height: 1000
      }
    ]
  },
  {
    slug: 'y-le-parfum',
    title: 'Y Le Parfum',
    heroTitle: 'Y Le Parfum',
    heroTitleHtml: 'Y Le <br />Parfum',
    category: 'woody',
    categoryName: 'Parfum Absolu',
    descriptionHtml: '<p>An intense, dark interpretation of the iconic Y masculine signature. The exhilarating brightness of white French lavender crashes against the raw, woody strength of black Virginia cedarwood.</p><p><strong>Top Notes:</strong> Crisp Apple, Ginger, Aldehydes, Grapefruit.<br /><strong>Heart Notes:</strong> Diva Lavender, Sage, Geranium.<br /><strong>Base Notes:</strong> Dark Cedarwood, Olibanum, Tonka Bean, Patchouli.</p>',
    descriptionText: 'An intense, dark interpretation of the iconic Y masculine signature. The exhilarating brightness of white French lavender crashes against the raw, woody strength of black Virginia cedarwood. Top Notes: Crisp Apple, Ginger, Aldehydes, Grapefruit. Heart Notes: Diva Lavender, Sage, Geranium. Base Notes: Dark Cedarwood, Olibanum, Tonka Bean, Patchouli.',
    allergensHtml: '<p>Concentration: <strong>Pure Parfum / 28%</strong></p>',
    allergensText: 'Concentration: Pure Parfum / 28%',
    tips: 'Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.',
    conservation: '36 months',
    weights: ['50ml', '100ml', '250ml'],
    slideBg: '#121318',
    jarImage: '/images/jars/y-le-parfum.webp',
    sliderPreview: '/images/subpages/y-le-parfum_preview.webp',
    fruitSvgMarkup: `<svg width="220" height="280" viewBox="0 0 220 280" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M25 40 L110 150 L195 40" stroke="#C5CDD9" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="110" y1="150" x2="110" y2="250" stroke="#C5CDD9" stroke-width="4" stroke-linecap="round"/>
  <path d="M45 40 L110 130 L175 40" stroke="#C5CDD9" stroke-width="1.5" stroke-opacity="0.5"/>
  <circle cx="110" cy="150" r="10" fill="#C5CDD9" fill-opacity="0.3"/>
  <rect x="20" y="20" width="180" height="240" rx="8" stroke="#C5CDD9" stroke-width="1" stroke-dasharray="6 4" stroke-opacity="0.3"/>
</svg>`,
    gallery: [
      {
        url: '/images/subpages/y-le-parfum_gallery_1.webp',
        alt: 'Yves Saint Laurent Y Le Parfum campaign flacon on black cloth',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/y-le-parfum_gallery_2.webp',
        alt: 'Onyx silk folds with chrome reflections and midnight shadows',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/y-le-parfum_gallery_3.webp',
        alt: 'Dark mineral slate stone, frosted sage and smoldering cedarwood smoke',
        width: 1600,
        height: 1000
      }
    ]
  },
  {
    slug: 'acqua-di-gio-profumo',
    title: 'Acqua Di Giò Profumo',
    heroTitle: 'Acqua Di Giò Profumo',
    heroTitleHtml: 'Acqua Di Giò <br />Profumo',
    category: 'aquatic',
    categoryName: 'Parfum',
    descriptionHtml: '<p>Born from volcanic rock and deep ocean waters. An intensely masculine mineral fragrance that captures the majestic meeting of dark obsidian cliffs and crashing Mediterranean waves.</p><p><strong>Top Notes:</strong> Marine Notes, Calabrian Bergamot.<br /><strong>Heart Notes:</strong> Rosemary, Sage, Bourbon Geranium.<br /><strong>Base Notes:</strong> Incense Embers, Patchouli.</p>',
    descriptionText: 'Born from volcanic rock and deep ocean waters. An intensely masculine mineral fragrance that captures the majestic meeting of dark obsidian cliffs and crashing Mediterranean waves. Top Notes: Marine Notes, Calabrian Bergamot. Heart Notes: Rosemary, Sage, Bourbon Geranium. Base Notes: Incense Embers, Patchouli.',
    allergensHtml: '<p>Concentration: <strong>Pure Parfum / 28%</strong></p>',
    allergensText: 'Concentration: Pure Parfum / 28%',
    tips: 'Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.',
    conservation: '36 months',
    weights: ['50ml', '100ml', '250ml'],
    slideBg: '#0f1518',
    jarImage: '/images/jars/acqua-di-gio-profumo.webp',
    sliderPreview: '/images/subpages/acqua-di-gio-profumo_preview.webp',
    fruitSvgMarkup: `<svg width="240" height="280" viewBox="0 0 240 280" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="120" cy="140" r="100" stroke="#799BA8" stroke-width="2" stroke-opacity="0.8"/>
  <circle cx="120" cy="140" r="75" stroke="#799BA8" stroke-width="1.5" stroke-dasharray="6 4" stroke-opacity="0.5"/>
  <circle cx="120" cy="140" r="50" stroke="#799BA8" stroke-width="2" fill="#799BA8" fill-opacity="0.1"/>
  <path d="M40 140 Q80 110 120 140 T200 140" stroke="#799BA8" stroke-width="2.5" fill="none"/>
  <path d="M50 160 Q85 135 120 160 T190 160" stroke="#799BA8" stroke-width="1.5" stroke-opacity="0.6" fill="none"/>
</svg>`,
    gallery: [
      {
        url: '/images/subpages/acqua-di-gio-profumo_gallery_1.webp',
        alt: 'Giorgio Armani Acqua Di Giò Profumo flacon on black silk',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/acqua-di-gio-profumo_gallery_2.webp',
        alt: 'Volcanic black rocks of Pantelleria and ocean twilight foam',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/acqua-di-gio-profumo_gallery_3.webp',
        alt: 'Burning incense embers on wet obsidian sea stone',
        width: 1600,
        height: 1000
      }
    ]
  },
  {
    slug: 'acqua-di-gio-parfum',
    title: 'Acqua Di Giò Parfum',
    heroTitle: 'Acqua Di Giò Parfum',
    heroTitleHtml: 'Acqua Di Giò <br />Parfum',
    category: 'aquatic',
    categoryName: 'Pure Parfum',
    descriptionHtml: '<p>A deep, intense freshness powered by precious raw botanicals. Smoky oceanic accords fuse with noble incense and sustainably sourced Guatemalan patchouli.</p><p><strong>Top Notes:</strong> Marine Accords, Calabrian Bergamot.<br /><strong>Heart Notes:</strong> Rosemary, Clary Sage, Bourbon Geranium.<br /><strong>Base Notes:</strong> Frankincense, Guatemalan Patchouli, Amber.</p>',
    descriptionText: 'A deep, intense freshness powered by precious raw botanicals. Smoky oceanic accords fuse with noble incense and sustainably sourced Guatemalan patchouli. Top Notes: Marine Accords, Calabrian Bergamot. Heart Notes: Rosemary, Clary Sage, Bourbon Geranium. Base Notes: Frankincense, Guatemalan Patchouli, Amber.',
    allergensHtml: '<p>Concentration: <strong>Pure Parfum / 28%</strong></p>',
    allergensText: 'Concentration: Pure Parfum / 28%',
    tips: 'Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.',
    conservation: '36 months',
    weights: ['50ml', '100ml', '250ml'],
    slideBg: '#111619',
    jarImage: '/images/jars/acqua-di-gio-parfum.webp',
    sliderPreview: '/images/subpages/acqua-di-gio-parfum_preview.webp',
    fruitSvgMarkup: `<svg width="240" height="280" viewBox="0 0 240 280" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M120 20 C120 20 50 130 50 185 C50 225 81 258 120 258 C159 258 190 225 190 185 C190 130 120 20 120 20 Z" stroke="#8cb2c7" stroke-width="2.5" fill="#8cb2c7" fill-opacity="0.08"/>
  <path d="M120 60 C120 60 72 145 72 185 C72 212 94 234 120 234 C146 234 168 212 168 185 C168 145 120 60 120 60 Z" stroke="#8cb2c7" stroke-width="1.5" stroke-dasharray="4 4" stroke-opacity="0.6"/>
  <circle cx="120" cy="185" r="22" fill="#8cb2c7" fill-opacity="0.25"/>
</svg>`,
    gallery: [
      {
        url: '/images/subpages/acqua-di-gio-parfum_gallery_1.webp',
        alt: 'Giorgio Armani Acqua Di Giò Parfum flacon on wet rock and morning sea mist',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/acqua-di-gio-parfum_gallery_2.webp',
        alt: 'Oceanic sea mist, cold granite cliffs and crashing marine waves',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/acqua-di-gio-parfum_gallery_3.webp',
        alt: 'Macro water droplets on polished dark gunmetal plate',
        width: 1600,
        height: 1000
      }
    ]
  },
  {
    slug: 'sauvage-elixir',
    title: 'Sauvage Elixir',
    heroTitle: 'Sauvage Elixir',
    heroTitleHtml: 'Sauvage <br />Elixir',
    category: 'spiced',
    categoryName: 'Elixir Concentrate',
    descriptionHtml: '<p>An extraordinarily concentrated fragrance steeped in the iconic freshness of Sauvage, heightened by an intoxicating spiced heart and a bespoke essence of Nyons lavender.</p><p><strong>Top Notes:</strong> Cinnamon, Nutmeg, Cardamom, Grapefruit.<br /><strong>Heart Notes:</strong> Nyons Lavender Essence, Coumarin.<br /><strong>Base Notes:</strong> Licorice, Sandalwood, Amber, Haitian Vetiver, Patchouli.</p>',
    descriptionText: 'An extraordinarily concentrated fragrance steeped in the iconic freshness of Sauvage, heightened by an intoxicating spiced heart and a bespoke essence of Nyons lavender. Top Notes: Cinnamon, Nutmeg, Cardamom, Grapefruit. Heart Notes: Nyons Lavender Essence, Coumarin. Base Notes: Licorice, Sandalwood, Amber, Haitian Vetiver, Patchouli.',
    allergensHtml: '<p>Concentration: <strong>Pure Parfum / 28%</strong></p>',
    allergensText: 'Concentration: Pure Parfum / 28%',
    tips: 'Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.',
    conservation: '36 months',
    weights: ['50ml', '100ml', '250ml'],
    slideBg: '#0f1422',
    jarImage: '/images/jars/sauvage-elixir.webp',
    sliderPreview: '/images/subpages/sauvage-elixir_preview.webp',
    fruitSvgMarkup: `<svg width="240" height="280" viewBox="0 0 240 280" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Celestial 8-Point Compass Starburst -->
  <polygon points="120,20 135,105 220,120 135,135 120,220 105,135 20,120 105,105" fill="#7E98B5" fill-opacity="0.25" stroke="#7E98B5" stroke-width="2"/>
  <polygon points="120,55 130,110 185,120 130,130 120,185 110,130 55,120 110,110" fill="#7E98B5" fill-opacity="0.4"/>
  <circle cx="120" cy="120" r="16" fill="#ffffff" fill-opacity="0.8"/>
  <circle cx="120" cy="120" r="85" stroke="#7E98B5" stroke-width="1.2" stroke-dasharray="4 6" stroke-opacity="0.5"/>
</svg>`,
    gallery: [
      {
        url: '/images/subpages/sauvage-elixir_gallery_1.webp',
        alt: 'Dior Sauvage Elixir nocturnal flacon staged on dark plinth',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/sauvage-elixir_gallery_2.webp',
        alt: 'French Nyons lavender, spices and midnight blue desert moonlight',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/sauvage-elixir_gallery_3.webp',
        alt: 'Crushed cardamom, licorice root and smoldering frankincense smoke',
        width: 1600,
        height: 1000
      }
    ]
  },
  {
    slug: 'bleu-de-chanel',
    title: 'Bleu de Chanel',
    heroTitle: 'Bleu de Chanel',
    heroTitleHtml: 'Bleu De <br />Chanel',
    category: 'woody',
    categoryName: 'Parfum',
    descriptionHtml: '<p>The essence of masculine determination. An intensely woody aromatic fragrance with an assertive, elegant trail that embodies raw freedom and timeless refinement.</p><p><strong>Top Notes:</strong> Lemon Zest, Bergamot, Fresh Mint, Artemisia.<br /><strong>Heart Notes:</strong> Lavender, Geranium, Green Notes, Pineapple.<br /><strong>Base Notes:</strong> New Caledonian Sandalwood, Cedar, Amberwood, Tonka Bean.</p>',
    descriptionText: 'The essence of masculine determination. An intensely woody aromatic fragrance with an assertive, elegant trail that embodies raw freedom and timeless refinement. Top Notes: Lemon Zest, Bergamot, Fresh Mint, Artemisia. Heart Notes: Lavender, Geranium, Green Notes, Pineapple. Base Notes: New Caledonian Sandalwood, Cedar, Amberwood, Tonka Bean.',
    allergensHtml: '<p>Concentration: <strong>Pure Parfum / 28%</strong></p>',
    allergensText: 'Concentration: Pure Parfum / 28%',
    tips: 'Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.',
    conservation: '36 months',
    weights: ['50ml', '100ml', '250ml'],
    slideBg: '#0e1420',
    jarImage: '/images/jars/bleu-de-chanel.webp',
    sliderPreview: '/images/subpages/bleu-de-chanel_preview.webp',
    fruitSvgMarkup: `<svg width="240" height="280" viewBox="0 0 240 280" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="35" y="45" width="170" height="170" rx="20" stroke="#6888A8" stroke-width="2.5" fill="#6888A8" fill-opacity="0.1"/>
  <rect x="55" y="65" width="130" height="130" rx="12" stroke="#6888A8" stroke-width="1.5" stroke-dasharray="6 4" stroke-opacity="0.6"/>
  <circle cx="120" cy="130" r="45" stroke="#C99738" stroke-width="2" fill="none"/>
  <circle cx="108" cy="130" r="28" stroke="#C99738" stroke-width="1.5" fill="none"/>
  <circle cx="132" cy="130" r="28" stroke="#C99738" stroke-width="1.5" fill="none"/>
</svg>`,
    gallery: [
      {
        url: '/images/subpages/bleu-de-chanel_gallery_1.webp',
        alt: 'Chanel Bleu de Chanel Parfum bottle staged on architectural pedestal',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/bleu-de-chanel_gallery_2.webp',
        alt: 'Cold twilight navy marble slab and polished titanium reflections',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/bleu-de-chanel_gallery_3.webp',
        alt: 'New Caledonian sandalwood, cedar and frosted mint twilight',
        width: 1600,
        height: 1000
      }
    ]
  },
  {
    slug: 'tobacco-vanille',
    title: 'Tobacco Vanille',
    heroTitle: 'Tobacco Vanille',
    heroTitleHtml: 'Tobacco <br />Vanille',
    category: 'oriental',
    categoryName: 'Eau de Parfum',
    descriptionHtml: "<p>Opulent, warm and iconic. Reminiscent of an English gentlemen's club, enriched with rich spices, aromatic cured tobacco leaf, and sweet wood sap.</p><p><strong>Top Notes:</strong> Cured Tobacco Leaf, Aromatic Spices.<br /><strong>Heart Notes:</strong> Tonka Bean, Tobacco Blossom, Vanilla, Cacao.<br /><strong>Base Notes:</strong> Dried Fruit Accord, Rich Woody Sap.</p>",
    descriptionText: "Opulent, warm and iconic. Reminiscent of an English gentlemen's club, enriched with rich spices, aromatic cured tobacco leaf, and sweet wood sap. Top Notes: Cured Tobacco Leaf, Aromatic Spices. Heart Notes: Tonka Bean, Tobacco Blossom, Vanilla, Cacao. Base Notes: Dried Fruit Accord, Rich Woody Sap.",
    allergensHtml: '<p>Concentration: <strong>Pure Parfum / 28%</strong></p>',
    allergensText: 'Concentration: Pure Parfum / 28%',
    tips: 'Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.',
    conservation: '36 months',
    weights: ['50ml', '100ml', '250ml'],
    slideBg: '#1c140e',
    jarImage: '/images/jars/tobacco-vanille.webp',
    sliderPreview: '/images/subpages/tobacco-vanille_preview.webp',
    fruitSvgMarkup: `<svg width="240" height="280" viewBox="0 0 240 280" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Baroque Tobacco Leaf Crest -->
  <path d="M120 20 C180 80 200 160 120 260 C40 160 60 80 120 20 Z" stroke="#C9934B" stroke-width="2.5" fill="#C9934B" fill-opacity="0.12"/>
  <line x1="120" y1="30" x2="120" y2="250" stroke="#C9934B" stroke-width="2"/>
  <path d="M120 70 Q160 100 170 140" stroke="#C9934B" stroke-width="1.5" fill="none"/>
  <path d="M120 70 Q80 100 70 140" stroke="#C9934B" stroke-width="1.5" fill="none"/>
  <path d="M120 120 Q165 150 165 190" stroke="#C9934B" stroke-width="1.5" fill="none"/>
  <path d="M120 120 Q75 150 75 190" stroke="#C9934B" stroke-width="1.5" fill="none"/>
  <circle cx="120" cy="20" r="6" fill="#C9934B"/>
</svg>`,
    gallery: [
      {
        url: '/images/subpages/tobacco-vanille_gallery_1.webp',
        alt: 'Tom Ford Tobacco Vanille Private Blend chess-piece flacon',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/tobacco-vanille_gallery_2.webp',
        alt: 'Split Madagascar vanilla orchid beans and cured Cuban tobacco leaves',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/tobacco-vanille_gallery_3.webp',
        alt: 'Dark mahogany library table, antique leather and candlelight warmth',
        width: 1600,
        height: 1000
      }
    ]
  },
  {
    slug: 'creed-aventus',
    title: 'Creed Aventus',
    heroTitle: 'Creed Aventus',
    heroTitleHtml: 'Creed <br />Aventus',
    category: 'woody',
    categoryName: 'Millésime',
    descriptionHtml: '<p>The legendary fragrance celebrating strength, power, and vision. Inspired by the dramatic life of an historic emperor, exuding triumph and effortless masculine magnetism.</p><p><strong>Top Notes:</strong> Lemon, Pink Pepper, Apple, Bergamot, Blackcurrant.<br /><strong>Heart Notes:</strong> Pineapple, Jasmine, Indonesian Patchouli.<br /><strong>Base Notes:</strong> Birch, Ambergris, Cedarwood, Oakmoss, Musk.</p>',
    descriptionText: 'The legendary fragrance celebrating strength, power, and vision. Inspired by the dramatic life of an historic emperor, exuding triumph and effortless masculine magnetism. Top Notes: Lemon, Pink Pepper, Apple, Bergamot, Blackcurrant. Heart Notes: Pineapple, Jasmine, Indonesian Patchouli. Base Notes: Birch, Ambergris, Cedarwood, Oakmoss, Musk.',
    allergensHtml: '<p>Concentration: <strong>Pure Parfum / 28%</strong></p>',
    allergensText: 'Concentration: Pure Parfum / 28%',
    tips: 'Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.',
    conservation: '36 months',
    weights: ['50ml', '100ml', '250ml'],
    slideBg: '#15171a',
    jarImage: '/images/jars/creed-aventus.webp',
    sliderPreview: '/images/subpages/creed-aventus_preview.webp',
    fruitSvgMarkup: `<svg width="240" height="280" viewBox="0 0 240 280" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Regal Equestrian Shield Silhouette -->
  <path d="M40 30 L200 30 C200 160 120 240 120 260 C120 240 40 160 40 30 Z" stroke="#B8C0C8" stroke-width="2.5" fill="#B8C0C8" fill-opacity="0.1"/>
  <path d="M60 50 L180 50 C180 150 120 215 120 230 C120 215 60 150 60 50 Z" stroke="#B8C0C8" stroke-width="1.5" stroke-dasharray="4 4" stroke-opacity="0.6"/>
  <!-- Crown Icon Representation -->
  <path d="M85 100 L95 130 L120 110 L145 130 L155 100 L160 145 L80 145 Z" fill="#B8C0C8" fill-opacity="0.4" stroke="#B8C0C8" stroke-width="1.5"/>
</svg>`,
    gallery: [
      {
        url: '/images/subpages/creed-aventus_gallery_1.webp',
        alt: 'Creed Aventus flacon on chiseled Nordic granite plinth',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/creed-aventus_gallery_2.webp',
        alt: 'Charred birch wood bark, dark oakmoss and fresh bergamot peel',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/creed-aventus_gallery_3.webp',
        alt: 'Imperial black velvet drapery with chiseled silver medallion',
        width: 1600,
        height: 1000
      }
    ]
  },
  {
    slug: 'grand-soir',
    title: 'Grand Soir',
    heroTitle: 'Grand Soir',
    heroTitleHtml: 'Grand <br />Soir',
    category: 'oriental',
    categoryName: 'Eau de Parfum',
    descriptionHtml: '<p>Dress in your finest attire and polish your look. Grand Soir radiates the amber-golden nocturnal magic of a starlit Parisian evening, rich with warmth and mystery.</p><p><strong>Top Notes:</strong> Spanish Labdanum, Warm Amber Accord.<br /><strong>Heart Notes:</strong> Siamese Benzoin Tears, Brazilian Tonka Bean.<br /><strong>Base Notes:</strong> Amber, Vanilla, Cedarwood.</p>',
    descriptionText: 'Dress in your finest attire and polish your look. Grand Soir radiates the amber-golden nocturnal magic of a starlit Parisian evening, rich with warmth and mystery. Top Notes: Spanish Labdanum, Warm Amber Accord. Heart Notes: Siamese Benzoin Tears, Brazilian Tonka Bean. Base Notes: Amber, Vanilla, Cedarwood.',
    allergensHtml: '<p>Concentration: <strong>Pure Parfum / 28%</strong></p>',
    allergensText: 'Concentration: Pure Parfum / 28%',
    tips: 'Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.',
    conservation: '36 months',
    weights: ['50ml', '100ml', '250ml'],
    slideBg: '#1e140d',
    jarImage: '/images/jars/grand-soir.webp',
    sliderPreview: '/images/subpages/grand-soir_preview.webp',
    fruitSvgMarkup: `<svg width="240" height="280" viewBox="0 0 240 280" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Radiant Art-Deco Golden Sunburst -->
  <circle cx="120" cy="140" r="35" fill="#E5A84B" fill-opacity="0.3" stroke="#E5A84B" stroke-width="2"/>
  <circle cx="120" cy="140" r="16" fill="#E5A84B"/>
  <g stroke="#E5A84B" stroke-width="2" stroke-linecap="round">
    <line x1="120" y1="40" x2="120" y2="85"/>
    <line x1="120" y1="195" x2="120" y2="240"/>
    <line x1="20" y1="140" x2="65" y2="140"/>
    <line x1="175" y1="140" x2="220" y2="140"/>
    <line x1="50" y1="70" x2="80" y2="100"/>
    <line x1="160" y1="180" x2="190" y2="210"/>
    <line x1="190" y1="70" x2="160" y2="100"/>
    <line x1="80" y1="180" x2="50" y2="210"/>
  </g>
</svg>`,
    gallery: [
      {
        url: '/images/subpages/grand-soir_gallery_1.webp',
        alt: 'Maison Francis Kurkdjian Grand Soir golden crystal flacon staged',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/grand-soir_gallery_2.webp',
        alt: 'Molten benzoin amber tears and raw golden resin on black lacquer',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/grand-soir_gallery_3.webp',
        alt: 'Warm golden bokeh lights over Haussmannian Paris twilight balcony',
        width: 1600,
        height: 1000
      }
    ]
  },
  {
    slug: 'oud-wood',
    title: 'Oud Wood',
    heroTitle: 'Oud Wood',
    heroTitleHtml: 'Oud <br />Wood',
    category: 'woody',
    categoryName: 'Eau de Parfum',
    descriptionHtml: "<p>One of the most rare, precious, and expensive ingredients in a perfumer's arsenal. Smoked exotic rosewood and cardamom give way to a smoky blend of rare oud wood, sandalwood, and vetiver.</p><p><strong>Top Notes:</strong> Rare Rosewood, Cardamom, Chinese Pepper.<br /><strong>Heart Notes:</strong> Agarwood (Oud), Sandalwood, Vetiver.<br /><strong>Base Notes:</strong> Tonka Bean, Creamy Vanilla, Amber.</p>",
    descriptionText: "One of the most rare, precious, and expensive ingredients in a perfumer's arsenal. Smoked exotic rosewood and cardamom give way to a smoky blend of rare oud wood, sandalwood, and vetiver. Top Notes: Rare Rosewood, Cardamom, Chinese Pepper. Heart Notes: Agarwood (Oud), Sandalwood, Vetiver. Base Notes: Tonka Bean, Creamy Vanilla, Amber.",
    allergensHtml: '<p>Concentration: <strong>Pure Parfum / 28%</strong></p>',
    allergensText: 'Concentration: Pure Parfum / 28%',
    tips: 'Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.',
    conservation: '36 months',
    weights: ['50ml', '100ml', '250ml'],
    slideBg: '#161314',
    jarImage: '/images/jars/oud-wood.webp',
    sliderPreview: '/images/subpages/oud-wood_preview.webp',
    fruitSvgMarkup: `<svg width="240" height="280" viewBox="0 0 240 280" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Sacred Woodgrain Geometric Rosette -->
  <polygon points="120,30 200,80 200,180 120,230 40,180 40,80" stroke="#A8826D" stroke-width="2.5" fill="#A8826D" fill-opacity="0.1"/>
  <circle cx="120" cy="130" r="55" stroke="#A8826D" stroke-width="1.8" stroke-dasharray="6 4"/>
  <circle cx="120" cy="130" r="35" stroke="#A8826D" stroke-width="2" fill="#A8826D" fill-opacity="0.25"/>
  <line x1="40" y1="80" x2="200" y2="180" stroke="#A8826D" stroke-width="1.2" stroke-opacity="0.6"/>
  <line x1="200" y1="80" x2="40" y2="180" stroke="#A8826D" stroke-width="1.2" stroke-opacity="0.6"/>
</svg>`,
    gallery: [
      {
        url: '/images/subpages/oud-wood_gallery_1.webp',
        alt: 'Tom Ford Oud Wood Private Blend smoked glass flacon',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/oud-wood_gallery_2.webp',
        alt: 'Rare resinous agarwood (Oud) cross-section woodgrain',
        width: 1600,
        height: 1000
      },
      {
        url: '/images/subpages/oud-wood_gallery_3.webp',
        alt: 'Minimalist Japanese charcoal slate and smoldering rosewood vapor',
        width: 1600,
        height: 1000
      }
    ]
  }
];

const fileContent = `export interface GalleryImage {
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductDetail {
  slug: string;
  title: string;
  heroTitle: string;
  heroTitleHtml: string;
  category: string;
  categoryName: string;
  descriptionHtml: string;
  descriptionText: string;
  allergensHtml: string;
  allergensText: string;
  tips: string;
  conservation: string;
  weights: string[];
  jarImage: string;
  sliderPreview: string;
  fruitSvgMarkup: string;
  slideBg: string;
  gallery: GalleryImage[];
}

export const OFFICIAL_PRODUCTS: ProductDetail[] = ${JSON.stringify(PRODUCTS_DATA, null, 2)};

export const PRODUCTS = OFFICIAL_PRODUCTS;
`;

fs.writeFileSync('e:/animtion/src/data/products.ts', fileContent, 'utf-8');
console.log('Successfully wrote e:/animtion/src/data/products.ts!');
