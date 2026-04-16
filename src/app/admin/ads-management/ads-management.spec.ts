import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdsManagement } from './ads-management';

describe('AdsManagement', () => {
  let component: AdsManagement;
  let fixture: ComponentFixture<AdsManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdsManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdsManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
