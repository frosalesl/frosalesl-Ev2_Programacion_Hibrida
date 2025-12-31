import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DatabaseServicio } from '../servicios/database.servicio'; 

@Component({
  selector: 'app-configuraciones',
  templateUrl: './configuraciones.page.html',
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class ConfiguracionesPage implements OnInit {
  permitirBorrar: boolean = true;

  
  constructor(private dbService: DatabaseServicio) {}

  async ngOnInit() {
    
    this.permitirBorrar = await this.dbService.getPermitirBorrar();
  }

  
  async guardarConfiguracion() {
    await this.dbService.setPermitirBorrar(this.permitirBorrar);
  }
}