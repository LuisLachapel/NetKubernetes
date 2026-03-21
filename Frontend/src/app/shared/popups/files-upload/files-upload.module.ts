import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FilesUploadDirective } from './files-upload.directive';
import { MatDialogModule } from '@angular/material/dialog';
import { DropZoneDirective } from './directives/drop-zone/drop-zone.directive';
import { UploadComponent } from './components/upload/upload.component';
@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    FilesUploadDirective,
    DropZoneDirective,
    MatDialogModule,
    UploadComponent
  ],
  exports:[
    FilesUploadDirective
  ]
})
export class FilesUploadModule { }
