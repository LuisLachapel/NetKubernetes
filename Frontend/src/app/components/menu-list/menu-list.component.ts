import { Component, Output, EventEmitter, Input, OnInit } from '@angular/core';
import {MatListModule} from '@angular/material/list';
import {MatIconModule} from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { NgIf } from "@angular/common";


@Component({
  selector: 'app-menu-list',
  imports: [MatListModule, MatIconModule, RouterModule, NgIf],
  templateUrl: './menu-list.component.html',
  styleUrl: './menu-list.component.scss'
})
export class MenuListComponent implements OnInit {

  ngOnInit(): void {
    
  }
  @Output() menuToggle = new EventEmitter<void>();
  @Input() isAuthorized !: boolean | null;
  @Output() signOut = new EventEmitter<void>();

  closeMenu(): void {
    this.menuToggle.emit();
  }

  onSignOut(): void {
    this.signOut.emit();
  }
}
