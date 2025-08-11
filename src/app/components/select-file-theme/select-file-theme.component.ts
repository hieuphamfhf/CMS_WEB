import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Extension, FileExtensionType} from 'src/app/model/fileExtensionType';

@Component({
  selector: 'app-select-file-theme',
  templateUrl: './select-file-theme.component.html',
  styleUrls: ['./select-file-theme.component.scss']
})
export class SelectFileThemeComponent implements OnInit {
  @Input() fileType?: FileExtensionType | null;
  @Input() fileName?: string;
  @Input() filePath?: string;
  @Input() isChecked = false;
  // @Output() checkChangeEmit = new EventEmitter(true);
  imgSrc?: string;


  constructor() {
  }

  // checkChange(): void {
  //   this.isChecked = !this.isChecked;
  //   this.checkChangeEmit.emit({isChecked: this.isChecked, path: this.filePath});
  // }

  ngOnInit(): void {
    switch (this.fileType.toUpperCase()) {
      case Extension.PDF:
        this.imgSrc = 'assets/icon/pdf.png';
        break;
      case Extension.NewExcel:
      case Extension.Excel:
        this.imgSrc = 'assets/icon/Excel.png';
        break;
      case Extension.Image:
        this.imgSrc = 'assets/icon/img.png';
        break;
    }
  }
}
