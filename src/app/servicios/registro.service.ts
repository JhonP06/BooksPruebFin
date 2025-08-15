import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Libros } from '../interfaz/listaLibros';

@Injectable({
  providedIn: 'root'
})
export class RegistroService {

  constructor( private http : HttpClient ) { }
  private API_LIBRO = 'https://pruebaapp-12350-default-rtdb.firebaseio.com';

  agregarLibro(): Observable<Libros[]> {
    return this.http.get<{ [key: string]: Libros }>(`${this.API_LIBRO}autos.json`).pipe(
      map(response => {
        const libro: Libros[] = [];
        for (const key in response) {
          if (response.hasOwnProperty(key)) {
            libro.push({ ...response[key], key });
          }
        }
        return libro;
      })
    );
  }
}
