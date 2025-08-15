import { CanActivateFn, Router } from '@angular/router';
import { AutehentService } from '../servicios/autehent.service';
import { inject } from '@angular/core';

export const authentGuard: CanActivateFn = (route, state) => {
  
  const router = inject(Router);
  const authentication = inject(AutehentService);
  if(authentication.inicioSesion()) {
    return true;
  }else{
    localStorage.setItem('redirectUrl', state.url);
    return router.parseUrl('/login');
  }
};
