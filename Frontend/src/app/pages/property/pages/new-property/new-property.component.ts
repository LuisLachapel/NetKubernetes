import { Component, OnInit } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule, NgForm } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { SpinnerModule } from '@app/shared';
import { EntityPhotoModule } from '@app/shared';
import { PopupsModule } from '@app/shared';
import { NgIf } from "@angular/common";
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-new-property',
  imports: [MatToolbarModule,MatIconModule,MatFormFieldModule,MatButtonModule,FormsModule,MatInputModule,MatCardModule,SpinnerModule,EntityPhotoModule,PopupsModule,NgIf,AsyncPipe],
  templateUrl: './new-property.component.html',
  styleUrl: './new-property.component.scss'
})
export class NewPropertyComponent implements OnInit {
  loading$ !: Observable<boolean | null>;
  photoLoaded !: string;
  constructor(){}

  ngOnInit(): void {
    
  }

  registerProperty(form: NgForm): void{

  }

  onFilesChanged(url: any): void{
    if(url){
      this.photoLoaded = url;
    }
  }



}
