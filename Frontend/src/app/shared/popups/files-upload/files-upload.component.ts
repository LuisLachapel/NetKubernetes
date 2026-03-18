import { Component } from '@angular/core';
import { DropZoneDirective } from "./directives/drop-zone/drop-zone.directive";

@Component({
  selector: 'app-files-upload',
  imports: [DropZoneDirective],
  templateUrl: './files-upload.component.html',
  styleUrl: './files-upload.component.scss'
})
export class FilesUploadComponent {
  isHovering !: boolean;
  toggleHover(event: boolean){
    this.isHovering = event;
  }
}
