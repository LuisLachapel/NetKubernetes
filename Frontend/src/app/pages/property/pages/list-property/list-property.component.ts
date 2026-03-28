import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import * as fromRoot from '@app/store';
import * as fromList from '../../store/save';
import { PropertyResponse } from '../../store/save';
import { Observable } from 'rxjs';
import { AsyncPipe,JsonPipe } from '@angular/common';
import { select, Store } from '@ngrx/store';

@Component({
  selector: 'app-list-property',
  imports: [MatButtonModule, MatCardModule, AsyncPipe,JsonPipe],
  templateUrl: './list-property.component.html',
  styleUrl: './list-property.component.scss'
})
export class ListPropertyComponent implements OnInit {
  property$ !: Observable<PropertyResponse[] | null>
  loading$ ! : Observable<boolean | null>

  pictureDefault: string = ""
  constructor(private store: Store<fromRoot.State>){

  }

  ngOnInit(): void {
    this.store.dispatch(new fromList.Read());
    this.loading$ = this.store.pipe(select(fromList.getLoading));
    this.property$ = this.store.pipe(select(fromList.getProperties));
    
  }
}
