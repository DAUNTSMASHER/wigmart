import fs from 'fs';
import path from 'path';

const modelsDir = path.join(process.cwd(), 'public', 'models');
const folders = fs.readdirSync(modelsDir);

const products = folders.map((folder, index) => {
  const folderPath = path.join(modelsDir, folder);
  const stats = fs.statSync(folderPath);
  
  if (stats.isDirectory()) {
    const files = fs.readdirSync(folderPath).filter(f => f.match(/\.(jpg|jpeg|png|webp)$/i));
    const images = files.map(f => `/models/${folder}/${f}`);
    
    return {
      id: `p${index + 1}`,
      name: folder,
      sellerId: `s${(index % 3) + 1}`,
      category: folder.toLowerCase().includes('lace') ? 'Lace Front' : 'Skin Systems',
      description: `Premium ${folder} hair system with realistic appearance and high-quality construction.`,
      images: images,
      variants: [
        {
          id: `v${index + 1}_1`,
          sku: `${folder.slice(0,3).toUpperCase()}-${index}-NAT`,
          model: folder,
          baseType: folder,
          size: 'Standard',
          color: 'Natural Black',
          curl: 'Straight',
          density: '130%',
          length: '10"',
          hairType: 'Remy',
          hairOrigin: 'Indian',
          laceType: 'Swiss Lace',
          stock: 10 + (index % 5),
          price: 199 + (index * 10),
        }
      ]
    };
  }
  return null;
}).filter(Boolean);

const content = `export interface ProductVariant {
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
}

export const MOCK_PRODUCTS: Product[] = ${JSON.stringify(products, null, 2)};
`;

fs.writeFileSync(path.join(process.cwd(), 'src', 'data', 'mockData.ts'), content);
console.log('mockData.ts updated with real image paths!');
