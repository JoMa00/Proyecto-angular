import { Component } from '@angular/core';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { CursoList } from './curso-list/curso-list';
import { CursoForm } from './curso-form/curso-form';

interface Curso {
  id: number;
  nombre: string;
  docente: string;
  activo: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, CursoList, Footer, CursoForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  cursos: Curso[] = [
    {
      id: 1,
      nombre: 'Desarrollo de Aplicaciones Web Avanzado',
      docente: 'Joel Barba',
      activo: true,
    },
    {
      id: 2,
      nombre: 'Inteligencia de Negocios',
      docente: 'Johana Zumba',
      activo: true,
    },
    {
      id: 3,
      nombre: 'Calidad de Software',
      docente: 'Andrea Santana',
      activo: false,
    },
  ];

  agregarNuevoCurso(curso: Curso) {
    this.cursos.push(curso);
  }
}