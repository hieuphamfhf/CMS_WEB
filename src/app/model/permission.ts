export interface Permission {
  notesId: string;
  permissionType: PermissionType;
}

export enum PermissionType {
  None,
  TopAdmin = 1 << 0,
  BaseAdmin = 1 << 1,
  All = TopAdmin | BaseAdmin,
}
