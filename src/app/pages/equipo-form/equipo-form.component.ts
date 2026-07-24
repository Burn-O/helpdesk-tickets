import { Component, OnInit, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ESTADOS_EQUIPO, EstadoEquipo, TIPOS_EQUIPO, TipoEquipo } from '../../data-access/models/equipo.model';
import { EquiposService } from '../../data-access/services/equipos.service';

function asignacionRequeridaValidator(control: AbstractControl): ValidationErrors | null {
  const estado = control.get('estado')?.value;
  const asignadoA = control.get('asignadoA')?.value;

  if (estado === 'asignado' && !asignadoA?.trim()) {
    return { asignacionRequerida: true };
  }
  return null;
}

@Component({
  selector: 'app-equipo-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './equipo-form.component.html',
  styleUrl: './equipo-form.component.scss'
})
export class EquipoFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly equiposService = inject(EquiposService);

  readonly tipos = TIPOS_EQUIPO;
  readonly estados = ESTADOS_EQUIPO;

  modoEdicion = false;
  private idActual: string | null = null;
  guardando = false;

  form = this.fb.nonNullable.group(
    {
      tipo: this.fb.nonNullable.control<TipoEquipo>(TIPOS_EQUIPO[0], Validators.required),
      marca: ['', Validators.required],
      modelo: ['', Validators.required],
      numeroSerie: ['', Validators.required],
      estado: this.fb.nonNullable.control<EstadoEquipo>('disponible', Validators.required),
      asignadoA: [''],
      ubicacion: ['', Validators.required],
      notas: ['']
    },
    { validators: asignacionRequeridaValidator }
  );

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id || id === 'nuevo') return;

    this.modoEdicion = true;
    this.idActual = id;

    const existente = this.equiposService.obtenerPorId(id);
    if (existente) {
      this.form.patchValue({ ...existente, asignadoA: existente.asignadoA ?? '' });
      return;
    }

    // entrada directa por URL, todavía no cargamos el listado
    this.equiposService.obtenerPorIdRemoto(id).subscribe({
      next: (e) => this.form.patchValue({ ...e, asignadoA: e.asignadoA ?? '' }),
      error: (err) => console.error('No se encontró el equipo', err)
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardando = true;
    const valores = this.form.getRawValue();
    const datos = { ...valores, asignadoA: valores.asignadoA?.trim() ? valores.asignadoA.trim() : null };

    const request$ =
      this.modoEdicion && this.idActual
        ? this.equiposService.actualizar(this.idActual, datos)
        : this.equiposService.crear(datos);

    request$.subscribe({
      next: () => this.router.navigate(['/inventario']),
      error: (err) => {
        console.error('Error guardando el equipo', err);
        this.guardando = false;
      }
    });
  }
}
