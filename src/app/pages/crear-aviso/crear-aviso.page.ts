import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { PublicacionService } from '../../services/publicacion.service';
import { Publicacion } from '../../models/publicacion.model';

@Component({
  selector: 'app-crear-aviso',
  templateUrl: './crear-aviso.page.html',
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule]
})
export class CrearAvisoPage {

  fotoCapturada: string = '';

  formulario = new FormGroup({
    titulo: new FormControl('', [
      Validators.required,
      Validators.minLength(5)
    ]),
    descripcion: new FormControl('', [
      Validators.required,
      Validators.minLength(20)
    ])
  });

  constructor(
    private pubService: PublicacionService,
    private router: Router
  ) {}

  async capturarFoto(): Promise<void> {
    try {
      const imagen = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera
      });
      this.fotoCapturada = 'data:image/jpeg;base64,' + imagen.base64String;
    } catch (error) {
      console.log('Captura cancelada o error:', error);
    }
  }

  async onGuardar(): Promise<void> {
    if (this.formulario.invalid) return;

    const nuevaPub: Publicacion = {
      id: 0,
      titulo: this.formulario.value.titulo!,
      descripcion: this.formulario.value.descripcion!,
      fecha: new Date().toISOString(),
      foto: this.fotoCapturada
    };

    this.pubService.agregar(nuevaPub);
    this.router.navigate(['/home']);
  }
}