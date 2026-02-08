import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarAuthComponent } from "../navbar-auth/navbar-auth.component";
import { HttpClientModule } from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { Store } from '@ngrx/store';
import { addPatient } from 'src/app/NGRX/patient.state';

@Component({
  selector: 'app-register-a-case',
  standalone: true,
  imports: [CommonModule, NavbarAuthComponent, RouterModule, ReactiveFormsModule, HttpClientModule, TranslateModule],
  templateUrl: './register-a-case.component.html',
  styleUrls: ['./register-a-case.component.scss']
})
export class RegisterACaseComponent {
  constructor(private store: Store) {}

  regesterCase: FormGroup = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(25),
    ]),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern(/^01[0125][0-9]{8}$/),
    ]),
    age: new FormControl('', [
      Validators.required,
      Validators.pattern(/^(?:[5-9]|[1-2]\d|3[0-5])$/),
    ]),
    gender: new FormControl('', [Validators.required]),
  });

  checkUserVlaue() {
    if (this.regesterCase.valid) {
      this.store.dispatch(
        addPatient({ patient: this.regesterCase.value })
      );
      this.regesterCase.reset(); // إعادة تعيين النموذج بعد التسجيل
    }
  }
  

}
