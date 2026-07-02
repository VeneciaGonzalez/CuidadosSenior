import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';

import { RegisterComponent } from './register.component';
import { AuthService } from '../../services/auth.service';
import { DataService } from '../../services/data.service';
import { ValidacionService } from '../../services/validacion.service';

describe('RegisterComponent', () => {

  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({

      declarations: [RegisterComponent],

      imports: [
        ReactiveFormsModule,
        RouterTestingModule
      ],

      providers: [
        AuthService,
        DataService,
        ValidacionService
      ]

    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

  });

  it('Debe crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('El formulario debe tener error si las contraseñas no coinciden', () => {

    component.formRegistro.patchValue({
      password: 'Abc12345*',
      confirmarPassword: 'OtraDistinta9*'
    });

    expect(component.formRegistro.errors?.['noCoincide']).toBeTrue();

  });

});