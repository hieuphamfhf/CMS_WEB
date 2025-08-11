import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClearanceFileComponent } from './clearance-file.component';

describe('ClearanceFileComponent', () => {
  let component: ClearanceFileComponent;
  let fixture: ComponentFixture<ClearanceFileComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClearanceFileComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClearanceFileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
