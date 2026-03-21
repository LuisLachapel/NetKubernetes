import { Component, OnInit, EventEmitter, Input, OnDestroy, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Storage, ref, uploadBytesResumable, getDownloadURL } from '@angular/fire/storage';
import { Observable, Subject } from 'rxjs';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.scss']
})
export class UploadComponent implements OnInit, OnDestroy {

  @Input() file!: File;
  @Output() completed = new EventEmitter<string>();

  percentage$!: Observable<number>;
  downloadUrl!: string;

  private task!: ReturnType<typeof uploadBytesResumable>;
  private destroy$ = new Subject<void>();

  constructor(private storage: Storage) {}

  ngOnInit(): void {
    this.startUpload();
  }

  startUpload(): void {
    const path = `${this.file.type.split('/')[0]}/${Date.now()}_${this.file.name}`;
    const storageRef = ref(this.storage, path);

    this.task = uploadBytesResumable(storageRef, this.file);

    this.percentage$ = new Observable<number>((observer) => {
      this.task.on('state_changed',
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          observer.next(progress);
        },
        (error) => observer.error(error),
        async () => {
          this.downloadUrl = await getDownloadURL(this.task.snapshot.ref);
          this.completed.emit(this.downloadUrl);
          observer.complete();
        }
      );
    });
  }

  cancelUpload(): void {
    if (this.task) this.task.cancel();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}