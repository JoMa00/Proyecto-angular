import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  titulo = 'Gestión de Cursos';

  descripcion = 'Sistema web para administrar cursos';

  curso = 'Desarrollo de Aplicaciones Web Avanzado';
}