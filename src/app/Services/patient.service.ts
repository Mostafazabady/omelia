import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Patient } from '../models/patient.model';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private patientsList = new BehaviorSubject<Patient[]>([]);

  getPatients() {
    return this.patientsList.asObservable();
  }

  addPatient(patient: Patient) {
    const currentList = this.patientsList.value;
    this.patientsList.next([...currentList, patient]);
  }
}
