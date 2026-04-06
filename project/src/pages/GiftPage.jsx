import { useEffect, useRef, useState } from "react";
import "./gift-page.css";

const MOBILE_NAV_BREAKPOINT = 768;

const lipstickProducts = [
  {
    id: 1,
    image: "/lip_1.png",
    badge: "BESTSELLER",
    title: "Matte As Hell Crayon Lipstick",
    finish: "Matte crayon finish",
    price: "Rs. 899.00",
    ratingCount: "(1442)",
    shades: "+18 Shades",
    rating: 4,
    swatches: ["#5c0c1c", "#e0a7ae", "#b85067", "#7f273f", "#7f1826"]
  },
  {
    id: 2,
    image: "/lip_2.png",
    badge: "BESTSELLER",
    title: "Glide Peptide Serum Lipstick",
    finish: "Velvety matte finish",
    price: "Rs. 499.00",
    ratingCount: "(724)",
    shades: "+2 Shades",
    rating: 4,
    swatches: ["#b1726c", "#934f47", "#a65e57", "#bd5b6f", "#b13356"]
  },
  {
    id: 3,
    image: "/lip_3.png",
    badge: "NEW LAUNCH",
    title: "Glide Peptide Plumping Gloss Stick",
    finish: "Plumping gloss stick",
    price: "Rs. 699.00",
    ratingCount: "(399)",
    shades: "+2 Shades",
    rating: 4,
    swatches: ["#ff9b73", "#f8b6ac", "#f1a59f", "#bf6466", "#c44774"]
  },
  {
    id: 4,
    image: "/lip_4.png",
    badge: "BESTSELLER",
    title: "Matte Attack Transferproof Lipstick",
    finish: "Transferproof lipstick",
    price: "Rs. 749.00",
    ratingCount: "(1167)",
    shades: "+10 Shades",
    rating: 4,
    swatches: ["#5a1120", "#9b5266", "#b0747f", "#9a6370", "#745245"]
  },
  {
    id: 5,
    image: "/lip_5.png",
    badge: "TRENDING",
    title: "Bold Pout Liquid Lipstick",
    finish: "Long stay liquid matte",
    price: "Rs. 599.00",
    ratingCount: "(632)",
    shades: "+6 Shades",
    rating: 5,
    swatches: ["#7e1d39", "#bd4b6f", "#e2b1c2", "#7a2330", "#4e0d17"]
  },
  {
    id: 6,
    image: "/lip_6.png",
    badge: "HOT PICK",
    title: "Creamy Touch Satin Lipstick",
    finish: "Creamy satin color",
    price: "Rs. 549.00",
    ratingCount: "(584)",
    shades: "+5 Shades",
    rating: 4,
    swatches: ["#7c1027", "#bf566c", "#d98b95", "#9e3341", "#c57757"]
  },
  {
    id: 7,
    image: "/lip_7.png",
    badge: "LIMITED",
    title: "Soft Kiss Hydrating Lip Color",
    finish: "Hydrating color melt",
    price: "Rs. 649.00",
    ratingCount: "(458)",
    shades: "+4 Shades",
    rating: 4,
    swatches: ["#8d2541", "#cb7892", "#e1abb2", "#a45c48", "#70353a"]
  },
  {
    id: 8,
    image: "/lip_8.png",
    badge: "BESTSELLER",
    title: "Ultra Shine Luxe Lipstick",
    finish: "Shine finish lipstick",
    price: "Rs. 799.00",
    ratingCount: "(903)",
    shades: "+8 Shades",
    rating: 5,
    swatches: ["#551422", "#aa4558", "#d79299", "#a56759", "#845e55"]
  },
  {
    id: 9,
    image: "/lip_9.png",
    badge: "NEW",
    title: "Bare Velvet Cream Lipstick",
    finish: "Velvet cream finish",
    price: "Rs. 579.00",
    ratingCount: "(521)",
    shades: "+5 Shades",
    rating: 4,
    swatches: ["#6c1020", "#b04d63", "#d88a9e", "#945967", "#7f3a48"]
  },
  {
    id: 10,
    image: "/lip_10.png",
    badge: "HOT PICK",
    title: "Color Lock Satin Lipstick",
    finish: "Satin smooth color",
    price: "Rs. 629.00",
    ratingCount: "(608)",
    shades: "+7 Shades",
    rating: 5,
    swatches: ["#541019", "#a84054", "#d27f91", "#9b5961", "#724346"]
  }
];

