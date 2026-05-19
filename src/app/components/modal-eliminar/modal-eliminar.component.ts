import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { Publicacion } from '../../models/publicacion.model';

@Component({
  selector: 'app-modal-eliminar',
  templateUrl: './modal-eliminar.component.html',
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class ModalEliminarComponent {

  @Input() publicacion!: Publicacion;

  constructor(private modalCtrl: ModalController) {}

  confirmar(): void {
    this.modalCtrl.dismiss({ confirmado: true });
  }

  cancelar(): void {
    this.modalCtrl.dismiss({ confirmado: false });
  }
}