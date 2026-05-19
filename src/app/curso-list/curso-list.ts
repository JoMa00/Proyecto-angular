import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Curso {
  id: number;
  nombre: string;
  docente: string;
  activo: boolean;
}

@Component({
  selector: 'app-curso-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './curso-list.html',
  styleUrl: './curso-list.css',
})
export class CursoList {

  @Input() cursos: Curso[] = [];

  cambiarEstado(curso: Curso) {
    curso.activo = !curso.activo;
  }
}