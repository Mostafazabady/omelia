import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarAuthComponent } from "../navbar-auth/navbar-auth.component";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-lisp-result',
  standalone: true,
  imports: [CommonModule, NavbarAuthComponent,RouterModule],
  templateUrl: './lisp-result.component.html',
  styleUrls: ['./lisp-result.component.scss']
})
export class LispResultComponent {

}
