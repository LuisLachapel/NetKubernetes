import { Component, OnInit, Output , EventEmitter, Input, input} from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { UserResponse } from '@app/store/user';
import { NgIf } from "@angular/common";

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatIconModule, MatButtonModule, RouterModule, NgIf],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {

  @Output() menuToggle = new EventEmitter<void>();
  @Input() user ! : UserResponse | null;
  @Input() isAuthorized! : boolean | null;
  @Output() signOut = new EventEmitter<void>();
  
  constructor(){

  }

  ngOnInit(): void {
    
  }
  onMenuToggleDispatch(): void{
    this.menuToggle.emit();

  }

  onSignOut(): void {
    this.signOut.emit()
  }
}