const makeupProducts = [
  {
    id: 11,
    image: "/makeup_1.png",
    badge: "BESTSELLER",
    title: "Radiant Glow Primer",
    finish: "Smooth blur primer",
    price: "Rs. 899.00",
    ratingCount: "(838)",
    shades: "+4 Shades",
    rating: 4,
    swatches: ["#e7c0ae", "#dfad97", "#ca8d76", "#9c6554", "#73453b"]
  },
  {
    id: 12,
    image: "/makeup_2.png",
    badge: "HOT PICK",
    title: "Soft Blend Foundation",
    finish: "Lightweight base",
    price: "Rs. 999.00",
    ratingCount: "(954)",
    shades: "+12 Shades",
    rating: 5,
    swatches: ["#f1d6c4", "#d5a98f", "#b98368", "#8f5b49", "#5f3529"]
  },
  {
    id: 13,
    image: "/makeup_3.png",
    badge: "NEW",
    title: "Velvet Finish Compact",
    finish: "Soft matte compact",
    price: "Rs. 749.00",
    ratingCount: "(526)",
    shades: "+6 Shades",
    rating: 4,
    swatches: ["#f5d9c4", "#ddb697", "#c08c6c", "#98674d", "#714432"]
  },
  {
    id: 14,
    image: "/makeup_4.png",
    badge: "TRENDING",
    title: "Satin Cover Concealer",
    finish: "Crease-proof finish",
    price: "Rs. 699.00",
    ratingCount: "(611)",
    shades: "+8 Shades",
    rating: 4,
    swatches: ["#f0d5c1", "#d9b08f", "#b58363", "#8e624b", "#603f30"]
  },
  {
    id: 15,
    image: "/makeup_5.png",
    badge: "BESTSELLER",
    title: "Flush Tint Blush Duo",
    finish: "Silky blush color",
    price: "Rs. 599.00",
    ratingCount: "(432)",
    shades: "+5 Shades",
    rating: 4,
    swatches: ["#f4b4b8", "#e58997", "#d2637b", "#ba4b6e", "#8f3559"]
  },
  {
    id: 16,
    image: "/makeup_6.png",
    badge: "PRO",
    title: "Defined Eyes Kajal Pen",
    finish: "Smudge-proof kajal",
    price: "Rs. 349.00",
    ratingCount: "(1188)",
    shades: "+2 Shades",
    rating: 5,
    swatches: ["#2c2c2c", "#535353", "#777777", "#9f9f9f", "#c5c5c5"]
  },
  {
    id: 17,
    image: "/makeup_7.png",
    badge: "NEW",
    title: "Lash Lift Mascara",
    finish: "Volume boost finish",
    price: "Rs. 459.00",
    ratingCount: "(503)",
    shades: "+3 Shades",
    rating: 4,
    swatches: ["#1d1d1d", "#413a3a", "#6b5e5e", "#9c8888", "#c0abab"]
  },
  {
    id: 18,
    image: "/makeup_8.png",
    badge: "HOT PICK",
    title: "Sculpt Glow Bronzer",
    finish: "Warm contour glow",
    price: "Rs. 799.00",
    ratingCount: "(389)",
    shades: "+4 Shades",
    rating: 4,
    swatches: ["#f0c7a5", "#d49d73", "#ae6e45", "#845133", "#5e3925"]
  },
  {
    id: 19,
    image: "/makeup_9.png",
    badge: "LIMITED",
    title: "Shimmer Pop Highlighter",
    finish: "Radiant glow finish",
    price: "Rs. 649.00",
    ratingCount: "(477)",
    shades: "+5 Shades",
    rating: 4,
    swatches: ["#fff1c7", "#f5d995", "#e6bc68", "#ca9343", "#9f6c2d"]
  },
  {
    id: 20,
    image: "/makeup_10.png",
    badge: "BESTSELLER",
    title: "Brow Shape Styling Kit",
    finish: "Natural brow hold",
    price: "Rs. 529.00",
    ratingCount: "(692)",
    shades: "+4 Shades",
    rating: 5,
    swatches: ["#5f4634", "#7b5a40", "#9a7352", "#b58d67", "#d0ad85"]
  }
];

