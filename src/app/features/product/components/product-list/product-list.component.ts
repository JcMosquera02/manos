import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../product.model';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent {
  @Input() products: Product[] = [];
  @Output() eliminar = new EventEmitter<number>();
  @Output() seleccionar = new EventEmitter<Product>();

  onEliminar(id: number): void {
    this.eliminar.emit(id);
  }

  onSeleccionar(product: Product): void {
    this.seleccionar.emit(product);
  }
}
