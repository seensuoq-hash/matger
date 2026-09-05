import { Product } from "@/data/products";

export interface ProductForm {
  name: string;
  sku: string;
  price: string;
  oldPrice: string;
  category: string;
  brand: string;
  oem: string;
  compat: string;
  inStock: boolean;
  image: string;
  imageFile?: File | null;
}

export const emptyProductForm: ProductForm = {
  name: "", sku: "", price: "", oldPrice: "", category: "", brand: "", oem: "", compat: "", inStock: true, image: "", imageFile: null,
};

export const categoryOptions = ["الكل", "فرامل", "فلاتر", "إنارة", "محرك", "تعليق", "فحمات فرامل", "فلتر هواء", "فلتر زيت", "شمعات إشعال", "إضاءة", "ذراع تحكم", "قاعدة محرك", "ممتصات صدمات"];
