import { Injectable } from '@angular/core';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({ providedIn: 'root' })
export class DatabaseServicio {
  private sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite);
  private db!: SQLiteDBConnection;
  private isDBReady: boolean = false;
  private platform: string = Capacitor.getPlatform();

  private frasesDefault = [
    { id: 1, frase: 'Donde haya un árbol que plantar, plántalo tú', autor: 'Gabriela Mistral' },
    { id: 2, frase: 'Para que nada nos amarre, que no nos una nada', autor: 'Pablo Neruda' },
    { id: 3, frase: 'La muerte no existe, hija. La gente solo se muere cuando la olvidan', autor: 'Isabel Allende' }
  ];

  async iniciarDB() {
    if (this.isDBReady) return;
    if (this.platform === 'web') {
      this.isDBReady = true;
      return;
    }

    try {
      this.db = await this.sqlite.createConnection('citas_v5_db', false, 'no-encryption', 1, false);
      await this.db.open();
      await this.db.execute(`CREATE TABLE IF NOT EXISTS citas (id INTEGER PRIMARY KEY AUTOINCREMENT, frase TEXT, autor TEXT);`);
      
      const res = await this.db.query('SELECT COUNT(*) as count FROM citas');
      if (res.values?.[0].count === 0) {
        for (const cita of this.frasesDefault) {
          await this.db.run('INSERT INTO citas (frase, autor) VALUES (?, ?)', [cita.frase, cita.autor]);
        }
        await this.sqlite.saveToStore('citas_v5_db');
      }
      this.isDBReady = true;
    } catch (e) {
      console.error("Error SQLite:", e);
      this.isDBReady = true;
    }
  }

  async obtenerCitas() {
    await this.iniciarDB();
    if (this.platform === 'web' || !this.db) {
      return [...this.frasesDefault]; 
    }
    const res = await this.db.query('SELECT * FROM citas');
    return res.values || [];
  }

  async agregarCita(f: string, a: string) {
    if (this.platform === 'web' || !this.db) {
      this.frasesDefault.push({ id: Date.now(), frase: f, autor: a });
      return;
    }
    await this.db.run('INSERT INTO citas (frase, autor) VALUES (?,?)', [f, a]);
    await this.sqlite.saveToStore('citas_v5_db');
  }

  async eliminarCita(id: number) {
    if (this.platform === 'web' || !this.db) {
      this.frasesDefault = this.frasesDefault.filter(c => c.id !== id);
      return;
    }
    await this.db.run('DELETE FROM citas WHERE id = ?', [id]);
    await this.sqlite.saveToStore('citas_v5_db');
  }

  async setPermitirBorrar(valor: boolean) {
    await Preferences.set({
      key: 'permitirBorrar',
      value: valor.toString(),
    });
  }

  async getPermitirBorrar(): Promise<boolean> {
    const { value } = await Preferences.get({ key: 'permitirBorrar' });
    return value === 'false' ? false : true; 
  }
}