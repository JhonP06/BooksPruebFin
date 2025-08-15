import { Component } from '@angular/core';
import { Libros } from '../../interfaz/listaLibros';
import { RegistroService } from '../../servicios/registro.service';

@Component({
  selector: 'app-lista-books',
  standalone: true,
  imports: [],
  templateUrl: './lista-books.component.html',
  styleUrl: './lista-books.component.css'
})
export class ListaBooksComponent {
  libros: Libros[] = [];

  constructor(private regisLibro: RegistroService) { }

  ngOnInit(): void {
    this.cargaLibro();
  }

  cargaLibro(): void {
    this.regisLibro.agregarLibro().subscribe(
      (data: Libros[]) => { // Corrección: tipado explícito del parámetro 'data'
        this.libros = data;
      },
      (error) => { // Corrección: tipado explícito del parámetro 'error'
        console.error('Error al cargar libros:', error);
      }
    );
  }
}
