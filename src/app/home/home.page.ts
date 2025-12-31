import { Component, OnInit, OnDestroy } from '@angular/core'; 
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { addIcons } from 'ionicons'; 
import { settingsOutline, add } from 'ionicons/icons'; 
import { DatabaseServicio } from '../servicios/database.servicio';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule]
})
export class HomePage implements OnInit, OnDestroy {
  
  cita: any = null;
  intervalo: any; 

  constructor(private databaseServicio: DatabaseServicio) {
    addIcons({ 'settings-outline': settingsOutline, 'add': add });
  }

  async ngOnInit() {
    await this.databaseServicio.iniciarDB();
    await this.cargarNuevaCita();
  }


  async ionViewWillEnter() {
    await this.cargarNuevaCita();
    this.iniciarReloj();
  }


  ionViewWillLeave() {
    this.detenerReloj(); 
  }


  ngOnDestroy() {
    this.detenerReloj();
  }

  iniciarReloj() {
    this.detenerReloj();
    
    this.intervalo = setInterval(() => {
      this.cargarNuevaCita();
    }, 5000);
  }

  detenerReloj() {
    if (this.intervalo) {
      clearInterval(this.intervalo);
    }
  }

  async cargarNuevaCita() {
    try {
      const citas = await this.databaseServicio.obtenerCitas();
      
      if (citas && citas.length > 0) {
        const indice = Math.floor(Math.random() * citas.length);
        this.cita = citas[indice];
      } else {
        this.cita = null; 
      }
    } catch (error) {
      console.error("Error cargando cita en Home:", error);
    }
  }
}