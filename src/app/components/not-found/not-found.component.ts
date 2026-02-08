import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarAuthComponent } from "../navbar-auth/navbar-auth.component";

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, NavbarAuthComponent],
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.scss']
})
export class NotFoundComponent {

}
