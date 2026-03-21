import { Component, OnInit, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { supabase } from '../../../../../core/supabase.client';
import { FileSizePipe } from '../../pipes/file-size/file-size.pipe';
@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule, FileSizePipe],
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.scss']
})
export class UploadComponent implements OnInit {

  @Input() file!: File;
  @Output() completed = new EventEmitter<string>();

  percentage = 0;
  downloadUrl!: string;
  uploading = false;

  ngOnInit(): void {
    this.upload();
  }

  async upload() {
    this.uploading = true;

    const filePath = `public/${Date.now()}_${this.file.name}`;

    const { data, error } = await supabase.storage
      .from('images')
      .upload(filePath, this.file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      console.error(error);
      return;
    }

    const { data: urlData } = supabase.storage
      .from('images')
      .getPublicUrl(filePath);

    this.downloadUrl = urlData.publicUrl;
    this.completed.emit(this.downloadUrl);
    this.uploading = false;
  }
}