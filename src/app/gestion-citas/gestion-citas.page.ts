import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DatabaseServicio } from '../servicios/database.servicio';
import { addIcons } from 'ionicons';
import { add, trashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-gestion-citas',
  templateUrl: './gestion-citas.page.html',
  styleUrls: ['./gestion-citas.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class GestionCitasPage implements OnInit {

  nuevaFrase: string = '';
  nuevoAutor: string = '';
  citas: any[] = []; 
  permitirBorrar: boolean = true;

  constructor(private databaseServicio: DatabaseServicio) {
    addIcons({ 'add': add, 'trash-outline': trashOutline });
  }

  async ngOnInit() {
    await this.cargarCitas();
  }

  async ionViewWillEnter() {
    await this.cargarCitas();
  }

  async cargarCitas() {
    // 1. Obtenemos las citas de la DB (o el respaldo web)
    this.citas = await this.databaseServicio.obtenerCitas();
    
    // 2. ACTIVADO: Leemos la preferencia real desde el Storage
    this.permitirBorrar = await this.databaseServicio.getPermitirBorrar();
  }

  async agregarCita() {
    if (this.nuevaFrase.trim().length >= 5 && this.nuevoAutor.trim().length >= 2) {
      await this.databaseServicio.agregarCita(this.nuevaFrase, this.nuevoAutor);
      this.nuevaFrase = '';
      this.nuevoAutor = '';
      await this.cargarCitas();
    }
  }

  async eliminarCita(id: any) {
    
    if (this.permitirBorrar) {
      await this.databaseServicio.eliminarCita(id);
      await this.cargarCitas();
    }
  }
}