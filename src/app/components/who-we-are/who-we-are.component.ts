import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarAuthComponent } from "../navbar-auth/navbar-auth.component";

@Component({
  selector: 'app-who-we-are',
  standalone: true,
  imports: [CommonModule, NavbarAuthComponent],
  templateUrl: './who-we-are.component.html',
  styleUrls: ['./who-we-are.component.scss']
})
export class WhoWeAreComponent {

}
