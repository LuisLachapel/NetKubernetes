import { Component, Output, EventEmitter } from '@angular/core';
import {MatListModule} from '@angular/material/list';
import {MatIconModule} from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-menu-list',
  imports: [MatListModule, MatIconModule,RouterModule],
  templateUrl: './menu-list.component.html',
  styleUrl: './menu-list.component.scss'
})
export class MenuListComponent {
  @Output() menuToggle = new EventEmitter<void>();

  closeMenu(): void {
    this.menuToggle.emit();
  }
}
