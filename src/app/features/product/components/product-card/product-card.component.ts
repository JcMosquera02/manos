import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../product.model';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() eliminar = new EventEmitter<number>();
  @Output() seleccionar = new EventEmitter<Product>();

  onEliminar(event: Event): void {
    event.stopPropagation();
    this.eliminar.emit(this.product.id);
  }

  onSeleccionar(): void {
    this.seleccionar.emit(this.product);
  }
}
