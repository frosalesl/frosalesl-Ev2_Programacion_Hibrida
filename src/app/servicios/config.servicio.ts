import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

const KEY = 'config';

@Injectable({
  providedIn: 'root'
})
export class ConfigServicio {
  permitirEliminarInicio = false;

  async cargar() {
    const { value } = await Preferences.get({ key: KEY });
    if (value) {
      const data = JSON.parse(value);
      this.permitirEliminarInicio = data.permitirEliminarInicio;
    }
  }

  async guardarConfiguracion() {
    await Preferences.set({
      key: KEY,
      value: JSON.stringify({
        permitirEliminarInicio: this.permitirEliminarInicio
      })
    });
  }
}