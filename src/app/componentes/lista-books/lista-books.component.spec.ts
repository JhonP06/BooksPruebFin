import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaBooksComponent } from './lista-books.component';

describe('ListaBooksComponent', () => {
  let component: ListaBooksComponent;
  let fixture: ComponentFixture<ListaBooksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaBooksComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListaBooksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
