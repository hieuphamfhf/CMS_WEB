import {async, ComponentFixture, TestBed} from '@angular/core/testing';
import {UploadFileHistoryComponent} from './upload.file.history.component';

describe('UploadFileHistory', () => {
  let component: UploadFileHistoryComponent;
  let fixture: ComponentFixture<UploadFileHistoryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [UploadFileHistoryComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadFileHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
