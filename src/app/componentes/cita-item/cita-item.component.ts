import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { Cita } from '../../servicios/cita.servicio';

@Component({
  selector: 'app-cita-item',
  standalone: true,
  imports: [IonicModule],
  template: `./cita-item.component.html`,
})
export class CitaItemComponent {

  @Input() cita!: Cita;
  @Output() eliminar = new EventEmitter<void>();
}