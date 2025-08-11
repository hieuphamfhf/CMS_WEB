import {FileType} from './fileType';
import {NzUploadFile} from 'ng-zorro-antd';

export interface ClearanceFiles {
  clearanceId: string;
  path: string;
  fileType?: FileType;
  file: NzUploadFile;
}

