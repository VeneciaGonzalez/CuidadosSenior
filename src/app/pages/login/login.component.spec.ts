import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';

import { LoginComponent } from './login.component';
import { AuthService } from '../../services/auth.service';
import { DataService } from '../../services/data.service';
import { ValidacionService } from '../../services/validacion.service';

describe('LoginComponent', () => {

  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({

      declarations: [LoginComponent],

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

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

  });

  it('Debe crear el componente', () => {

    expect(component).toBeTruthy();

  });

  it('El formulario debe iniciar inválido', () => {

    expect(component.formLogin.valid).toBeFalse();

  });

});