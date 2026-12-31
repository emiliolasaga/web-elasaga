import { Component, computed, signal } from '@angular/core';

type Lenguaje = 'cobol' | 'java';

const EJEMPLOS: Record<Lenguaje, string> = {
  cobol: `IDENTIFICATION DIVISION.
PROGRAM-ID. EMILIO.

PROCEDURE DIVISION.
    DISPLAY "Mantengo lo que ya"
    DISPLAY "funciona y construyo"
    DISPLAY "lo que viene."
    STOP RUN.`,

  java: `public class Emilio {
  public static void main(String[] a) {
    System.out.println("""
        Mantengo lo que ya
        funciona y construyo
        lo que viene.""");
  }
}`,
};

@Component({
  selector: 'app-ejemplo-codigo',
  templateUrl: './ejemplo-codigo.html',
  styleUrl: './ejemplo-codigo.css',
})
export class EjemploCodigo {
  protected readonly lenguaje = signal<Lenguaje>('cobol');

  protected readonly codigo = computed(() => EJEMPLOS[this.lenguaje()]);

  protected elegir(nuevo: Lenguaje): void {
    this.lenguaje.set(nuevo);
  }
}