const perfumeProducts = [
  {
    id: 21,
    image: "/perfume_1.png",
    badge: "BESTSELLER",
    title: "Velvet Bloom Eau De Parfum",
    finish: "Floral musk blend",
    price: "Rs. 999.00",
    ratingCount: "(842)",
    shades: "+3 Sizes",
    rating: 5,
    swatches: ["#f5d7d0", "#dca9a1", "#bd7c77", "#8d5856", "#5e3a3d"]
  },
  {
    id: 22,
    image: "/perfume_2.png",
    badge: "HOT PICK",
    title: "Midnight Rose Mist",
    finish: "Deep romantic scent",
    price: "Rs. 899.00",
    ratingCount: "(637)",
    shades: "+2 Sizes",
    rating: 4,
    swatches: ["#f3c4d7", "#d87fa3", "#b74d77", "#7f2f50", "#4e1e33"]
  },
  {
    id: 23,
    image: "/perfume_3.png",
    badge: "NEW",
    title: "Citrus Rush Splash",
    finish: "Fresh citrus aroma",
    price: "Rs. 749.00",
    ratingCount: "(491)",
    shades: "+4 Sizes",
    rating: 4,
    swatches: ["#fff0bf", "#f8d56d", "#e8b63c", "#bb8330", "#7d5323"]
  },
  {
    id: 24,
    image: "/perfume_4.png",
    badge: "LIMITED",
    title: "Amber Silk Essence",
    finish: "Warm amber tone",
    price: "Rs. 959.00",
    ratingCount: "(552)",
    shades: "+2 Sizes",
    rating: 5,
    swatches: ["#f1ddc3", "#d4b086", "#bb875a", "#895d3e", "#583927"]
  },
  {
    id: 25,
    image: "/perfume_5.png",
    badge: "TRENDING",
    title: "Ocean Air Perfume",
    finish: "Clean aquatic scent",
    price: "Rs. 689.00",
    ratingCount: "(384)",
    shades: "+3 Sizes",
    rating: 4,
    swatches: ["#d8f0ff", "#9ed4ee", "#6db4d2", "#4a859f", "#33586b"]
  },
  {
    id: 26,
    image: "/perfume_6.png",
    badge: "BESTSELLER",
    title: "Pure Petal Fragrance",
    finish: "Soft floral perfume",
    price: "Rs. 799.00",
    ratingCount: "(716)",
    shades: "+3 Sizes",
    rating: 4,
    swatches: ["#ffe0ea", "#efb3c9", "#d77d9e", "#a74f73", "#73334f"]
  },
  {
    id: 27,
    image: "/perfume_7.png",
    badge: "HOT PICK",
    title: "Golden Hour Perfume",
    finish: "Sunlit sweet scent",
    price: "Rs. 859.00",
    ratingCount: "(508)",
    shades: "+2 Sizes",
    rating: 4,
    swatches: ["#fff0c8", "#f0cf7e", "#d9ab4d", "#a57a31", "#6b4d24"]
  },
  {
    id: 28,
    image: "/perfume_8.png",
    badge: "NEW",
    title: "Muse Noir Spray",
    finish: "Bold woody accord",
    price: "Rs. 949.00",
    ratingCount: "(463)",
    shades: "+2 Sizes",
    rating: 5,
    swatches: ["#d9d9d9", "#989898", "#656565", "#3f3f3f", "#1f1f1f"]
  },
  {
    id: 29,
    image: "/perfume_9.png",
    badge: "LIMITED",
    title: "Berry Luxe Perfume",
    finish: "Sweet berry trail",
    price: "Rs. 919.00",
    ratingCount: "(401)",
    shades: "+4 Sizes",
    rating: 4,
    swatches: ["#f3c6dc", "#d985af", "#b75883", "#86415f", "#55263f"]
  },
  {
    id: 30,
    image: "/perfume_10.png",
    badge: "BESTSELLER",
    title: "Classic White Perfume",
    finish: "Powder fresh scent",
    price: "Rs. 799.00",
    ratingCount: "(688)",
    shades: "+3 Sizes",
    rating: 5,
    swatches: ["#f7f3ef", "#ded1c3", "#bca68b", "#8f765f", "#5d4d3f"]
  }
];

