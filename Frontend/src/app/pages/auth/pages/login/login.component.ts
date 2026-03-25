import { Component, OnInit } from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormsModule, NgForm} from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatCardModule} from '@angular/material/card';
import {MatInputModule} from '@angular/material/input';
import { Observable } from 'rxjs';
import * as fromUser from '@app/store/user';
import * as fromRoot from '@app/store';
import { Store } from '@ngrx/store';
import { NgIf } from "@angular/common";
import { SpinnerModule } from '@app/shared/indicators';
import { AsyncPipe } from '@angular/common';
@Component({
  selector: 'app-login',
  imports: [MatFormFieldModule, FormsModule, MatButtonModule, MatIconModule, MatCardModule, MatInputModule, NgIf, SpinnerModule,AsyncPipe],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {

  loading$ !: Observable<boolean | null>;
  constructor(private store: Store<fromRoot.State>){
    
  }
  ngOnInit(): void {
    
  }
  loginUser(form: NgForm){
    const userLoginRequest : fromUser.EmailPasswordCredentials = {
      email: form.value.email,
      password: form.value.password
    }

    this.store.dispatch(new fromUser.SignInEmail(userLoginRequest));
  }

}
