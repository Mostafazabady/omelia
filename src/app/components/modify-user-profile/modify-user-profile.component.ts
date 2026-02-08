import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarAuthComponent } from "../navbar-auth/navbar-auth.component";
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-modify-user-profile',
  standalone: true,
  imports: [CommonModule, NavbarAuthComponent, RouterModule, ReactiveFormsModule, HttpClientModule,],
  templateUrl: './modify-user-profile.component.html',
  styleUrls: ['./modify-user-profile.component.scss']
})
export class ModifyUserProfileComponent {
  avatarUrl: string = './assets/images/user-avatar.webp'; // الصورة الافتراضية
  isModalOpen: boolean = false;



  regesterCase:FormGroup = new FormGroup ({
    name : new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(25) ]),
    phone:new FormControl('',[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)]),
    age : new FormControl('', [Validators.required, Validators.pattern(/^(?:[5-9] | [1-2]\d|3[0-5])$/) ]),
    gender : new FormControl('', [Validators.required]),
  })

  checkUserVlaue(){
    const userData = this.regesterCase.value
    console.log(userData);
  }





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
