import {Component, EventEmitter, forwardRef, Input, Output} from '@angular/core';
import {FileType} from 'src/app/model/fileType';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {Utils} from 'src/app/helper/utils';


export const FILE_HISTORY_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => UploadFileHistoryComponent),
  multi: true
};

@Component({
  selector: 'app-upload-file-history',
  templateUrl: './upload.file.history.component.html',
  styleUrls: ['./upload.file.history.component.css'],
  providers: [FILE_HISTORY_ACCESSOR]
})
export class UploadFileHistoryComponent implements ControlValueAccessor {
  // @Input() href: string;
  // @Input() text: string;
  // @Input() disabled: boolean;
  @Input() showTrash: boolean;
  @Input() fileType: FileType;
  @Input() value: string;
  @Output() ngModelChange = new EventEmitter();

  get filePath(): string {
    return this.value;
  }

  set filePath(value: string) {
    this.value = value;
    this.notifyValueChange();
  }

  onChange: (value) => { object };
  onTouched: () => { object };

  constructor(public utils: Utils) {
  }

  removeFilePath(e: Event): void {
    e.preventDefault();
    this.ngModelChange.emit({fileType: this.fileType, path: this.filePath});
    this.filePath = null;
  }

  notifyValueChange(): void {
    if (this.onChange) {
      this.onChange(this.filePath);
    }
  }

  writeValue(obj: string): void {
    this.filePath = obj;
    if (!this.value) {
      this.value = null;
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onChange = fn;
  }

  // setDisabledState(isDisabled: boolean): void {
  //   this.disabled = isDisabled;
  // }
}
