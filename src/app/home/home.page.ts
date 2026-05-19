import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { PublicacionService } from '../services/publicacion.service';
import { PublicacionCardComponent } from '../components/publicacion-card/publicacion-card.component';
import { ModalEliminarComponent } from '../components/modal-eliminar/modal-eliminar.component';
import { Publicacion } from '../models/publicacion.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  standalone: true,
  imports: [
    CommonModule, IonicModule, RouterModule,
    PublicacionCardComponent
  ]
})
export class HomePage implements OnInit {

  publicaciones: Publicacion[] = [];

  constructor(
    private pubService: PublicacionService,
    private modalCtrl: ModalController
  ) {}

  ngOnInit(): void {
    this.publicaciones = this.pubService.obtenerTodas();
  }

  ionViewWillEnter(): void {
    this.publicaciones = this.pubService.obtenerTodas();
  }

  async onSolicitarEliminar(pub: Publicacion): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: ModalEliminarComponent,
      componentProps: { publicacion: pub }
    });
    await modal.present();

    const { data } = await modal.onDidDismiss();
    if (data?.confirmado) {
      this.pubService.eliminar(pub.id);
      this.publicaciones = this.pubService.obtenerTodas();
    }
  }
}