const jewelleryProducts = [
  {
    id: 31,
    image: "/je_1.png",
    badge: "BESTSELLER",
    title: "Crystal Drop Earrings",
    finish: "Elegant party shine",
    price: "Rs. 999.00",
    ratingCount: "(712)",
    shades: "+4 Styles",
    rating: 5,
    swatches: ["#f4d8a9", "#d6b16e", "#b68b46", "#7f5f2f", "#4c3920"]
  },
  {
    id: 32,
    image: "/je_2.png",
    badge: "NEW",
    title: "Classic Pearl Necklace",
    finish: "Soft pearl glow",
    price: "Rs. 899.00",
    ratingCount: "(536)",
    shades: "+3 Styles",
    rating: 4,
    swatches: ["#f5efe7", "#e0d1c0", "#c6b19d", "#9e856f", "#6e5a49"]
  },
  {
    id: 33,
    image: "/je_3.png",
    badge: "HOT PICK",
    title: "Rose Gold Ring Set",
    finish: "Slim polished rings",
    price: "Rs. 749.00",
    ratingCount: "(468)",
    shades: "+5 Styles",
    rating: 4,
    swatches: ["#f7d0c8", "#e4aa9e", "#cb8378", "#9e5c53", "#6b3d38"]
  },
  {
    id: 34,
    image: "/je_4.png",
    badge: "LIMITED",
    title: "Charm Bracelet Stack",
    finish: "Layered charm finish",
    price: "Rs. 959.00",
    ratingCount: "(389)",
    shades: "+4 Styles",
    rating: 4,
    swatches: ["#f9e4b6", "#e7c16e", "#c9953e", "#8f6728", "#5f451e"]
  },
  {
    id: 35,
    image: "/je_5.png",
    badge: "BESTSELLER",
    title: "Statement Hoop Earrings",
    finish: "Bold glossy hoops",
    price: "Rs. 699.00",
    ratingCount: "(628)",
    shades: "+6 Styles",
    rating: 5,
    swatches: ["#f3d7a7", "#d8af63", "#bd8a38", "#8a6327", "#5b421d"]
  },
  {
    id: 36,
    image: "/je_6.png",
    badge: "TRENDING",
    title: "Minimal Chain Pendant",
    finish: "Lightweight gold tone",
    price: "Rs. 799.00",
    ratingCount: "(507)",
    shades: "+3 Styles",
    rating: 4,
    swatches: ["#f4e0b8", "#ddbe7f", "#c29645", "#8a6a2d", "#59441f"]
  },
  {
    id: 37,
    image: "/je_7.png",
    badge: "NEW",
    title: "Emerald Luxe Studs",
    finish: "Jewel tone sparkle",
    price: "Rs. 829.00",
    ratingCount: "(421)",
    shades: "+2 Styles",
    rating: 4,
    swatches: ["#d0f0e0", "#76c5a2", "#3b9273", "#28634f", "#183d31"]
  },
  {
    id: 38,
    image: "/je_8.png",
    badge: "HOT PICK",
    title: "Layered Anklet Duo",
    finish: "Delicate dual chain",
    price: "Rs. 649.00",
    ratingCount: "(354)",
    shades: "+4 Styles",
    rating: 4,
    swatches: ["#f6e2b7", "#ddbe76", "#c08f3d", "#8d672a", "#5f451c"]
  },
  {
    id: 39,
    image: "/je_9.png",
    badge: "BESTSELLER",
    title: "Sparkle Stone Hair Pin",
    finish: "Crystal pin accent",
    price: "Rs. 559.00",
    ratingCount: "(286)",
    shades: "+5 Styles",
    rating: 4,
    swatches: ["#efe8f5", "#cfc0de", "#aa8dbe", "#7a618e", "#4f3d61"]
  },
  {
    id: 40,
    image: "/je_10.png",
    badge: "LIMITED",
    title: "Royal Bridal Set",
    finish: "Grand festive shine",
    price: "Rs. 999.00",
    ratingCount: "(603)",
    shades: "+2 Styles",
    rating: 5,
    swatches: ["#f8dfb1", "#e7bc65", "#c98d2a", "#91641f", "#5d4118"]
  }
];

