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
import { select, Store } from '@ngrx/store';
import * as fromRoot from '@app/store';
import * as fromList from '../../store/save';

@Component({
  selector: 'app-new-property',
  imports: [MatToolbarModule,MatIconModule,MatFormFieldModule,MatButtonModule,FormsModule,MatInputModule,MatCardModule,SpinnerModule,EntityPhotoModule,PopupsModule],
  templateUrl: './new-property.component.html',
  styleUrl: './new-property.component.scss'
})
export class NewPropertyComponent implements OnInit {
  loading$ !: Observable<boolean | null>;
  photoLoaded !: string;
  constructor(
    private store: Store<fromRoot.State>
  ){}

  ngOnInit(): void {
    this.loading$ = this.store.pipe(select(fromList.getLoading));
  }

registerProperty(form: NgForm): void{
  console.log('SUBMIT', form.value);
  if(form.valid){
    const PropertyCreateRequest: fromList.PropertyCreateRequest = {
      name: form.value.name,
      picture: this.photoLoaded,
      price: Number(form.value.price),
      address: form.value.address
    }
    console.log(PropertyCreateRequest);
    this.store.dispatch(new fromList.Create(PropertyCreateRequest))
  }
}

  onFilesChanged(url: any): void{
    if(url){
      this.photoLoaded = url;
    }
  }



}
