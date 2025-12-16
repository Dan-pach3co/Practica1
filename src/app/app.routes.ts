import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { PostComponent } from './posts/posts.component';

export const routes: Routes = [
  { path: '', component: AppComponent }, // Ruta raíz (las tarjetas)
  { path: 'posts/:id', component: PostComponent}, // Ruta detalle (los posts)
  { path: '**', redirectTo: '' } // Redirección si la ruta no existe
];

