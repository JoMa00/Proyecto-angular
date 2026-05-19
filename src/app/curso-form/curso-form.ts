import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-curso-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './curso-form.html',
  styleUrl: './curso-form.css',
})
export class CursoForm {

  @Output() cursoAgregado = new EventEmitter<any>();

  nombre = '';
  docente = '';
  activo = true;

  agregarCurso() {

    if (this.nombre.trim() === '' || this.docente.trim() === '') {
      return;
    }

    const nuevoCurso = {
      id: Date.now(),
      nombre: this.nombre,
      docente: this.docente,
      activo: this.activo,
    };

    this.cursoAgregado.emit(nuevoCurso);

    this.nombre = '';
    this.docente = '';
    this.activo = true;
  }
}