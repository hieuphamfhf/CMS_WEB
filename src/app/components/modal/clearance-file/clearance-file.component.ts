import {Component, Input, OnInit, Output} from '@angular/core';
import {FormService} from 'src/app/api/form.service';
import {concatMap, map, tap, toArray} from 'rxjs/operators';
import {Utils} from 'src/app/helper/utils';
import {ClearanceFiles} from 'src/app/model';

@Component({
  selector: 'app-clearance-file',
  templateUrl: './clearance-file.component.html',
  styleUrls: ['./clearance-file.component.scss']
})
export class ClearanceFileComponent implements OnInit {
  @Input() clearanceId?: string;
  @Input() selectedFiles?: string;
  @Input() type: number;
  @Output() checkPath: any;
  const;
  files;

  constructor(private formService: FormService, private utils: Utils) {
  }

  ngOnInit(): void {
    const param: ClearanceFiles = {clearanceId: this.clearanceId, file: null, fileType: null, path: null};
    this.files = this.formService.GetReferenceFile(param)
      .pipe(
        concatMap(x => x),
        map(data => ({
          type: this.utils.getFileExt(this.utils.getFileName(data.path)),
          name: this.utils.getFileName(data.path),
          path: data.path,
          isChecked: this.selectedFiles && this.selectedFiles.length > 0 && this.selectedFiles === data.path
        })),
        tap($event => this.checkChangeEmit($event)),
        toArray()
      );
  }

  checkChangeEmit($event: any): void {
    // console.log($event);
    if ($event.isChecked) {
      if (this.checkPath !== $event.path) {
        this.checkPath = $event.path;
      }
    } else {
      // const index = this.checkPath.indexOf($event.path, 0);
      // if (index > -1) {
      //   this.checkPath.splice(index, 1);
      // }
    }
  }
}
