export interface GalleryImage {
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

export const OFFICIAL_PRODUCTS: ProductDetail[] = [
  {
    "slug": "ombre-leather",
    "title": "Ombré Leather",
    "heroTitle": "Ombré Leather",
    "heroTitleHtml": "Ombré <br />Leather",
    "category": "leather",
    "categoryName": "Extrait de Parfum",
    "descriptionHtml": "<p>Vast, unconstrained and driven. Ombré Leather reveals itself like a landscape in motion, where rocks turn to sunrise, and desert winds carry the tactile sensuality of black leather.</p><p><strong>Top Notes:</strong> Cardamom, Saffron.<br /><strong>Heart Notes:</strong> Black Leather, Jasmine Sambac.<br /><strong>Base Notes:</strong> Amber, Moss, Patchouli.</p>",
    "descriptionText": "Vast, unconstrained and driven. Ombré Leather reveals itself like a landscape in motion, where rocks turn to sunrise, and desert winds carry the tactile sensuality of black leather. Top Notes: Cardamom, Saffron. Heart Notes: Black Leather, Jasmine Sambac. Base Notes: Amber, Moss, Patchouli.",
    "allergensHtml": "<p>Concentration: <strong>Pure Parfum / 28%</strong></p>",
    "allergensText": "Concentration: Pure Parfum / 28%",
    "tips": "Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.",
    "conservation": "36 months",
    "weights": [
      "50ml",
      "100ml",
      "250ml"
    ],
    "slideBg": "#171513",
    "jarImage": "/images/jars/ombre-leather.webp",
    "sliderPreview": "/images/subpages/ombre-leather_preview.webp",
    "fruitSvgMarkup": "",
    "gallery": [
      {
        "url": "/images/subpages/ombre-leather_gallery_1.webp",
        "alt": "Tom Ford Ombré Leather on black leather jacket editorial",
        "width": 1600,
        "height": 1000
      },
      {
        "url": "/images/subpages/ombre-leather_gallery_2.webp",
        "alt": "Hand-stitched Italian black saddle leather and golden amber notes",
        "width": 1600,
        "height": 1000
      },
      {
        "url": "/images/subpages/ombre-leather_gallery_3.webp",
        "alt": "Cardamom vapor and dark leather textural chiaroscuro",
        "width": 1600,
        "height": 1000
      }
    ]
  },
  {
    "slug": "y-le-parfum",
    "title": "Y Le Parfum",
    "heroTitle": "Y Le Parfum",
    "heroTitleHtml": "Y Le <br />Parfum",
    "category": "woody",
    "categoryName": "Parfum Absolu",
    "descriptionHtml": "<p>An intense, dark interpretation of the iconic Y masculine signature. The exhilarating brightness of white French lavender crashes against the raw, woody strength of black Virginia cedarwood.</p><p><strong>Top Notes:</strong> Crisp Apple, Ginger, Aldehydes, Grapefruit.<br /><strong>Heart Notes:</strong> Diva Lavender, Sage, Geranium.<br /><strong>Base Notes:</strong> Dark Cedarwood, Olibanum, Tonka Bean, Patchouli.</p>",
    "descriptionText": "An intense, dark interpretation of the iconic Y masculine signature. The exhilarating brightness of white French lavender crashes against the raw, woody strength of black Virginia cedarwood. Top Notes: Crisp Apple, Ginger, Aldehydes, Grapefruit. Heart Notes: Diva Lavender, Sage, Geranium. Base Notes: Dark Cedarwood, Olibanum, Tonka Bean, Patchouli.",
    "allergensHtml": "<p>Concentration: <strong>Pure Parfum / 28%</strong></p>",
    "allergensText": "Concentration: Pure Parfum / 28%",
    "tips": "Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.",
    "conservation": "36 months",
    "weights": [
      "60ml",
      "100ml",
      "200ml"
    ],
    "slideBg": "#121318",
    "jarImage": "/images/jars/y-le-parfum.webp",
    "sliderPreview": "/images/subpages/y-le-parfum_preview.webp",
    "fruitSvgMarkup": "",
    "gallery": [
      {
        "url": "/images/subpages/y-le-parfum_gallery_1.webp",
        "alt": "Yves Saint Laurent Y Le Parfum monolithic black flacon on silk",
        "width": 1600,
        "height": 1000
      },
      {
        "url": "/images/subpages/y-le-parfum_gallery_2.webp",
        "alt": "Incense smoke and black Virginia cedarwood chiaroscuro",
        "width": 1600,
        "height": 1000
      },
      {
        "url": "/images/subpages/y-le-parfum_gallery_3.webp",
        "alt": "French Diva lavender absolute and dark mineral reflections",
        "width": 1600,
        "height": 1000
      }
    ]
  },
  {
    "slug": "acqua-di-gio-profumo",
    "title": "Acqua Di Giò Profumo",
    "heroTitle": "Profumo",
    "heroTitleHtml": "Acqua Di Giò <br />Profumo",
    "category": "aquatic",
    "categoryName": "Parfum",
    "descriptionHtml": "<p>Born from volcanic rock and deep ocean waters. An intense mineral aquatic fragrance colliding with airy incense and dark patchouli, evoking raw waves crashing against black volcanic cliffs.</p><p><strong>Top Notes:</strong> Marine Accords, Bergamot.<br /><strong>Heart Notes:</strong> Rosemary, Sage, Geranium.<br /><strong>Base Notes:</strong> Olibanum Incense, Indonesian Patchouli.</p>",
    "descriptionText": "Born from volcanic rock and deep ocean waters. An intense mineral aquatic fragrance colliding with airy incense and dark patchouli, evoking raw waves crashing against black volcanic cliffs. Top Notes: Marine Accords, Bergamot. Heart Notes: Rosemary, Sage, Geranium. Base Notes: Olibanum Incense, Indonesian Patchouli.",
    "allergensHtml": "<p>Concentration: <strong>Pure Parfum / 28%</strong></p>",
    "allergensText": "Concentration: Pure Parfum / 28%",
    "tips": "Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.",
    "conservation": "36 months",
    "weights": [
      "75ml",
      "125ml"
    ],
    "slideBg": "#0f1518",
    "jarImage": "/images/jars/acqua-di-gio-profumo.webp",
    "sliderPreview": "/images/subpages/acqua-di-gio-profumo_preview.webp",
    "fruitSvgMarkup": "",
    "gallery": [
      {
        "url": "/images/subpages/acqua-di-gio-profumo_gallery_1.webp",
        "alt": "Giorgio Armani Acqua Di Giò Profumo on black silk",
        "width": 1600,
        "height": 1000
      },
      {
        "url": "/images/subpages/acqua-di-gio-profumo_gallery_2.webp",
        "alt": "Black volcanic sea rocks and Atlantic spray reflection",
        "width": 1600,
        "height": 1000
      },
      {
        "url": "/images/subpages/acqua-di-gio-profumo_gallery_3.webp",
        "alt": "Silver metallic base and dark liquid reflections",
        "width": 1600,
        "height": 1000
      }
    ]
  },
  {
    "slug": "sauvage-elixir",
    "title": "Sauvage Elixir",
    "heroTitle": "Sauvage Elixir",
    "heroTitleHtml": "Sauvage <br />Elixir",
    "category": "spicy",
    "categoryName": "Elixir Absolu",
    "descriptionHtml": "<p>An extraordinarily concentrated fragrance steeped in the iconic freshness of Sauvage with an intoxicating heart of spices, a custom-crafted lavender essence, and a blend of rich, smoldering woods.</p><p><strong>Top Notes:</strong> Cinnamon, Nutmeg, Cardamom, Grapefruit.<br /><strong>Heart Notes:</strong> Nyons AOP Lavender.<br /><strong>Base Notes:</strong> Licorice, Sandalwood, Amber, Patchouli, Haitian Vetiver.</p>",
    "descriptionText": "An extraordinarily concentrated fragrance steeped in the iconic freshness of Sauvage with an intoxicating heart of spices, a custom-crafted lavender essence, and a blend of rich, smoldering woods. Top Notes: Cinnamon, Nutmeg, Cardamom, Grapefruit. Heart Notes: Nyons AOP Lavender. Base Notes: Licorice, Sandalwood, Amber, Patchouli, Haitian Vetiver.",
    "allergensHtml": "<p>Concentration: <strong>Elixir Absolu / 32%</strong></p>",
    "allergensText": "Concentration: Elixir Absolu / 32%",
    "tips": "Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.",
    "conservation": "36 months",
    "weights": [
      "60ml",
      "100ml"
    ],
    "slideBg": "#10121a",
    "jarImage": "/images/jars/sauvage-elixir.webp",
    "sliderPreview": "/images/subpages/sauvage-elixir_preview.webp",
    "fruitSvgMarkup": "",
    "gallery": [
      {
        "url": "/images/subpages/sauvage-elixir_gallery_1.webp",
        "alt": "Dior Sauvage Elixir midnight obsidian flacon studio photography",
        "width": 1600,
        "height": 1000
      },
      {
        "url": "/images/subpages/sauvage-elixir_gallery_2.webp",
        "alt": "Smoldering spice market cinnamon, nutmeg, and dark sandalwood",
        "width": 1600,
        "height": 1000
      },
      {
        "url": "/images/subpages/sauvage-elixir_gallery_3.webp",
        "alt": "Midnight desert twilight blue chiaroscuro and silver typography",
        "width": 1600,
        "height": 1000
      }
    ]
  },
  {
    "slug": "bleu-de-chanel",
    "title": "Bleu de Chanel",
    "heroTitle": "Bleu de Chanel",
    "heroTitleHtml": "Bleu de <br />Chanel",
    "category": "woody",
    "categoryName": "Parfum",
    "descriptionHtml": "<p>The most intense of the Bleu de Chanel fragrances. Powerful and refined, an intensely woody aromatic opening with fresh zest followed by rich New Caledonian sandalwood that unfurls its generous, powerful accords.</p><p><strong>Top Notes:</strong> Lemon Zest, Bergamot, Mint, Artemisia.<br /><strong>Heart Notes:</strong> Lavender, Geranium, Pineapple, Crisp Green Notes.<br /><strong>Base Notes:</strong> Sandalwood, Cedar, Amberwood, Iso E Super, Tonka Bean.</p>",
    "descriptionText": "The most intense of the Bleu de Chanel fragrances. Powerful and refined, an intensely woody aromatic opening with fresh zest followed by rich New Caledonian sandalwood that unfurls its generous, powerful accords. Top Notes: Lemon Zest, Bergamot, Mint, Artemisia. Heart Notes: Lavender, Geranium, Pineapple, Crisp Green Notes. Base Notes: Sandalwood, Cedar, Amberwood, Iso E Super, Tonka Bean.",
    "allergensHtml": "<p>Concentration: <strong>Pure Parfum / 28%</strong></p>",
    "allergensText": "Concentration: Pure Parfum / 28%",
    "tips": "Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.",
    "conservation": "36 months",
    "weights": [
      "50ml",
      "100ml",
      "150ml"
    ],
    "slideBg": "#0e1117",
    "jarImage": "/images/jars/bleu-de-chanel.webp",
    "sliderPreview": "/images/subpages/bleu-de-chanel_preview.webp",
    "fruitSvgMarkup": "",
    "gallery": [
      {
        "url": "/images/subpages/bleu-de-chanel_gallery_1.webp",
        "alt": "Bleu de Chanel Parfum monolithic obsidian flacon with gold letters",
        "width": 1600,
        "height": 1000
      },
      {
        "url": "/images/subpages/bleu-de-chanel_gallery_2.webp",
        "alt": "Architectural black glass reflections on dark polished slate",
        "width": 1600,
        "height": 1000
      },
      {
        "url": "/images/subpages/bleu-de-chanel_gallery_3.webp",
        "alt": "New Caledonian sandalwood shavings and smoked cedarwood",
        "width": 1600,
        "height": 1000
      }
    ]
  },
  {
    "slug": "bvlgari-man-in-black",
    "title": "Bvlgari Man In Black",
    "heroTitle": "Bvlgari Man In Black",
    "heroTitleHtml": "Bvlgari <br />Man In Black",
    "category": "oriental",
    "categoryName": "Parfum",
    "descriptionHtml": "<p>A neo-oriental signature with an intense magnetic character. Expressing a powerful duality of dark spicy rum, precious iris, and smoldering leather notes encased in a monolithic, chiseled matte black flacon with warm rose gold accents.</p><p><strong>Top Notes:</strong> Spiced Rum, Cardamom, Vibrant Spices.<br /><strong>Heart Notes:</strong> Tuberose, Iris Absolute, Leather Accord.<br /><strong>Base Notes:</strong> Benzoin, Tonka Bean, Guaiac Wood, Smoked Amber.</p>",
    "descriptionText": "A neo-oriental signature with an intense magnetic character. Expressing a powerful duality of dark spicy rum, precious iris, and smoldering leather notes encased in a monolithic, chiseled matte black flacon with warm rose gold accents. Top Notes: Spiced Rum, Cardamom, Vibrant Spices. Heart Notes: Tuberose, Iris Absolute, Leather Accord. Base Notes: Benzoin, Tonka Bean, Guaiac Wood, Smoked Amber.",
    "allergensHtml": "<p>Concentration: <strong>Pure Parfum / 25%</strong></p>",
    "allergensText": "Concentration: Pure Parfum / 25%",
    "tips": "Apply to pulse points: wrists, inner elbows, and base of neck. The warmth of your body amplifies the projection of precious raw absolutes.",
    "conservation": "36 months",
    "weights": [
      "60ml",
      "100ml",
      "150ml"
    ],
    "slideBg": "#141010",
    "jarImage": "/images/jars/bvlgari-man-in-black.webp",
    "sliderPreview": "/images/subpages/bvlgari-man-in-black_preview.webp",
    "fruitSvgMarkup": "",
    "gallery": [
      {
        "url": "/images/subpages/bvlgari-man-in-black_gallery_1.webp",
        "alt": "Bvlgari Man In Black on volcanic rock in warm amber embers",
        "width": 1600,
        "height": 1000
      },
      {
        "url": "/images/subpages/bvlgari-man-in-black_gallery_2.webp",
        "alt": "Bvlgari Man In Black monolithic box and flacon reflections",
        "width": 1600,
        "height": 1000
      },
      {
        "url": "/images/subpages/bvlgari-man-in-black_gallery_3.webp",
        "alt": "Chiseled matte black shoulders and rose gold Roman typography",
        "width": 1600,
        "height": 1000
      }
    ]
  }
];

export const PRODUCTS = OFFICIAL_PRODUCTS;
