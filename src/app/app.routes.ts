import { Routes } from '@angular/router';
import { NavbarComponent } from './componentes/navbar/navbar.component';
import { ListaBooksComponent } from './componentes/lista-books/lista-books.component';
import { HomeComponent } from './pages/home/home.component';
import { RegistroBooksComponent } from './componentes/registro-books/registro-books.component';
import { InicioSecionComponent } from './componentes/inicio-secion/inicio-secion.component';
import { authentGuard } from './guardianes/authent.guard';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'lista', component: ListaBooksComponent, canActivate: [authentGuard] },
    {path: 'login', component: InicioSecionComponent},
    {path: 'registro', component: RegistroBooksComponent},
    { path: '**', redirectTo: '' }
];
