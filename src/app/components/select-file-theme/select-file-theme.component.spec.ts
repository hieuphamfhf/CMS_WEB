import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectFileThemeComponent } from './select-file-theme.component';

describe('SelectFileThemeComponent', () => {
  let component: SelectFileThemeComponent;
  let fixture: ComponentFixture<SelectFileThemeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SelectFileThemeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectFileThemeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
