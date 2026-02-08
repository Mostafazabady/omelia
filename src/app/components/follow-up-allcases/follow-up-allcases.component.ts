import { Patient } from './../../models/patient.model';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarAuthComponent } from "../navbar-auth/navbar-auth.component";
import { RouterModule } from '@angular/router';
import { PatientService } from 'src/app/Services/patient.service';

@Component({
  selector: 'app-follow-up-allcases',
  standalone: true,
  imports: [CommonModule, NavbarAuthComponent,RouterModule],
  templateUrl: './follow-up-allcases.component.html',
  styleUrls: ['./follow-up-allcases.component.scss'],
})
export class FollowUpAllcasesComponent implements OnInit {
  patients: Patient[] = [];

  constructor(private patientService: PatientService) {}

  ngOnInit() {
    this.patientService.getPatients().subscribe((data) => {
      this.patients = data;
    });
  }

}
