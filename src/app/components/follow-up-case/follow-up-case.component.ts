import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarAuthComponent } from "../navbar-auth/navbar-auth.component";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-follow-up-case',
  standalone: true,
  imports: [CommonModule, NavbarAuthComponent,RouterModule],
  templateUrl: './follow-up-case.component.html',
  styleUrls: ['./follow-up-case.component.scss']
})
export class FollowUpCaseComponent {

}
