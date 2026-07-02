import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';

import { CatalogComponent } from './catalog.component';
import { DataService } from '../../services/data.service';

describe('CatalogComponent', () => {

  let component: CatalogComponent;
  let fixture: ComponentFixture<CatalogComponent>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({

      declarations: [CatalogComponent],

      imports: [
        ReactiveFormsModule,
        RouterTestingModule
      ],

      providers: [
        DataService
      ]

    }).compileComponents();

    fixture = TestBed.createComponent(CatalogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

  });

  it('Debe crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('El formulario debe iniciar inválido', () => {
    expect(component.formReserva.valid).toBeFalse();
  });

});