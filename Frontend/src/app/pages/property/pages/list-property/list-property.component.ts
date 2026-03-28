import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import * as fromRoot from '@app/store';
import * as fromList from '../../store/save';
import { PropertyResponse } from '../../store/save';
import { Observable } from 'rxjs';
import { AsyncPipe,  NgForOf } from '@angular/common';
import { select, Store } from '@ngrx/store';
import { NgIf} from "@angular/common";

@Component({
  selector: 'app-list-property',
  imports: [MatButtonModule, MatCardModule, AsyncPipe, NgIf, NgForOf],
  templateUrl: './list-property.component.html',
  styleUrl: './list-property.component.scss'
})
export class ListPropertyComponent implements OnInit {
  properties$ !: Observable<PropertyResponse[] | null>
  loading$ ! : Observable<boolean | null>

  pictureDefault: string = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH7udEqmFFX7dqJ0c4pjW_mSXmnStXslvCAQ&s"
  constructor(private store: Store<fromRoot.State>){

  }

  ngOnInit(): void {
    this.store.dispatch(new fromList.Read());
    this.loading$ = this.store.pipe(select(fromList.getLoading));
    this.properties$ = this.store.pipe(select(fromList.getProperties));
    
  }
}
