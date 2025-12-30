import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { CitaServicio, Cita } from '../servicios/cita.servicio';
import { CitaItemComponent } from '../componentes/cita-item/cita-item.component';

@Component({
  selector: 'app-gestion-citas',
  standalone: true,
  imports: [
    IonicModule,
    FormsModule,
    CommonModule,
    CitaItemComponent
  ],
  templateUrl: './gestion-citas.page.html',
  styleUrls: ['./gestion-citas.page.scss']
})
export class GestionCitasPage implements OnInit {

  nuevaFrase: string = '';
  nuevoAutor: string = '';
  citas: Cita[] = [];

  constructor(private citaServicio: CitaServicio) {}

  ngOnInit(): void {
    this.citas = this.citaServicio.obtenerCitas();
  }

  agregarCita(): void {
    if (
      this.nuevaFrase.trim().length >= 5 &&
      this.nuevoAutor.trim().length >= 2
    ) {
      this.citaServicio.agregarCita({
        frase: this.nuevaFrase,
        autor: this.nuevoAutor
      });

      this.nuevaFrase = '';
      this.nuevoAutor = '';
    }
  }

  eliminarCita(index: number): void {
    this.citaServicio.eliminarCita(index);
  }
}