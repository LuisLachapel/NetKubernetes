import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FilesUploadDirective } from './files-upload.directive';
import { MatDialogModule } from '@angular/material/dialog';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    FilesUploadDirective,
    MatDialogModule
  ],
  exports:[
    FilesUploadDirective
  ]
})
export class FilesUploadModule { }
