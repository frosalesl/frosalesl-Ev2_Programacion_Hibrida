import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ConfigServicio } from '../servicios/config.servicio';

@Component({
  selector: 'app-configuraciones',
  standalone: true,
  imports: [IonicModule, FormsModule],
  templateUrl: './configuraciones.page.html'
})
export class ConfiguracionesPage {
  constructor(public config: ConfigServicio) {}
}