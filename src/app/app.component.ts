import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Service, Post } from './service.service';
import { RouterOutlet } from '@angular/router';

// Definimos una interfaz simple para el grupo de usuarios
interface UsuarioAgrupado {
  userId: number;
  posts: Post[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  
  // Aquí guardaremos la lista ya transformada
  usuarios: UsuarioAgrupado[] = [];

  private postService = inject(Service); // Renombrado a minúscula por convención

  ngOnInit(): void {
    this.obtenerPosts();
  }

  obtenerPosts() {
    this.postService.getPosts().subscribe({
      next: (data: Post[]) => {
        // --- LÓGICA DE AGRUPACIÓN ---
        
        const mapaAgrupado = new Map<number, Post[]>();

        data.forEach(item => {
          // Si el userId no existe en el mapa, creamos el array
          if (!mapaAgrupado.has(item.userId)) {
            mapaAgrupado.set(item.userId, []);
          }
          // Agregamos el post al usuario correspondiente
          mapaAgrupado.get(item.userId)?.push(item);
        });

        // Convertimos el Mapa a un Array para poder usarlo en el HTML (@for)
        this.usuarios = Array.from(mapaAgrupado, ([userId, posts]) => ({ userId, posts }));
        
        console.log('Usuarios agrupados:', this.usuarios);
      },
      error: (error) => {
        console.error('Ocurrió un error:', error);
      }
    });
  }

  verPosts(usuario: UsuarioAgrupado) {
    console.log(`Mostrando los ${usuario.posts.length} posts del User ${usuario.userId}`);
    // Aquí puedes hacer lo que quieras, ej: abrir un modal
    alert(`El usuario ${usuario.userId} tiene estos posts:\n` + usuario.posts.map(p => p.id).join(', '));
  }
}