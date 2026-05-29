import { Component } from '@angular/core';
import { ProductService } from '../../../../core/services/product.service';
import { Product } from '../../product.model';

@Component({
  selector: 'app-product-page',
  templateUrl: './product-page.component.html',
  styleUrls: ['./product-page.component.scss']
})
export class ProductPageComponent {
  productoEditar: Product | null = null;

  constructor(private productService: ProductService) {}

  get products(): Product[] {
    return this.productService.getProducts();
  }

  onCrear(datos: { nombre: string; precio: number }): void {
    this.productService.createProduct(datos.nombre, datos.precio);
  }

  onActualizar(datos: { id: number; nombre: string; precio: number }): void {
    this.productService.updateProduct(datos.id, datos.nombre, datos.precio);
    this.productoEditar = null;
  }

  onEliminar(id: number): void {
    this.productService.deleteProduct(id);
    if (this.productoEditar && this.productoEditar.id === id) {
      this.productoEditar = null;
    }
  }

  onSeleccionar(product: Product): void {
    this.productoEditar = { ...product };
  }
}
