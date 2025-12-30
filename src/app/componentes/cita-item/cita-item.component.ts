import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { Cita } from '../../servicios/cita.servicio';

@Component({
  selector: 'app-cita-item',
  standalone: true,
  imports: [IonicModule],
  template: `
    <ion-card class="cita-card">
      <ion-card-content>

        <div class="fila-cita">
          <div class="texto-cita">
            <p class="frase">{{ cita.frase }}</p>
            <p class="autor">{{ cita.autor }}</p>
          </div>

          <ion-button fill="clear" (click)="eliminar.emit()">
            <ion-icon name="trash-outline"></ion-icon>
          </ion-button>
        </div>

      </ion-card-content>
    </ion-card>
  `
})
export class CitaItemComponent {

  @Input() cita!: Cita;
  @Output() eliminar = new EventEmitter<void>();
}