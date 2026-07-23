import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  CATEGORIAS_TICKET,
  CategoriaTicket,
  NIVELES_INCIDENCIA,
  NivelIncidencia,
  OPERADORES,
  Operador
} from '../../data-access/models/ticket.model';
import { TicketsService } from '../../data-access/services/tickets.service';

@Component({
  selector: 'app-ticket-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './ticket-form.component.html',
  styleUrl: './ticket-form.component.scss'
})
export class TicketFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly ticketsService = inject(TicketsService);

  readonly categorias = CATEGORIAS_TICKET;
  readonly niveles = NIVELES_INCIDENCIA;
  readonly operadores = OPERADORES;

  modoEdicion = false;
  private idActual: string | null = null;
  guardando = false;

  form = this.fb.nonNullable.group({
    titulo: ['', [Validators.required, Validators.minLength(5)]],
    descripcion: ['', [Validators.required, Validators.minLength(10)]],
    categoria: this.fb.nonNullable.control<CategoriaTicket>(CATEGORIAS_TICKET[0], Validators.required),
    nivel: this.fb.nonNullable.control<NivelIncidencia>(NIVELES_INCIDENCIA[0].nivel, Validators.required),
    solicitante: ['', Validators.required],
    operadorAsignado: this.fb.control<Operador | null>(null),
    notas: ['']
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id || id === 'nuevo') return;

    this.modoEdicion = true;
    this.idActual = id;

    const existente = this.ticketsService.obtenerPorId(id);
    if (existente) {
      this.form.patchValue(existente);
      return;
    }

    // entrada directa por URL, todavía no cargamos el listado
    this.ticketsService.obtenerPorIdRemoto(id).subscribe({
      next: (t) => this.form.patchValue(t),
      error: (err) => console.error('No se encontró el ticket', err)
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardando = true;
    const valores = this.form.getRawValue();

    const request$ =
      this.modoEdicion && this.idActual
        ? this.ticketsService.actualizar(this.idActual, valores)
        : this.ticketsService.crear(valores);

    request$.subscribe({
      next: () => this.router.navigate(['/tickets']),
      error: (err) => {
        console.error('Error guardando el ticket', err);
        this.guardando = false;
      }
    });
  }
}
