import { Component } from '@angular/core';
/**
 * Componente que representa la cabecera de la página web.
 */
interface Enlace {
  texto: string;
  destino: string;
}
/**
 * Clase que representa la cabecera de la página web.
 */
@Component({
  imports: [],// Componentes que se importan en este componente
  selector: 'app-cabecera', // Nombre del componente que se usará en el HTML
  styleUrl: './cabecera.css', // Ruta del archivo CSS que contiene los estilos del componente
  templateUrl: './cabecera.html', // Ruta del archivo HTML que contiene la plantilla del componente
})
/**
 * Clase que representa la cabecera de la página web.
 */
export class Cabecera {
  protected readonly logo = 'elasaga'; // Nombre del logo que se mostrará en la cabecera

  protected readonly enlaces: Enlace[] = [
    // Array de enlaces que se mostrarán en la cabecera
    { texto: 'Sobre mí', destino: '#sobre-mi' },
    { texto: 'Proyectos', destino: '#proyectos' },
    { texto: 'Experiencia', destino: '#experiencia' },
    { texto: 'Tecnologías', destino: '#tecnologias' },
    { texto: 'Formación', destino: '#formacion' },
    { texto: 'Contacto', destino: '#contacto' },
  ];
}
