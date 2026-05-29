import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { Product } from '../../product.model';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnChanges {
  @Input() productoEditar: Product | null = null;
  @Output() crear = new EventEmitter<{ nombre: string; precio: number }>();
  @Output() actualizar = new EventEmitter<{ id: number; nombre: string; precio: number }>();

  nombre: string = '';
  precio: number | null = null;
  modoEdicion: boolean = false;
  idEdicion: number | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['productoEditar'] && this.productoEditar) {
      this.nombre = this.productoEditar.nombre;
      this.precio = this.productoEditar.precio;
      this.modoEdicion = true;
      this.idEdicion = this.productoEditar.id;
    }
  }

  get formularioValido(): boolean {
    return (
      this.nombre.trim().length > 0 &&
      this.precio !== null &&
      this.precio > 0
    );
  }

  onSubmit(): void {
    if (!this.formularioValido) return;

    if (this.modoEdicion && this.idEdicion !== null) {
      this.actualizar.emit({
        id: this.idEdicion,
        nombre: this.nombre.trim(),
        precio: this.precio as number
      });
    } else {
      this.crear.emit({
        nombre: this.nombre.trim(),
        precio: this.precio as number
      });
    }

    this.limpiar();
  }

  limpiar(): void {
    this.nombre = '';
    this.precio = null;
    this.modoEdicion = false;
    this.idEdicion = null;
  }
}
