import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FilesUploadDirective } from './files-upload.directive';
import { MatDialogModule } from '@angular/material/dialog';
import { DropZoneDirective } from './directives/drop-zone/drop-zone.directive';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    FilesUploadDirective,
    DropZoneDirective,
    MatDialogModule
  ],
  exports:[
    FilesUploadDirective
  ]
})
export class FilesUploadModule { }
