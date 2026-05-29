import { Injectable } from '@angular/core';
import { Product } from '../../features/product/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [];
  private nextId: number = 1;

  getProducts(): Product[] {
    return this.products;
  }

  createProduct(nombre: string, precio: number): void {
    const newProduct: Product = {
      id: this.nextId++,
      nombre,
      precio
    };
    this.products.push(newProduct);
  }

  deleteProduct(id: number): void {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products.splice(index, 1);
    }
  }

  updateProduct(id: number, nombre: string, precio: number): void {
    const product = this.products.find(p => p.id === id);
    if (product) {
      product.nombre = nombre;
      product.precio = precio;
    }
  }
}
