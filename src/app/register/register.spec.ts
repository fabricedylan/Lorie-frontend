import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterComponent } from './register'; // ton fichier réel

describe('Register', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent] // standalone component
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent); // la classe du composant
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
