import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { OrdersComponent } from './orders.component';
import { DataService } from '../../services/data.service';

describe('OrdersComponent', () => {

  let component: OrdersComponent;
  let fixture: ComponentFixture<OrdersComponent>;

  beforeEach(async () => {

    // Simula una sesión activa para que ngOnInit no falle al leer sesion.rol
    sessionStorage.setItem('cuidadossenior_sesion', JSON.stringify({
      logueado: true,
      nombre: 'Usuario Test',
      usuario: 'test',
      correo: 'test@test.cl',
      rol: 'paciente'
    }));

    await TestBed.configureTestingModule({
      declarations: [OrdersComponent],
      imports: [RouterTestingModule],
      providers: [DataService]
    }).compileComponents();

    fixture = TestBed.createComponent(OrdersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

  });

  afterEach(() => {
    sessionStorage.removeItem('cuidadossenior_sesion');
  });

  it('Debe crear el componente', () => {
    expect(component).toBeTruthy();
  });

});