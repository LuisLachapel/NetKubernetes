import { Component, OnInit } from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatCardModule} from '@angular/material/card';
import {MatInputModule} from '@angular/material/input';
import {FormsModule, NgForm} from '@angular/forms';
import * as fromRoot from '@app/store';
import * as fromUser from '@app/store/user';
import { select, Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { SpinnerModule } from '@app/shared/indicators';
import { AsyncPipe } from '@angular/common';
import { NgIf } from "@angular/common";
@Component({
  selector: 'app-registration',
  imports: [MatFormFieldModule,FormsModule,MatButtonModule,MatIconModule,MatCardModule, MatInputModule, SpinnerModule, AsyncPipe,NgIf ],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.scss'
})
export class RegistrationComponent implements OnInit {

  loading$! : Observable<boolean | null>;

  constructor(private store: Store<fromRoot.State>){}

  ngOnInit(): void {
    this.loading$ = this.store.pipe(select(fromUser.getLoading));
  }
  registerUser(form: NgForm){
    if(form.valid){
      const userCreateRequest : fromUser.UserCreateRequest = {
        name: form.value.name,
        lastName: form.value.lastname,
        username: form.value.username,
        phone: form.value.phone,
        email: form.value.email,
        password: form.value.password
      }

      this.store.dispatch(new fromUser.SignUpEmail(userCreateRequest));
    }
  }
}
