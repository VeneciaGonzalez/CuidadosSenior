import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { ReservaItemComponent } from './reserva-item.component';

describe('ReservaItemComponent', () => {

  let component: ReservaItemComponent;
  let fixture: ComponentFixture<ReservaItemComponent>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      declarations: [ReservaItemComponent],
      imports: [CommonModule]
    }).compileComponents();

    fixture = TestBed.createComponent(ReservaItemComponent);
    component = fixture.componentInstance;

    // Simular los @Input()
    component.reserva = {
      id: 1,
      nombrePaciente: 'Juan Pérez',
      servicio: 'domiciliaria',
      fechaReserva: '2026-07-02',
      bloqueHorario: 'manana',
      direccion: 'Santiago'
    };

    component.nombreServicio = 'Atención Domiciliaria';
    component.nombreBloque = 'Mañana';

    fixture.detectChanges();

  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});