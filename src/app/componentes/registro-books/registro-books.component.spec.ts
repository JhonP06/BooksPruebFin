import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistroBooksComponent } from './registro-books.component';

describe('RegistroBooksComponent', () => {
  let component: RegistroBooksComponent;
  let fixture: ComponentFixture<RegistroBooksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroBooksComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RegistroBooksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
