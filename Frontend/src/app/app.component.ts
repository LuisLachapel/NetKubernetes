import { Component, OnInit, inject } from '@angular/core';
import { SpinnerComponent } from './shared/indicators/spinner/spinner.component';
import { FilesUploadComponent } from './shared/popups/files-upload/files-upload.component';
import { Firestore, collection, collectionData } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { FilesUploadDirective } from "./shared/popups/files-upload/files-upload.directive";
//import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
@Component({
  selector: 'app-root',
  imports: [
    //RouterOutlet,
    SpinnerComponent,
    FilesUploadDirective
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {

  title = 'cli-inmueble-app';
  showSpinner = false;
  private firestore = inject(Firestore);

  ngOnInit() {

    const testCollection = collection(this.firestore, 'test');

    const data$: Observable<any[]> = collectionData(testCollection);

    data$.subscribe(data => {
      console.log(data);
    });

  }

  onToggleSpinner(): void{
    this.showSpinner = !this.showSpinner;
  }

}