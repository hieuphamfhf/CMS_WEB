import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { InsertClearanceComponent } from './insert-clearance.component';

describe('InsertClearanceComponent', () => {
  let component: InsertClearanceComponent;
  let fixture: ComponentFixture<InsertClearanceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ InsertClearanceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InsertClearanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
