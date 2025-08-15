import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AutehentService } from '../../servicios/autehent.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  constructor(public autenticacion: AutehentService,
              private router: Router
   ) { }

}
