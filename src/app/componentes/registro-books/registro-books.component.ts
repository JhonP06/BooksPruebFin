import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegistroService } from '../../servicios/registro.service';

@Component({
  selector: 'app-registro-books',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './registro-books.component.html',
  styleUrl: './registro-books.component.css'
})
export class RegistroBooksComponent {
  constructor(private formB: FormBuilder) { }
  enviado: boolean = false;

  registro: FormGroup = this.formB.group({
    titulo: ['',Validators.required],
    autor: ['', Validators.required],
    anio: ['', Validators.required],
    precio: ['', Validators.required],
  });

  registrar= () => {
    if (this.registro.valid) {
      this.enviado = true;
      console.log( 'REGISTRO EXITOSO', this.registro.value);
      
      alert('Registro exitoso');
    } else {
      //muestra errores de validación markAllAsTouched
      this.registro.markAllAsTouched();
      console.log('Formulario inválido');
      alert('Por favor, completa todos los campos correctamente.');
    };
    }

}
