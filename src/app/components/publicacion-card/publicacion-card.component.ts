import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Publicacion } from '../../models/publicacion.model';
import { FechaFormatoPipe } from '../../pipes/fecha-formato.pipe';

@Component({
  selector: 'app-publicacion-card',
  templateUrl: './publicacion-card.component.html',
  standalone: true,
  imports: [CommonModule, IonicModule, FechaFormatoPipe]
})
export class PublicacionCardComponent {

  @Input() publicacion!: Publicacion;
  @Output() eliminar = new EventEmitter<Publicacion>();

  onEliminar(): void {
    this.eliminar.emit(this.publicacion);
  }
}