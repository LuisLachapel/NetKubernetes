import { Component, OnInit, inject } from '@angular/core';
import { SpinnerComponent } from './shared/indicators/spinner/spinner.component';
import { FilesUploadComponent } from './shared/popups/files-upload/files-upload.component';
import { NotificationService } from './services';
import { Observable } from 'rxjs';
import { FilesUploadDirective } from "./shared/popups/files-upload/files-upload.directive";
import { MatSidenavModule } from '@angular/material/sidenav';
import {MatToolbarModule} from '@angular/material/toolbar';
import { Router, RouterOutlet } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { HeaderComponent } from './components/header/header.component';
import { MenuListComponent } from './components/menu-list/menu-list.component';
import * as fromRoot from './store'
import * as fromUser from './store/user'
import { select,Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';


//import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
@Component({
  selector: 'app-root',
  imports: [
    //RouterOutlet,
    //SpinnerComponent,
    //FilesUploadDirective,
    MatSidenavModule,
    RouterOutlet,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    HeaderComponent,
    MenuListComponent,
    AsyncPipe
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {

  title = 'cli-inmueble-app';
  showSpinner = false;

  user$!: Observable<fromUser.UserResponse | null>;
  isAuthorized$!: Observable<boolean>
  //private firestore = inject(Firestore);

  constructor(private notification: NotificationService, 
    private store: Store<fromRoot.State>,
    private router: Router
  ){}

  ngOnInit() {
    this.user$ = this.store.pipe(select(fromUser.getUser)) as Observable<fromUser.UserResponse>;
    this.isAuthorized$ = this.store.pipe(select(fromUser.getIsAuthorized)) as Observable<boolean>;

    this.store.dispatch(new fromUser.Init())

  }

  onToggleSpinner(): void{
    this.showSpinner = !this.showSpinner;
  }

  onFilesChanged(urls: string | string[]): void{
    console.log('urls', urls)
  }

  onSuccess(): void {
    this.notification.success("El procedimiento fue exitoso")
  }

  onError(): void {
    this.notification.error("El procedimiento fallo")
  }

  onSignOut(): void{
    localStorage.removeItem('token');
    this.store.dispatch(new fromUser.SignOut());
    this.router.navigate(['/auth/login']);

  }


}