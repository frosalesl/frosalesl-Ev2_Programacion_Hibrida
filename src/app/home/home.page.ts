import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

import { CitaServicio, Cita } from '../servicios/cita.servicio';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, RouterModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage implements OnInit {

  cita!: Cita;

  constructor(private citaServicio: CitaServicio) {}

  ngOnInit(): void {
    this.cita = this.citaServicio.obtenerCitaAleatoria();
  }
}