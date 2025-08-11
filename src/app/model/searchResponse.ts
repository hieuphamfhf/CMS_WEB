import {PageInfo} from './pageInfo';
import {Clearance} from './clearance';

export interface SearchResponse {
  pageInfo: PageInfo;
  clearances: Clearance[];
}