const haircareProducts = [
  {
    id: 41,
    image: "/hc_1.png",
    badge: "BESTSELLER",
    title: "Silk Repair Shampoo",
    finish: "Smooth repair cleanse",
    price: "Rs. 799.00",
    ratingCount: "(821)",
    shades: "+3 Sizes",
    rating: 5,
    swatches: ["#f5e4c8", "#ddbb83", "#c18f49", "#8f672c", "#5f461e"]
  },
  {
    id: 42,
    image: "/hc_2.png",
    badge: "NEW",
    title: "Gloss Therapy Conditioner",
    finish: "Soft shine finish",
    price: "Rs. 699.00",
    ratingCount: "(608)",
    shades: "+2 Sizes",
    rating: 4,
    swatches: ["#f1d9d2", "#d8aba1", "#bc7f73", "#8a5c53", "#5e3e38"]
  },
  {
    id: 43,
    image: "/hc_3.png",
    badge: "HOT PICK",
    title: "Herbal Root Hair Oil",
    finish: "Nourishing scalp care",
    price: "Rs. 549.00",
    ratingCount: "(744)",
    shades: "+4 Sizes",
    rating: 4,
    swatches: ["#e6efcf", "#bed28a", "#93aa4e", "#63743a", "#3d4a25"]
  },
  {
    id: 44,
    image: "/hc_4.png",
    badge: "BESTSELLER",
    title: "Volume Lift Hair Mask",
    finish: "Deep care moisture",
    price: "Rs. 899.00",
    ratingCount: "(532)",
    shades: "+3 Sizes",
    rating: 4,
    swatches: ["#efe2c8", "#d2b78d", "#b78f58", "#83663d", "#544027"]
  },
  {
    id: 45,
    image: "/hc_5.png",
    badge: "LIMITED",
    title: "Curl Bounce Styling Cream",
    finish: "Defined curl hold",
    price: "Rs. 649.00",
    ratingCount: "(418)",
    shades: "+2 Sizes",
    rating: 4,
    swatches: ["#f4dcc4", "#ddb289", "#c58a5e", "#936240", "#624129"]
  },
  {
    id: 46,
    image: "/hc_6.png",
    badge: "TRENDING",
    title: "Frizz Control Hair Serum",
    finish: "Anti-frizz gloss",
    price: "Rs. 599.00",
    ratingCount: "(693)",
    shades: "+3 Sizes",
    rating: 5,
    swatches: ["#f4edd6", "#d9c992", "#b8a456", "#84763b", "#574e28"]
  },
  {
    id: 47,
    image: "/hc_7.png",
    badge: "NEW",
    title: "Keratin Rescue Spray",
    finish: "Daily heat shield",
    price: "Rs. 729.00",
    ratingCount: "(377)",
    shades: "+2 Sizes",
    rating: 4,
    swatches: ["#e1f0f2", "#a8d2d8", "#6daab7", "#4b7985", "#324f58"]
  },
  {
    id: 48,
    image: "/hc_8.png",
    badge: "HOT PICK",
    title: "Scalp Refresh Tonic",
    finish: "Cooling scalp boost",
    price: "Rs. 489.00",
    ratingCount: "(455)",
    shades: "+4 Sizes",
    rating: 4,
    swatches: ["#e5f4df", "#b8d8a9", "#88b26d", "#62824d", "#405833"]
  },
  {
    id: 49,
    image: "/hc_9.png",
    badge: "BESTSELLER",
    title: "Overnight Repair Elixir",
    finish: "Night repair formula",
    price: "Rs. 949.00",
    ratingCount: "(581)",
    shades: "+2 Sizes",
    rating: 5,
    swatches: ["#efe0d0", "#d1b097", "#b38261", "#835a40", "#553827"]
  },
  {
    id: 50,
    image: "/hc_10.png",
    badge: "PRO",
    title: "Salon Finish Hair Mousse",
    finish: "Light volume hold",
    price: "Rs. 529.00",
    ratingCount: "(349)",
    shades: "+3 Sizes",
    rating: 4,
    swatches: ["#ececec", "#c9c9c9", "#9f9f9f", "#707070", "#464646"]
  }
];

