import { Component } from '@angular/core';
import { Cabecera } from './cabecera/cabecera';
import { Portada } from './portada/portada';

@Component({
  imports: [Cabecera, Portada],// Componentes que se importan en este componente
  selector: 'app-root', // Nombre de la etiqueta del componente que se usará en el HTML
  templateUrl: './app.html', // Ruta del archivo HTML que contiene la plantilla del componente
  styleUrl: './app.css',
})
export class App {
  protected readonly nombre = 'Emilio Lasaga';
}