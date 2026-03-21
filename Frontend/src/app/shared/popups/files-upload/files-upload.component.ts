import { Component, Inject } from '@angular/core';
import { DropZoneDirective } from "./directives/drop-zone/drop-zone.directive";
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { NgIf, NgForOf } from '@angular/common';
import { UploadComponent } from './components/upload/upload.component';

export interface DialogData {
  multiple: boolean;
  crop: boolean;
}

@Component({
  selector: 'app-files-upload',
  imports: [DropZoneDirective, NgIf, NgForOf,UploadComponent],
  templateUrl: './files-upload.component.html',
  styleUrl: './files-upload.component.scss'
})
export class FilesUploadComponent {
  isHovering !: boolean;

  files : File[] = [];
  imageFile! : File;
  isError!: boolean;

  filesURLs: string[] = [];

  constructor(
    private dialogRef: MatDialogRef<FilesUploadComponent>, 
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ){}

  toggleHover(event: boolean){
    this.isHovering = event;
  }

  onDrop(files: FileList):void{
    this.dropGeneral(files)
  }

  onDropFile(event: Event): void {
  const input = event.target as HTMLInputElement;

  if (!input.files) return;

  this.dropGeneral(input.files);
}

  dropGeneral(files: FileList): void{
    this.isError = false;

    if(this.data.crop && files.length>1){
      this.isError = true;
      return;
    }

    for(let i = 0; i < files.length; i++){
      this.files.push(files.item(i) as File);
    }


    console.log(files);
  }

  onUploadComplete(url: string ): void {
    this.filesURLs.push(url)
  }

  onComplete(): void{
    const response = this.data.multiple ? this.filesURLs: this.filesURLs[0];
    this.dialogRef.close(response);
  }

  onClose(): void{
    this.dialogRef.close();
  }
}
