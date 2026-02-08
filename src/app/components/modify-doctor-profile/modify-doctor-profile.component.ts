import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarAuthComponent } from "../navbar-auth/navbar-auth.component";
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-modify-doctor-profile',
  standalone: true,
  imports: [CommonModule, NavbarAuthComponent,RouterModule,ReactiveFormsModule],
  templateUrl: './modify-doctor-profile.component.html',
  styleUrls: ['./modify-doctor-profile.component.scss']
})
export class ModifyDoctorProfileComponent {

  avatarUrl: string = './assets/images/doctor-cover.webp'; // الصورة الافتراضية
  isModalOpen: boolean = false;



  signUpForm:FormGroup = new FormGroup ({
    firstName : new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(25) ]),
    lastName : new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(25) ]),
    email : new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).+$/)]),
  
  })


  

  // دالة لتغيير صورة الأفاتار
  changeImage(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.avatarUrl = e.target.result; // تحديث رابط الصورة
      };
      reader.readAsDataURL(file);
    }
  }

  // دالة لعرض الصورة في نافذة منبثقة
  viewImage(): void {
    this.isModalOpen = true;
  }

  // دالة لإغلاق النافذة المنبثقة
  closeModal(): void {
    this.isModalOpen = false;
  }
}
