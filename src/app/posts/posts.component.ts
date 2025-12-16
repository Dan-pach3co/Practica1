import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Post } from '../service.service'; // Importa tu interfaz Post

@Component({
  selector: 'app-post', // <--- Este es el nombre que usaremos en el HTML del padre
  standalone: true,
  imports: [CommonModule],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.css'
})
export class PostComponent {
  
  // Recibimos el ID del usuario para mostrarlo en el título (opcional)
  @Input() userId: number | undefined;

  // Recibimos la lista de posts de ese usuario
  @Input() posts: Post[] = [];

  // Evento para avisar al padre que queremos cerrar esta vista
  @Output() cerrar = new EventEmitter<void>();

  emitirCierre() {
    this.cerrar.emit();
  }
}