const skincareProducts = [
  {
    id: 51,
    image: "/sc_1.png",
    badge: "BESTSELLER",
    title: "Dew Boost Face Wash",
    finish: "Fresh gel cleanse",
    price: "Rs. 399.00",
    ratingCount: "(931)",
    shades: "+3 Sizes",
    rating: 5,
    swatches: ["#dff6f1", "#9cd7c8", "#63b69f", "#427f6d", "#2d5749"]
  },
  {
    id: 52,
    image: "/sc_2.png",
    badge: "NEW",
    title: "Glass Skin Essence",
    finish: "Hydrating glow layer",
    price: "Rs. 899.00",
    ratingCount: "(582)",
    shades: "+2 Sizes",
    rating: 4,
    swatches: ["#eef7ff", "#b6d7f4", "#7bb3df", "#5686ac", "#37576f"]
  },
  {
    id: 53,
    image: "/sc_3.png",
    badge: "HOT PICK",
    title: "Vitamin C Day Serum",
    finish: "Brightening daily serum",
    price: "Rs. 749.00",
    ratingCount: "(768)",
    shades: "+4 Sizes",
    rating: 5,
    swatches: ["#fff2ca", "#f2d56d", "#d9b237", "#987722", "#655019"]
  },
  {
    id: 54,
    image: "/sc_4.png",
    badge: "BESTSELLER",
    title: "Ceramide Moisture Cream",
    finish: "Barrier repair cream",
    price: "Rs. 999.00",
    ratingCount: "(644)",
    shades: "+3 Sizes",
    rating: 4,
    swatches: ["#f7eadb", "#dfc4a8", "#c3a07b", "#8f7456", "#5e4b36"]
  },
  {
    id: 55,
    image: "/sc_5.png",
    badge: "LIMITED",
    title: "Night Reset Sleeping Mask",
    finish: "Overnight hydration",
    price: "Rs. 829.00",
    ratingCount: "(409)",
    shades: "+2 Sizes",
    rating: 4,
    swatches: ["#e8dff4", "#bfa8de", "#9879bf", "#69538d", "#43355d"]
  },
  {
    id: 56,
    image: "/sc_6.png",
    badge: "TRENDING",
    title: "Soothe Aloe Gel",
    finish: "Cooling skin relief",
    price: "Rs. 299.00",
    ratingCount: "(1208)",
    shades: "+4 Sizes",
    rating: 5,
    swatches: ["#def5dd", "#a9d8a5", "#72b970", "#4d864d", "#315632"]
  },
  {
    id: 57,
    image: "/sc_7.png",
    badge: "BESTSELLER",
    title: "Glow Tonic Exfoliator",
    finish: "Gentle resurfacing toner",
    price: "Rs. 699.00",
    ratingCount: "(557)",
    shades: "+3 Sizes",
    rating: 4,
    swatches: ["#ffe7c8", "#f1bf77", "#d3943f", "#94642a", "#63431d"]
  },
  {
    id: 58,
    image: "/sc_8.png",
    badge: "NEW",
    title: "Rose Water Mist",
    finish: "Refreshing face mist",
    price: "Rs. 359.00",
    ratingCount: "(473)",
    shades: "+2 Sizes",
    rating: 4,
    swatches: ["#ffe1eb", "#f0abc2", "#d57995", "#96526b", "#623646"]
  },
  {
    id: 59,
    image: "/sc_9.png",
    badge: "HOT PICK",
    title: "Clay Detox Mask",
    finish: "Deep pore cleansing",
    price: "Rs. 549.00",
    ratingCount: "(516)",
    shades: "+3 Sizes",
    rating: 4,
    swatches: ["#ece8df", "#c6bda9", "#9f9277", "#716752", "#4b4538"]
  },
  {
    id: 60,
    image: "/sc_10.png",
    badge: "PRO",
    title: "SPF Shield Day Cream",
    finish: "Daily UV protection",
    price: "Rs. 949.00",
    ratingCount: "(688)",
    shades: "+2 Sizes",
    rating: 5,
    swatches: ["#f7f1df", "#e5d6a8", "#c9b36e", "#8f7e44", "#5d532f"]
  }
];

