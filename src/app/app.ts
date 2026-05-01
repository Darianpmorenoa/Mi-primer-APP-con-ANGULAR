import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Para usar las fechas

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class AppComponent implements OnInit {
  titulo = '🍣 Sushi Tracker Pro';
  totalPiezas = 0; // Lo que llevas comido en el momento
  historial: any[] = [];

  ngOnInit() {
    this.cargarDatos();
  }

  sumarPieza() {
    this.totalPiezas++; // Asegúrate de usar 'this.'
    console.log('Piezas actuales:', this.totalPiezas); // Esto te ayudará a ver el error en la consola (F12)
    this.guardarDatos(); // ¡Es vital que esta línea esté aquí!
  }

  // NUEVA FUNCIÓN: Al presionar "Terminado"
  finalizarComida() {
    if (this.totalPiezas === 0) return; // No guardar si no ha comido nada

    const registroFinal = {
      id: Date.now(),
      fecha: new Date().toLocaleString(), // Fecha exacta del fin de la comida
      total: this.totalPiezas
    };

    this.historial.unshift(registroFinal); // Se va a la lista de "API"
    this.totalPiezas = 0; // Limpiamos el plato para la próxima vez

    this.guardarDatos();
  }

  reiniciarTodo() {
    if (confirm('¿Borrar todo el historial de banquetes?')) {
      this.totalPiezas = 0;
      this.historial = [];
      this.guardarDatos();
    }
  }

  guardarDatos() {
    localStorage.setItem('sushi_total', this.totalPiezas.toString());
    localStorage.setItem('sushi_api', JSON.stringify(this.historial));
  }

  cargarDatos() {
    const total = localStorage.getItem('sushi_total');
    const api = localStorage.getItem('sushi_api');

    // Usamos Number() para estar 100% seguros de que es un número
    if (total) {
      this.totalPiezas = Number(total);
    } else {
      this.totalPiezas = 0;
    }

    if (api) {
      this.historial = JSON.parse(api);
    }
  }
}
