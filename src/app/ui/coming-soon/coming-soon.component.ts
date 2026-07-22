import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'app-coming-soon',
  standalone: true,
  templateUrl: './coming-soon.component.html',
  styleUrl: './coming-soon.component.scss'
})
export class ComingSoonComponent {
  private readonly route = inject(ActivatedRoute);

  readonly titulo = toSignal(
    this.route.data.pipe(map((d) => (d['titulo'] as string) ?? 'Esta sección')),
    { initialValue: 'Esta sección' }
  );
}
