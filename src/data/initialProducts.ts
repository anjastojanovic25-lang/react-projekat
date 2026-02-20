import type { Product } from "../types/Product";

export const initialProducts: Product[] = [
  {
    id: 1,
    name: "Hydrating Moisturizer",
    imageUrl: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd",
    description: "Hydrating daily face cream.",
    rating: 4
  },
  {
    id: 2,
    name: "Velvet Matte Lipstick",
    imageUrl: "https://images.unsplash.com/photo-1586495777744-4413f21062fa",
    description: "Long lasting matte lipstick.",
    rating: 5
  },
  {
    id: 3,
    name: "Signature Eau de Parfum",
    imageUrl: "https://images.unsplash.com/photo-1594035910387-fea47794261f",
    description: "Elegant perfume fragrance.",
    rating: 5
  },
  {
    id: 4,
    name: "Brightening Face Serum",
    imageUrl: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9",
    description: "Serum for brighter skin.",
    rating: 3
  }
];
