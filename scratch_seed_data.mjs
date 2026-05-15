



const MOCK_PRODUCTS = [
  {
    "id": "p1",
    "name": "All skin",
    "sellerId": "s1",
    "category": "Skin Systems",
    "description": "Premium All skin hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/All skin/photo_1_2025-07-01_16-17-27.jpg",
      "/models/All skin/photo_2025-07-01_16-15-53.jpg",
      "/models/All skin/photo_2025-07-01_16-16-02.jpg",
      "/models/All skin/photo_2025-07-01_16-16-05.jpg",
      "/models/All skin/photo_2025-07-01_16-16-07.jpg",
      "/models/All skin/photo_2025-07-01_16-16-53.jpg",
      "/models/All skin/photo_2025-07-01_16-16-56.jpg",
      "/models/All skin/photo_2_2025-07-01_16-17-27.jpg",
      "/models/All skin/photo_3_2025-07-01_16-17-27.jpg",
      "/models/All skin/photo_4_2025-07-01_16-17-27.jpg",
      "/models/All skin/photo_5_2025-07-01_16-17-27.jpg",
      "/models/All skin/photo_6_2025-07-01_16-17-27.jpg",
      "/models/All skin/photo_7_2025-07-01_16-17-27.jpg",
      "/models/All skin/photo_8_2025-07-01_16-17-27.jpg"
    ],
    "variants": [
      {
        "id": "v1_1",
        "sku": "ALL-0-NAT",
        "model": "All skin",
        "baseType": "All skin",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 10,
        "price": 56
      }
    ],
    "agentMinPrice": 56
  },
  {
    "id": "p2",
    "name": "Aus mono",
    "sellerId": "s2",
    "category": "Skin Systems",
    "description": "Premium Aus mono hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/Aus mono/photo_1_2025-07-01_16-20-05.jpg",
      "/models/Aus mono/photo_2_2025-07-01_16-20-05.jpg",
      "/models/Aus mono/photo_3_2025-07-01_16-20-05.jpg",
      "/models/Aus mono/photo_4_2025-07-01_16-20-05.jpg",
      "/models/Aus mono/photo_5_2025-07-01_16-20-05.jpg"
    ],
    "variants": [
      {
        "id": "v2_1",
        "sku": "AUS-1-NAT",
        "model": "Aus mono",
        "baseType": "Aus mono",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 11,
        "price": 36
      }
    ],
    "agentMinPrice": 36
  },
  {
    "id": "p3",
    "name": "Austerlia",
    "sellerId": "s3",
    "category": "Skin Systems",
    "description": "Premium Austerlia hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/Austerlia/photo_1_2025-07-01_16-22-50.jpg",
      "/models/Austerlia/photo_2024-11-21_02-54-23 (2).jpg",
      "/models/Austerlia/photo_2024-11-21_02-54-23 (3).jpg",
      "/models/Austerlia/photo_2024-11-21_02-54-23 (4).jpg",
      "/models/Austerlia/photo_2024-11-21_02-54-23.jpg",
      "/models/Austerlia/photo_2_2025-07-01_16-22-50.jpg",
      "/models/Austerlia/photo_3_2025-07-01_16-22-50.jpg",
      "/models/Austerlia/photo_4_2025-07-01_16-22-50.jpg",
      "/models/Austerlia/photo_5_2025-07-01_16-22-50.jpg",
      "/models/Austerlia/photo_6_2025-07-01_16-22-50.jpg"
    ],
    "variants": [
      {
        "id": "v3_1",
        "sku": "AUS-2-NAT",
        "model": "Austerlia",
        "baseType": "Austerlia",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 12,
        "price": 38
      }
    ],
    "agentMinPrice": 38
  },
  {
    "id": "p4",
    "name": "Bio lace",
    "sellerId": "s1",
    "category": "Lace Front",
    "description": "Premium Bio lace hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/Bio lace/Bio Lace (1).png",
      "/models/Bio lace/Bio Lace (2).png",
      "/models/Bio lace/Bio Lace (3).png",
      "/models/Bio lace/Bio Lace (4).png",
      "/models/Bio lace/Bio Lace.png"
    ],
    "variants": [
      {
        "id": "v4_1",
        "sku": "BIO-3-NAT",
        "model": "Bio lace",
        "baseType": "Bio lace",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 13,
        "price": 52
      }
    ],
    "agentMinPrice": 52
  },
  {
    "id": "p5",
    "name": "BMW",
    "sellerId": "s2",
    "category": "Skin Systems",
    "description": "Premium BMW hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/BMW/photo_2024-05-04_18-41-42.jpg",
      "/models/BMW/photo_2024-05-04_18-41-43.jpg",
      "/models/BMW/photo_2024-05-04_18-41-44.jpg",
      "/models/BMW/photo_2024-11-05_13-02-43 (2).jpg",
      "/models/BMW/photo_2024-11-05_13-05-21.jpg",
      "/models/BMW/Untitled design (32).png",
      "/models/BMW/Untitled design (33).png",
      "/models/BMW/Untitled design (34).png",
      "/models/BMW/Untitled design (35).png",
      "/models/BMW/Untitled design (36).png"
    ],
    "variants": [
      {
        "id": "v5_1",
        "sku": "BMW-4-NAT",
        "model": "BMW",
        "baseType": "BMW",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 14,
        "price": 36
      }
    ],
    "agentMinPrice": 36
  },
  {
    "id": "p6",
    "name": "BMW FL",
    "sellerId": "s3",
    "category": "Skin Systems",
    "description": "Premium BMW FL hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/BMW FL/photo_10_2025-07-01_16-25-51.jpg",
      "/models/BMW FL/photo_11_2025-07-01_16-25-51.jpg",
      "/models/BMW FL/photo_12_2025-07-01_16-25-51.jpg",
      "/models/BMW FL/photo_1_2025-07-01_16-25-51.jpg",
      "/models/BMW FL/photo_2_2025-07-01_16-25-51.jpg",
      "/models/BMW FL/photo_3_2025-07-01_16-25-51.jpg",
      "/models/BMW FL/photo_4_2025-07-01_16-25-51.jpg",
      "/models/BMW FL/photo_5_2025-07-01_16-25-51.jpg",
      "/models/BMW FL/photo_6_2025-07-01_16-25-51.jpg",
      "/models/BMW FL/photo_7_2025-07-01_16-25-51.jpg",
      "/models/BMW FL/photo_8_2025-07-01_16-25-51.jpg",
      "/models/BMW FL/photo_9_2025-07-01_16-25-51.jpg"
    ],
    "variants": [
      {
        "id": "v6_1",
        "sku": "BMW-5-NAT",
        "model": "BMW FL",
        "baseType": "BMW FL",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 10,
        "price": 40
      }
    ],
    "agentMinPrice": 40
  },
  {
    "id": "p7",
    "name": "Fine mono",
    "sellerId": "s1",
    "category": "Skin Systems",
    "description": "Premium Fine mono hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/Fine mono/Fine Mono (1).png",
      "/models/Fine mono/Fine Mono (2).png",
      "/models/Fine mono/Fine Mono (3).png",
      "/models/Fine mono/Fine Mono.png",
      "/models/Fine mono/photo_2024-09-02_14-15-32.jpg",
      "/models/Fine mono/photo_2024-09-02_14-15-33 (2).jpg",
      "/models/Fine mono/photo_2024-09-02_14-15-33.jpg",
      "/models/Fine mono/photo_2024-11-21_02-54-24.jpg"
    ],
    "variants": [
      {
        "id": "v7_1",
        "sku": "FIN-6-NAT",
        "model": "Fine mono",
        "baseType": "Fine mono",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 11,
        "price": 259
      }
    ]
  },
  {
    "id": "p8",
    "name": "Full lace",
    "sellerId": "s2",
    "category": "Lace Front",
    "description": "Premium Full lace hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/Full lace/photo_10_2025-07-01_16-27-48.jpg",
      "/models/Full lace/photo_11_2025-07-01_16-27-48.jpg",
      "/models/Full lace/photo_12_2025-07-01_16-27-48.jpg",
      "/models/Full lace/photo_13_2025-07-01_16-27-48.jpg",
      "/models/Full lace/photo_1_2025-07-01_16-27-48.jpg",
      "/models/Full lace/photo_2_2025-07-01_16-27-48.jpg",
      "/models/Full lace/photo_3_2025-07-01_16-27-48.jpg",
      "/models/Full lace/photo_4_2025-07-01_16-27-48.jpg",
      "/models/Full lace/photo_5_2025-07-01_16-27-48.jpg",
      "/models/Full lace/photo_6_2025-07-01_16-27-48.jpg",
      "/models/Full lace/photo_7_2025-07-01_16-27-48.jpg",
      "/models/Full lace/photo_8_2025-07-01_16-27-48.jpg",
      "/models/Full lace/photo_9_2025-07-01_16-27-48.jpg"
    ],
    "variants": [
      {
        "id": "v8_1",
        "sku": "FUL-7-NAT",
        "model": "Full lace",
        "baseType": "Full lace",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 12,
        "price": 45
      }
    ],
    "agentMinPrice": 45
  },
  {
    "id": "p9",
    "name": "Hollywood",
    "sellerId": "s3",
    "category": "Skin Systems",
    "description": "Premium Hollywood hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/Hollywood/photo_10_2025-07-01_16-28-22.jpg",
      "/models/Hollywood/photo_11_2025-07-01_16-28-22.jpg",
      "/models/Hollywood/photo_12_2025-07-01_16-28-22.jpg",
      "/models/Hollywood/photo_13_2025-07-01_16-28-22.jpg",
      "/models/Hollywood/photo_14_2025-07-01_16-28-22.jpg",
      "/models/Hollywood/photo_1_2025-07-01_16-28-22.jpg",
      "/models/Hollywood/photo_2_2025-07-01_16-28-22.jpg",
      "/models/Hollywood/photo_3_2025-07-01_16-28-22.jpg",
      "/models/Hollywood/photo_4_2025-07-01_16-28-22.jpg",
      "/models/Hollywood/photo_5_2025-07-01_16-28-22.jpg",
      "/models/Hollywood/photo_6_2025-07-01_16-28-22.jpg",
      "/models/Hollywood/photo_7_2025-07-01_16-28-22.jpg",
      "/models/Hollywood/photo_8_2025-07-01_16-28-22.jpg",
      "/models/Hollywood/photo_9_2025-07-01_16-28-22.jpg"
    ],
    "variants": [
      {
        "id": "v9_1",
        "sku": "HOL-8-NAT",
        "model": "Hollywood",
        "baseType": "Hollywood",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 13,
        "price": 38
      }
    ],
    "agentMinPrice": 38
  },
  {
    "id": "p10",
    "name": "Los Angeles",
    "sellerId": "s1",
    "category": "Skin Systems",
    "description": "Premium Los Angeles hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/Los Angeles/photo_1_2025-07-01_16-28-59.jpg",
      "/models/Los Angeles/photo_2_2025-07-01_16-28-59.jpg",
      "/models/Los Angeles/photo_3_2025-07-01_16-28-59.jpg",
      "/models/Los Angeles/photo_4_2025-07-01_16-28-59.jpg",
      "/models/Los Angeles/photo_5_2025-07-01_16-28-59.jpg",
      "/models/Los Angeles/photo_6_2025-07-01_16-28-59.jpg",
      "/models/Los Angeles/photo_7_2025-07-01_16-28-59.jpg",
      "/models/Los Angeles/photo_8_2025-07-01_16-28-59.jpg"
    ],
    "variants": [
      {
        "id": "v10_1",
        "sku": "LOS-9-NAT",
        "model": "Los Angeles",
        "baseType": "Los Angeles",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 14,
        "price": 40
      }
    ],
    "agentMinPrice": 40
  },
  {
    "id": "p11",
    "name": "los angeles fl",
    "sellerId": "s2",
    "category": "Skin Systems",
    "description": "Premium los angeles fl hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/los angeles fl/photo_1_2025-07-01_16-32-50.jpg",
      "/models/los angeles fl/photo_2_2025-07-01_16-32-50.jpg",
      "/models/los angeles fl/photo_3_2025-07-01_16-32-50.jpg",
      "/models/los angeles fl/photo_4_2025-07-01_16-32-50.jpg",
      "/models/los angeles fl/photo_5_2025-07-01_16-32-50.jpg",
      "/models/los angeles fl/photo_6_2025-07-01_16-32-50.jpg"
    ],
    "variants": [
      {
        "id": "v11_1",
        "sku": "LOS-10-NAT",
        "model": "los angeles fl",
        "baseType": "los angeles fl",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 10,
        "price": 299
      }
    ]
  },
  {
    "id": "p12",
    "name": "MGM",
    "sellerId": "s3",
    "category": "Skin Systems",
    "description": "Premium MGM hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/MGM/IMG_0945.JPG",
      "/models/MGM/IMG_0946.JPG",
      "/models/MGM/IMG_0947.JPG",
      "/models/MGM/IMG_0948.JPG",
      "/models/MGM/IMG_0949.JPG",
      "/models/MGM/IMG_0950.JPG",
      "/models/MGM/IMG_0951.JPG",
      "/models/MGM/IMG_0952.JPG",
      "/models/MGM/IMG_0961.JPG",
      "/models/MGM/IMG_0962.JPG",
      "/models/MGM/IMG_0965.JPG",
      "/models/MGM/IMG_0966.JPG",
      "/models/MGM/IMG_0967.JPG",
      "/models/MGM/IMG_0968.JPG",
      "/models/MGM/IMG_0969.JPG",
      "/models/MGM/IMG_0971.JPG",
      "/models/MGM/IMG_0972.JPG",
      "/models/MGM/IMG_0973.JPG",
      "/models/MGM/IMG_0974.JPG",
      "/models/MGM/IMG_0979.JPG",
      "/models/MGM/photo_1_2025-07-01_16-33-18.jpg",
      "/models/MGM/photo_2_2025-07-01_16-33-18.jpg",
      "/models/MGM/photo_3_2025-07-01_16-33-18.jpg",
      "/models/MGM/photo_4_2025-07-01_16-33-18.jpg",
      "/models/MGM/photo_5_2025-07-01_16-33-18.jpg",
      "/models/MGM/photo_6_2025-07-01_16-33-18.jpg",
      "/models/MGM/photo_7_2025-07-01_16-33-18.jpg",
      "/models/MGM/photo_8_2025-07-01_16-33-18.jpg",
      "/models/MGM/photo_9_2025-07-01_16-33-18.jpg"
    ],
    "variants": [
      {
        "id": "v12_1",
        "sku": "MGM-11-NAT",
        "model": "MGM",
        "baseType": "MGM",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 11,
        "price": 46
      }
    ],
    "agentMinPrice": 46
  },
  {
    "id": "p13",
    "name": "miraz 2part",
    "sellerId": "s1",
    "category": "Skin Systems",
    "description": "Premium miraz 2part hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/miraz 2part/photo_10_2025-07-01_16-34-37.jpg",
      "/models/miraz 2part/photo_11_2025-07-01_16-34-37.jpg",
      "/models/miraz 2part/photo_12_2025-07-01_16-34-37.jpg",
      "/models/miraz 2part/photo_1_2025-07-01_16-34-37.jpg",
      "/models/miraz 2part/photo_4_2025-07-01_16-34-37.jpg",
      "/models/miraz 2part/photo_5_2025-07-01_16-34-37.jpg",
      "/models/miraz 2part/photo_6_2025-07-01_16-34-37.jpg",
      "/models/miraz 2part/photo_7_2025-07-01_16-34-37.jpg",
      "/models/miraz 2part/photo_8_2025-07-01_16-34-37.jpg",
      "/models/miraz 2part/photo_9_2025-07-01_16-34-37.jpg"
    ],
    "variants": [
      {
        "id": "v13_1",
        "sku": "MIR-12-NAT",
        "model": "miraz 2part",
        "baseType": "miraz 2part",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 12,
        "price": 55
      }
    ],
    "agentMinPrice": 55
  },
  {
    "id": "p14",
    "name": "miraz 3part",
    "sellerId": "s2",
    "category": "Skin Systems",
    "description": "Premium miraz 3part hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/miraz 3part/photo_1_2025-07-01_16-35-42.jpg",
      "/models/miraz 3part/photo_2_2025-07-01_16-34-37.jpg",
      "/models/miraz 3part/photo_2_2025-07-01_16-35-42.jpg",
      "/models/miraz 3part/photo_3_2025-07-01_16-34-37.jpg",
      "/models/miraz 3part/photo_3_2025-07-01_16-35-42.jpg",
      "/models/miraz 3part/photo_4_2025-07-01_16-35-42.jpg",
      "/models/miraz 3part/photo_5_2025-07-01_16-35-42.jpg",
      "/models/miraz 3part/photo_6_2025-07-01_16-35-42.jpg",
      "/models/miraz 3part/photo_7_2025-07-01_16-35-42.jpg",
      "/models/miraz 3part/photo_8_2025-07-01_16-35-42.jpg"
    ],
    "variants": [
      {
        "id": "v14_1",
        "sku": "MIR-13-NAT",
        "model": "miraz 3part",
        "baseType": "miraz 3part",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 13,
        "price": 60
      }
    ],
    "agentMinPrice": 60
  },
  {
    "id": "p15",
    "name": "Model",
    "sellerId": "s3",
    "category": "Skin Systems",
    "description": "Premium Model hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/Model/photo_2025-07-01_16-10-38.jpg",
      "/models/Model/photo_2025-07-01_16-10-45.jpg",
      "/models/Model/photo_2025-07-01_16-10-49.jpg",
      "/models/Model/photo_2025-07-01_16-10-52.jpg",
      "/models/Model/photo_2025-07-01_16-10-56.jpg",
      "/models/Model/photo_2025-07-01_16-11-00.jpg",
      "/models/Model/photo_2025-07-01_16-11-03.jpg",
      "/models/Model/photo_2025-07-01_16-11-07.jpg",
      "/models/Model/photo_2025-07-01_16-11-10.jpg",
      "/models/Model/photo_2025-07-01_16-11-14.jpg",
      "/models/Model/photo_2025-07-01_16-11-19.jpg",
      "/models/Model/photo_2025-07-01_16-11-22.jpg",
      "/models/Model/photo_2025-07-01_16-11-26.jpg",
      "/models/Model/photo_2025-07-01_16-11-30.jpg",
      "/models/Model/photo_2025-07-01_16-12-04.jpg",
      "/models/Model/photo_2025-07-01_16-12-08.jpg",
      "/models/Model/photo_2025-07-01_16-12-11.jpg",
      "/models/Model/photo_2025-07-01_16-12-15.jpg",
      "/models/Model/photo_2025-07-01_16-12-20.jpg"
    ],
    "variants": [
      {
        "id": "v15_1",
        "sku": "MOD-14-NAT",
        "model": "Model",
        "baseType": "Model",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 14,
        "price": 339
      }
    ]
  },
  {
    "id": "p16",
    "name": "New Q6",
    "sellerId": "s1",
    "category": "Skin Systems",
    "description": "Premium New Q6 hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/New Q6/IMG_0952.JPG",
      "/models/New Q6/IMG_0953.JPG",
      "/models/New Q6/IMG_0954.JPG",
      "/models/New Q6/IMG_0955.JPG",
      "/models/New Q6/IMG_0956.JPG",
      "/models/New Q6/IMG_0975.JPG",
      "/models/New Q6/IMG_0976.JPG",
      "/models/New Q6/IMG_0977.JPG",
      "/models/New Q6/IMG_0980.JPG",
      "/models/New Q6/IMG_0981.JPG",
      "/models/New Q6/IMG_0982.JPG",
      "/models/New Q6/photo_1_2025-07-01_16-38-00.jpg",
      "/models/New Q6/photo_2_2025-07-01_16-38-00.jpg",
      "/models/New Q6/photo_3_2025-07-01_16-38-00.jpg",
      "/models/New Q6/photo_4_2025-07-01_16-38-00.jpg",
      "/models/New Q6/photo_5_2025-07-01_16-38-00.jpg",
      "/models/New Q6/photo_6_2025-07-01_16-38-00.jpg",
      "/models/New Q6/photo_7_2025-07-01_16-38-00.jpg",
      "/models/New Q6/photo_8_2025-07-01_16-38-00.jpg"
    ],
    "variants": [
      {
        "id": "v16_1",
        "sku": "NEW-15-NAT",
        "model": "New Q6",
        "baseType": "New Q6",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 10,
        "price": 349
      }
    ]
  },
  {
    "id": "p17",
    "name": "Octagon",
    "sellerId": "s2",
    "category": "Skin Systems",
    "description": "Premium Octagon hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/Octagon/photo_10_2025-07-01_16-38-29.jpg",
      "/models/Octagon/photo_1_2025-07-01_16-38-29.jpg",
      "/models/Octagon/photo_2_2025-07-01_16-38-29.jpg",
      "/models/Octagon/photo_3_2025-07-01_16-38-29.jpg",
      "/models/Octagon/photo_4_2025-07-01_16-38-29.jpg",
      "/models/Octagon/photo_5_2025-07-01_16-38-29.jpg",
      "/models/Octagon/photo_6_2025-07-01_16-38-29.jpg",
      "/models/Octagon/photo_7_2025-07-01_16-38-29.jpg",
      "/models/Octagon/photo_8_2025-07-01_16-38-29.jpg",
      "/models/Octagon/photo_9_2025-07-01_16-38-29.jpg"
    ],
    "variants": [
      {
        "id": "v17_1",
        "sku": "OCT-16-NAT",
        "model": "Octagon",
        "baseType": "Octagon",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 11,
        "price": 36
      }
    ],
    "agentMinPrice": 36
  },
  {
    "id": "p18",
    "name": "Q6",
    "sellerId": "s3",
    "category": "Skin Systems",
    "description": "Premium Q6 hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/Q6/photo_1_2025-07-01_16-39-02.jpg",
      "/models/Q6/photo_2_2025-07-01_16-39-02.jpg",
      "/models/Q6/photo_3_2025-07-01_16-39-02.jpg",
      "/models/Q6/photo_4_2025-07-01_16-39-02.jpg",
      "/models/Q6/photo_5_2025-07-01_16-39-02.jpg"
    ],
    "variants": [
      {
        "id": "v18_1",
        "sku": "Q6-17-NAT",
        "model": "Q6",
        "baseType": "Q6",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 12,
        "price": 38
      }
    ],
    "agentMinPrice": 38
  },
  {
    "id": "p19",
    "name": "Silk Base",
    "sellerId": "s1",
    "category": "Skin Systems",
    "description": "Premium Silk Base hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/Silk Base/photo_1_2025-07-01_16-40-21.jpg",
      "/models/Silk Base/photo_2_2025-07-01_16-40-21.jpg",
      "/models/Silk Base/photo_3_2025-07-01_16-40-21.jpg",
      "/models/Silk Base/photo_4_2025-07-01_16-40-21.jpg",
      "/models/Silk Base/photo_5_2025-07-01_16-40-21.jpg",
      "/models/Silk Base/photo_6_2025-07-01_16-40-21.jpg",
      "/models/Silk Base/photo_8_2025-07-01_16-40-21.jpg",
      "/models/Silk Base/photo_9_2025-07-01_16-40-21.jpg"
    ],
    "variants": [
      {
        "id": "v19_1",
        "sku": "SIL-18-NAT",
        "model": "Silk Base",
        "baseType": "Silk Base",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 13,
        "price": 58
      }
    ],
    "agentMinPrice": 58
  },
  {
    "id": "p20",
    "name": "Sp",
    "sellerId": "s2",
    "category": "Skin Systems",
    "description": "Premium Sp hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/Sp/photo_1_2025-07-01_16-40-52.jpg",
      "/models/Sp/photo_2_2025-07-01_16-40-52.jpg",
      "/models/Sp/photo_3_2025-07-01_16-40-52.jpg",
      "/models/Sp/photo_4_2025-07-01_16-40-52.jpg",
      "/models/Sp/photo_5_2025-07-01_16-40-52.jpg",
      "/models/Sp/photo_6_2025-07-01_16-40-52.jpg",
      "/models/Sp/photo_7_2025-07-01_16-40-21.jpg"
    ],
    "variants": [
      {
        "id": "v20_1",
        "sku": "SP-19-NAT",
        "model": "Sp",
        "baseType": "Sp",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 14,
        "price": 42
      }
    ],
    "agentMinPrice": 42
  },
  {
    "id": "p21",
    "name": "Usa",
    "sellerId": "s3",
    "category": "Skin Systems",
    "description": "Premium Usa hair system with realistic appearance and high-quality construction.",
    "images": [
      "/models/Usa/photo_10_2025-07-01_16-41-38.jpg",
      "/models/Usa/photo_11_2025-07-01_16-41-38.jpg",
      "/models/Usa/photo_12_2025-07-01_16-41-38.jpg",
      "/models/Usa/photo_13_2025-07-01_16-41-38.jpg",
      "/models/Usa/photo_14_2025-07-01_16-41-38.jpg",
      "/models/Usa/photo_1_2025-07-01_16-41-38.jpg",
      "/models/Usa/photo_2_2025-07-01_16-41-38.jpg",
      "/models/Usa/photo_3_2025-07-01_16-41-38.jpg",
      "/models/Usa/photo_4_2025-07-01_16-41-38.jpg",
      "/models/Usa/photo_5_2025-07-01_16-41-38.jpg",
      "/models/Usa/photo_6_2025-07-01_16-41-38.jpg",
      "/models/Usa/photo_7_2025-07-01_16-41-38.jpg",
      "/models/Usa/photo_8_2025-07-01_16-41-38.jpg",
      "/models/Usa/photo_9_2025-07-01_16-41-38.jpg"
    ],
    "variants": [
      {
        "id": "v21_1",
        "sku": "USA-20-NAT",
        "model": "Usa",
        "baseType": "Usa",
        "size": "Standard",
        "color": "Natural Black",
        "curl": "Straight",
        "density": "130%",
        "length": "10\"",
        "hairType": "Remy",
        "hairOrigin": "Indian",
        "laceType": "Swiss Lace",
        "stock": 10,
        "price": 34
      }
    ],
    "agentMinPrice": 34
  }
];

export { MOCK_PRODUCTS };