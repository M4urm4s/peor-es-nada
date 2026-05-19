import { Injectable } from '@angular/core';
import { Publicacion } from '../models/publicacion.model';

@Injectable({ providedIn: 'root' })
export class PublicacionService {

  private listaPublicaciones: Publicacion[] = [];
  private nextId: number = 1;

  constructor() {
    this.cargarDesdeStorage();
  }

  private cargarDesdeStorage(): void {
    const datos = localStorage.getItem('publicaciones');
    if (datos) {
      this.listaPublicaciones = JSON.parse(datos);
      const maxId = this.listaPublicaciones.reduce(
        (max, p) => p.id > max ? p.id : max, 0
      );
      this.nextId = maxId + 1;
    }
  }

  private guardarEnStorage(): void {
    localStorage.setItem(
      'publicaciones',
      JSON.stringify(this.listaPublicaciones)
    );
  }

  agregar(pub: Publicacion): void {
    pub.id = this.nextId++;
    this.listaPublicaciones.unshift(pub);
    this.guardarEnStorage();
  }

  obtenerTodas(): Publicacion[] {
    return this.listaPublicaciones;
  }

  eliminar(id: number): void {
    this.listaPublicaciones = this.listaPublicaciones.filter(
      p => p.id !== id
    );
    this.guardarEnStorage();}
    }