import { Component } from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatCardModule} from '@angular/material/card';
import {MatInputModule} from '@angular/material/input';
import {FormsModule, NgForm} from '@angular/forms';

@Component({
  selector: 'app-registration',
  imports: [MatFormFieldModule,FormsModule,MatButtonModule,MatIconModule,MatCardModule, MatInputModule],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.scss'
})
export class RegistrationComponent {

  registerUser(form: NgForm){
    
  }
}
