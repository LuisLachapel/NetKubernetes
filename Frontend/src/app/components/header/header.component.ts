import { Component, OnInit, Output , EventEmitter} from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule,MatIconModule,MatButtonModule,RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  @Output() menuToggle = new EventEmitter<void>();
  
  
  onMenuToggleDispatch(): void{
    this.menuToggle.emit();

  }
}
