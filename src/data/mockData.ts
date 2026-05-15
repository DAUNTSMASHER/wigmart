export interface ProductVariant {
  id: string;
  sku: string;
  model: string;
  baseType: string;
  size: string;
  color: string;
  curl: string;
  density: string;
  length: string;
  hairType: string;
  hairOrigin: string;
  laceType: string;
  stock: number;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  sellerId: string;
  category: string;
  description: string;
  images: string[];
  variants: ProductVariant[];
  agentMinPrice?: number;
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Mono Front lace",
    sellerId: "s1",
    category: "Lace Front",
    description: "Premium Mono Front lace hair system. Breathable and realistic.",
    images: ["/models/Lace Front/photo_1.jpg"],
    variants: [{ id: "v1_1", sku: "MONO-FL-36", model: "Mono Front lace", baseType: "Mono", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "Swiss", stock: 15, price: 36 }],
    agentMinPrice: 36
  },
  {
    id: "p2",
    name: "Side Skin Mono FL",
    sellerId: "s1",
    category: "Skin Systems",
    description: "Side Skin Mono FL for a secure and natural feel.",
    images: ["/models/Skin Systems/photo_2.jpg"],
    variants: [{ id: "v2_1", sku: "SIDE-SKIN-38", model: "Side Skin Mono FL", baseType: "Skin/Mono", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 12, price: 38 }],
    agentMinPrice: 38
  },
  {
    id: "p3",
    name: "All Skin",
    sellerId: "s1",
    category: "Skin Systems",
    description: "Ultra-thin all skin system for maximum realism.",
    images: ["/models/All skin/photo_1_2025-07-01_16-17-27.jpg"],
    variants: [{ id: "v3_1", sku: "ALL-SKIN-56", model: "All Skin", baseType: "Thin Skin", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 20, price: 56 }],
    agentMinPrice: 56
  },
  {
    id: "p4",
    name: "Full Cap",
    sellerId: "s2",
    category: "Full Cap",
    description: "Full coverage system for complete hair replacement.",
    images: ["/models/Full Cap/photo_4.jpg"],
    variants: [{ id: "v4_1", sku: "FULL-CAP-78", model: "Full Cap", baseType: "Full", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 8, price: 78 }],
    agentMinPrice: 78
  },
  {
    id: "p5",
    name: "Australia",
    sellerId: "s2",
    category: "Skin Systems",
    description: "Classic Australian model with mono top and poly perimeter.",
    images: ["/models/Austerlia/photo_1_2025-07-01_16-22-50.jpg"],
    variants: [{ id: "v5_1", sku: "AUS-38", model: "Australia", baseType: "Mono/Poly", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 25, price: 38 }],
    agentMinPrice: 38
  },
  {
    id: "p6",
    name: "BMW",
    sellerId: "s2",
    category: "Skin Systems",
    description: "High-performance BMW model for active lifestyles.",
    images: ["/models/BMW/photo_2024-05-04_18-41-42.jpg"],
    variants: [{ id: "v6_1", sku: "BMW-36", model: "BMW", baseType: "Thin Skin", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 18, price: 36 }],
    agentMinPrice: 36
  },
  {
    id: "p7",
    name: "Full Lace",
    sellerId: "s1",
    category: "Lace Systems",
    description: "Entirely hand-tied full lace for ultimate breathability.",
    images: ["/models/Full lace/photo_1_2025-07-01_16-27-48.jpg"],
    variants: [{ id: "v7_1", sku: "FULL-LACE-45", model: "Full Lace", baseType: "Full Lace", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "Swiss", stock: 14, price: 45 }],
    agentMinPrice: 45
  },
  {
    id: "p8",
    name: "Los Angels",
    sellerId: "s3",
    category: "Skin Systems",
    description: "Trendy Los Angels style with natural hairline.",
    images: ["/models/Los Angeles/photo_1_2025-07-01_16-28-59.jpg"],
    variants: [{ id: "v8_1", sku: "LA-40", model: "Los Angels", baseType: "Skin", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 30, price: 40 }],
    agentMinPrice: 40
  },
  {
    id: "p9",
    name: "MGM",
    sellerId: "s3",
    category: "Skin Systems",
    description: "Classic MGM model known for durability.",
    images: ["/models/MGM/photo_1_2025-07-01_16-33-18.jpg"],
    variants: [{ id: "v9_1", sku: "MGM-46", model: "MGM", baseType: "Poly/Mono", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 22, price: 46 }],
    agentMinPrice: 46
  },
  {
    id: "p10",
    name: "Hollywood",
    sellerId: "s3",
    category: "Skin Systems",
    description: "Hollywood style lace front with skin back.",
    images: ["/models/Hollywood/photo_1_2025-07-01_16-28-22.jpg"],
    variants: [{ id: "v10_1", sku: "HOLLY-38", model: "Hollywood", baseType: "Lace/Skin", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "French", stock: 16, price: 38 }],
    agentMinPrice: 38
  },
  {
    id: "p11",
    name: "Aus Mono",
    sellerId: "s2",
    category: "Skin Systems",
    description: "Australian Mono for professional hair replacement.",
    images: ["/models/Aus mono/photo_1_2025-07-01_16-20-05.jpg"],
    variants: [{ id: "v11_1", sku: "AUS-MONO-36", model: "Aus Mono", baseType: "Mono", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 28, price: 36 }],
    agentMinPrice: 36
  },
  {
    id: "p12",
    name: "BMW FL",
    sellerId: "s2",
    category: "Lace Front",
    description: "BMW Lace Front for a natural, ventilated hairline.",
    images: ["/models/BMW FL/photo_1_2025-07-01_16-25-51.jpg"],
    variants: [{ id: "v12_1", sku: "BMW-FL-40", model: "BMW FL", baseType: "Lace Front", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "Swiss", stock: 10, price: 40 }],
    agentMinPrice: 40
  },
  {
    id: "p13",
    name: "Miraz",
    sellerId: "s1",
    category: "Skin Systems",
    description: "Miraz model featuring high-density construction.",
    images: ["/models/miraz 2part/photo_1_2025-07-01_16-34-37.jpg"],
    variants: [{ id: "v13_1", sku: "MIRAZ-55", model: "Miraz", baseType: "Skin", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 15, price: 55 }],
    agentMinPrice: 55
  },
  {
    id: "p14",
    name: "Miraz FL",
    sellerId: "s1",
    category: "Lace Front",
    description: "Miraz Lace Front for superior realism.",
    images: ["/models/miraz 3part/photo_1_2025-07-01_16-35-42.jpg"],
    variants: [{ id: "v14_1", sku: "MIRAZ-FL-60", model: "Miraz FL", baseType: "Lace Front", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "French", stock: 12, price: 60 }],
    agentMinPrice: 60
  },
  {
    id: "p15",
    name: "Bio lace",
    sellerId: "s1",
    category: "Lace Front",
    description: "Bio-compatible lace system for sensitive skin.",
    images: ["/models/Bio lace/Bio Lace.png"],
    variants: [{ id: "v15_1", sku: "BIO-LACE-52", model: "Bio lace", baseType: "Bio Lace", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "Bio Swiss", stock: 14, price: 52 }],
    agentMinPrice: 52
  },
  {
    id: "p16",
    name: "Mono Regular",
    sellerId: "s2",
    category: "Skin Systems",
    description: "Standard Mono Regular system for everyday use.",
    images: ["/models/Fine mono/Fine Mono.png"],
    variants: [{ id: "v16_1", sku: "MONO-REG-21", model: "Mono Regular", baseType: "Mono", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 50, price: 21 }],
    agentMinPrice: 21
  },
  {
    id: "p17",
    name: "Q6",
    sellerId: "s3",
    category: "Lace Systems",
    description: "French lace top with poly back and sides.",
    images: ["/models/Q6/photo_1_2025-07-01_16-39-02.jpg"],
    variants: [{ id: "v17_1", sku: "Q6-38", model: "Q6", baseType: "Lace/Poly", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "French", stock: 40, price: 38 }],
    agentMinPrice: 38
  },
  {
    id: "p18",
    name: "Silk base",
    sellerId: "s1",
    category: "Silk Systems",
    description: "Hidden knots silk base for the most natural scalp look.",
    images: ["/models/Silk Base/photo_1_2025-07-01_16-40-21.jpg"],
    variants: [{ id: "v18_1", sku: "SILK-58", model: "Silk base", baseType: "Silk Base", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "Silk", stock: 10, price: 58 }],
    agentMinPrice: 58
  },
  {
    id: "p19",
    name: "SP",
    sellerId: "s2",
    category: "Skin Systems",
    description: "Super thin skin SP model.",
    images: ["/models/Sp/photo_1_2025-07-01_16-40-52.jpg"],
    variants: [{ id: "v19_1", sku: "SP-42", model: "SP", baseType: "Thin Skin", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 35, price: 42 }],
    agentMinPrice: 42
  },
  {
    id: "p20",
    name: "Q10",
    sellerId: "s3",
    category: "Lace Systems",
    description: "Upgraded Q10 model with reinforced perimeter.",
    images: ["/models/Lace Systems/photo_20.jpg"],
    variants: [{ id: "v20_1", sku: "Q10-43", model: "Q10", baseType: "Lace/Skin", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "French", stock: 18, price: 43 }],
    agentMinPrice: 43
  },
  {
    id: "p21",
    name: "Zik Zak",
    sellerId: "s1",
    category: "Custom Systems",
    description: "Unique Zik Zak hairline for natural blending.",
    images: ["/models/Custom/photo_21.jpg"],
    variants: [{ id: "v21_1", sku: "ZIKZAK-45", model: "Zik Zak", baseType: "Lace", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "Swiss", stock: 12, price: 45 }],
    agentMinPrice: 45
  },
  {
    id: "p22",
    name: "Zara",
    sellerId: "s1",
    category: "Skin Systems",
    description: "Zara model featuring a breathable skin base.",
    images: ["/models/Skin Systems/photo_22.jpg"],
    variants: [{ id: "v22_1", sku: "ZARA-46", model: "Zara", baseType: "Skin", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 20, price: 46 }],
    agentMinPrice: 46
  },
  {
    id: "p23",
    name: "USA",
    sellerId: "s3",
    category: "Skin Systems",
    description: "Standard USA model for high durability.",
    images: ["/models/Usa/photo_10_2025-07-01_16-41-38.jpg"],
    variants: [{ id: "v23_1", sku: "USA-34", model: "USA", baseType: "Skin/Poly", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 45, price: 34 }],
    agentMinPrice: 34
  },
  {
    id: "p24",
    name: "Nano All Skin",
    sellerId: "s2",
    category: "Skin Systems",
    description: "Nano-thin skin for zero-detection.",
    images: ["/models/Skin Systems/photo_24.jpg"],
    variants: [{ id: "v24_1", sku: "NANO-ALL-48", model: "Nano All Skin", baseType: "Nano Skin", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 15, price: 48 }],
    agentMinPrice: 48
  },
  {
    id: "p25",
    name: "Nano Australia",
    sellerId: "s2",
    category: "Skin Systems",
    description: "Lightweight Nano Australia model.",
    images: ["/models/Skin Systems/photo_25.jpg"],
    variants: [{ id: "v25_1", sku: "NANO-AUS-40", model: "Nano Australia", baseType: "Nano Poly/Mono", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 18, price: 40 }],
    agentMinPrice: 40
  },
  {
    id: "p26",
    name: "Octagon",
    sellerId: "s2",
    category: "Skin Systems",
    description: "Octagon model with reinforced crown area.",
    images: ["/models/Octagon/photo_1_2025-07-01_16-38-29.jpg"],
    variants: [{ id: "v26_1", sku: "OCT-36", model: "Octagon", baseType: "Mono/Skin", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "N/A", stock: 22, price: 36 }],
    agentMinPrice: 36
  },
  {
    id: "p27",
    name: "X-top",
    sellerId: "s1",
    category: "Custom Systems",
    description: "Versatile X-top for custom fitting.",
    images: ["/models/Custom/photo_27.jpg"],
    variants: [{ id: "v27_1", sku: "XTOP-45", model: "X-top", baseType: "Lace/Poly", size: "Standard", color: "Natural Black", curl: "Straight", density: "130%", length: "10\"", hairType: "Remy", hairOrigin: "Indian", laceType: "Swiss", stock: 12, price: 45 }],
    agentMinPrice: 45
  }
];
