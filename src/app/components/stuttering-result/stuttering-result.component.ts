import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarAuthComponent } from "../navbar-auth/navbar-auth.component";

@Component({
  selector: 'app-stuttering-result',
  standalone: true,
  imports: [CommonModule, NavbarAuthComponent],
  templateUrl: './stuttering-result.component.html',
  styleUrls: ['./stuttering-result.component.scss']
})
export class StutteringResultComponent {

}
