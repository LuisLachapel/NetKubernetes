import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Firestore, collection, collectionData } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {

  title = 'cli-inmueble-app';

  private firestore = inject(Firestore);

  ngOnInit() {

    const testCollection = collection(this.firestore, 'test');

    const data$: Observable<any[]> = collectionData(testCollection);

    data$.subscribe(data => {
      console.log(data);
    });

  }

}