import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { ConfigServicio } from './servicios/config.servicio';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonicModule],
  templateUrl: 'app.component.html'
})
export class AppComponent implements OnInit {

  constructor(private config: ConfigServicio) {}

  async ngOnInit() {
    await this.config.cargar();
  }
}