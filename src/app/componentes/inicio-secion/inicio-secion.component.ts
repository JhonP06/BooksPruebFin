import { Component } from '@angular/core';
import { AutehentService } from '../../servicios/autehent.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inicio-secion',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './inicio-secion.component.html',
  styleUrl: './inicio-secion.component.css'
})
export class InicioSecionComponent {
  usuario: string = '';
  password: string = '';
  error: string = '';

  constructor(private authentication: AutehentService, private router: Router) { }

  login() {
    const loginExitoso = this.authentication.login(this.usuario, this.password);
    if (loginExitoso) {
      const redireccion = localStorage.getItem('redirectUrl') || '/'; // Redirige al home si no hay URL de redirección
      localStorage.removeItem('redirectUrl');
      this.router.navigateByUrl(redireccion);
    } else {
      this.error = 'Usuario o contraseña incorrectos';
    }
  }

}