function RatingStars({ rating }) {
  return (
    <span className="gift-product-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span
          key={index}
          className={index < rating ? "gift-product-star is-filled" : "gift-product-star"}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </span>
  );
}

function ProductSection({ section, sectionRef, onPreview }) {
  return (
    <section ref={sectionRef} className="gift-store-section" id={`${section.key}-collection`}>
      <div className="gift-store-heading">
        <h2>{section.heading}</h2>
        <p>{section.products.length} products</p>
      </div>

      <div className="gift-product-grid">
        {section.products.map((product) => (
          <article key={product.id} className="gift-product-card">
            <button
              type="button"
              className="gift-product-visual gift-product-visual-button"
              style={{ backgroundImage: `url(${product.image})` }}
              aria-label={`Open full screen view of ${product.title}`}
              onClick={() => onPreview(product)}
            >
              <span className="gift-product-badge">{product.badge}</span>
            </button>

            <div className="gift-product-body">
              <div className="gift-product-swatches">
                <div className="gift-product-swatches-row" aria-hidden="true">
                  {product.swatches.map((swatch) => (
                    <span
                      key={swatch}
                      className="gift-product-swatch"
                      style={{ backgroundColor: swatch }}
                    />
                  ))}
                </div>
                <span className="gift-product-shades">{product.shades}</span>
              </div>

              <h3>{product.title}</h3>
              <p className="gift-product-finish">{product.finish}</p>

              <div className="gift-product-rating-row">
                <RatingStars rating={product.rating} />
                <span className="gift-product-rating-count">{product.ratingCount}</span>
              </div>

              <button type="button" className="gift-product-cart">
                {product.price}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function GiftPage({ onBack }) {
  const lipstickRef = useRef(null);
  const makeupRef = useRef(null);
  const perfumeRef = useRef(null);
  const jewelleryRef = useRef(null);
  const haircareRef = useRef(null);
  const skincareRef = useRef(null);
  const productScrollRef = useRef(null);
  const [activeSection, setActiveSection] = useState("lipstick");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const storeSections = [
    {
      key: "lipstick",
      label: "Lipstick",
      heading: "Lipstick Collection",
      products: lipstickProducts,
      ref: lipstickRef
    },
    {
      key: "makeup",
      label: "Makeup",
      heading: "Makeup Collection",
      products: makeupProducts,
      ref: makeupRef
    },
    {
      key: "perfume",
      label: "Perfume",
      heading: "Perfume Collection",
      products: perfumeProducts,
      ref: perfumeRef
    },
    {
      key: "jewellery",
      label: "Jewellery",
      heading: "Jewellery Collection",
      products: jewelleryProducts,
      ref: jewelleryRef
    },
    {
      key: "haircare",
      label: "Haircare",
      heading: "Haircare Collection",
      products: haircareProducts,
      ref: haircareRef
    },
    {
      key: "skincare",
      label: "Skincare",
      heading: "Skincare Collection",
      products: skincareProducts,
      ref: skincareRef
    }
  ];

  const scrollToSection = (sectionNode) => {
    if (!sectionNode || typeof window === "undefined") {
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobileViewport = window.innerWidth <= MOBILE_NAV_BREAKPOINT;

    if (!isMobileViewport && productScrollRef.current) {
      const containerNode = productScrollRef.current;
      const topOffset = 18;
      const targetTop =
        sectionNode.getBoundingClientRect().top -
        containerNode.getBoundingClientRect().top +
        containerNode.scrollTop -
        topOffset;

      containerNode.scrollTo({
        top: Math.max(targetTop, 0),
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });

      return;
    }

    const topOffset = 92;
    const targetTop = sectionNode.getBoundingClientRect().top + window.scrollY - topOffset;

    window.scrollTo({
      top: Math.max(targetTop, 0),
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  };

  const handleSectionOpen = (sectionKey) => {
    const selectedSection = storeSections.find((section) => section.key === sectionKey);
    setActiveSection(sectionKey);
    setIsMobileNavOpen(false);

    window.requestAnimationFrame(() => {
      scrollToSection(selectedSection?.ref.current);
    });
  };

  useEffect(() => {
    if (!selectedProduct && !isMobileNavOpen) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedProduct(null);
        setIsMobileNavOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isMobileNavOpen, selectedProduct]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > MOBILE_NAV_BREAKPOINT) {
        setIsMobileNavOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (!isMobileNavOpen || window.innerWidth > MOBILE_NAV_BREAKPOINT) {
      return undefined;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isMobileNavOpen]);

  const handleBackHome = () => {
    setIsMobileNavOpen(false);
    onBack?.();
  };

  return (
    <section className="gift-dashboard" aria-label="Gift store page">
      <div className="gift-mobile-toolbar">
        <div className="gift-mobile-toolbar-brand">
          <strong>HOT Talk</strong>
          <span>Store</span>
        </div>
        <button
          type="button"
          className="gift-mobile-menu-button"
          onClick={() => setIsMobileNavOpen((currentValue) => !currentValue)}
          aria-label={isMobileNavOpen ? "Close category menu" : "Open category menu"}
          aria-controls="gift-store-categories"
          aria-expanded={isMobileNavOpen}
        >
          <span className="gift-mobile-menu-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <button
        type="button"
        className={
          isMobileNavOpen
            ? "gift-mobile-nav-backdrop gift-mobile-nav-backdrop-visible"
            : "gift-mobile-nav-backdrop"
        }
        onClick={() => setIsMobileNavOpen(false)}
        aria-label="Close category menu"
      />

      <aside
        className={
          isMobileNavOpen
            ? "gift-dashboard-sidebar gift-dashboard-sidebar-open"
            : "gift-dashboard-sidebar"
        }
      >
        <div className="gift-dashboard-sidebar-top">
          <div className="gift-dashboard-brand">
            <img src="/logo.png" alt="HOT Talk logo" />
            <div>
              <strong>HOT Talk</strong>
              <span>Store</span>
            </div>
          </div>

          <button
            type="button"
            className="gift-dashboard-mobile-close"
            onClick={() => setIsMobileNavOpen(false)}
          >
            Close
          </button>
        </div>

        <nav
          id="gift-store-categories"
          className="gift-dashboard-nav"
          aria-label="Gift store categories"
        >
          {storeSections.map((section) => (
            <button
              key={section.key}
              type="button"
              className={
                activeSection === section.key
                  ? "gift-dashboard-link gift-dashboard-link-active"
                  : "gift-dashboard-link"
              }
              onClick={() => handleSectionOpen(section.key)}
              aria-current={activeSection === section.key ? "page" : undefined}
            >
              <span className="gift-dashboard-link-dot" aria-hidden="true" />
              {section.label}
            </button>
          ))}
        </nav>

        <button type="button" className="gift-dashboard-home-button" onClick={handleBackHome}>
          Back to Home
        </button>
      </aside>

      <div className="gift-dashboard-main">
        <section className="gift-store-panel">
          <div ref={productScrollRef} className="gift-product-scroll">
            <div className="gift-store-sections">
              {storeSections.map((section) => (
                <ProductSection
                  key={section.key}
                  section={section}
                  sectionRef={section.ref}
                  onPreview={setSelectedProduct}
                />
              ))}
            </div>
          </div>
        </section>
      </div>

      {selectedProduct && (
        <div
          className="gift-image-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProduct.title} full screen preview`}
          onClick={() => setSelectedProduct(null)}
        >
          <div className="gift-image-modal-content" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="gift-image-modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close full screen image"
            >
              Close
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.title}
              className="gift-image-modal-image"
            />

            <div className="gift-image-modal-caption">
              <strong>{selectedProduct.title}</strong>
              <span>{selectedProduct.price}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
