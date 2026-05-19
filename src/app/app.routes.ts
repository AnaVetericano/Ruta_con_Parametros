import { Routes } from '@angular/router';
import { Usuario } from './usuario/usuario';

export const routes: Routes = [
    {path:'usuario/:id',component:Usuario},
];
