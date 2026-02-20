import type { Product } from "../types/Product";

const STORAGE_KEY = "cosmetic_products";

export function getProducts(): Product[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveProducts(products: Product[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export function deleteProduct(productId: number): void {
  const products = getProducts();
  const updatedProducts = products.filter(product => product.id !== productId);
  saveProducts(updatedProducts);
}

export function initProducts(initialProducts: Product[]): void {
  if (!localStorage.getItem(STORAGE_KEY)) {
    saveProducts(initialProducts);
  }
}

export function addProduct(product: Omit<Product, 'id'>): void {
  const products = getProducts();
  const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
  const newProduct = { ...product, id: newId };
  saveProducts([...products, newProduct]);
}

export function updateProduct(id: number, updatedData: Omit<Product, 'id'>): void {
  const products = getProducts();
  const updatedProducts = products.map(product =>
    product.id === id ? { ...updatedData, id } : product
  );
  saveProducts(updatedProducts);
}

export function getProductById(id: number): Product | undefined {
  const products = getProducts();
  return products.find(p => p.id === id);
}