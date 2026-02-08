import { Component,  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { ForgotPasswordService } from 'src/app/Services/forgot-password.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule,HttpClientModule,ReactiveFormsModule,RouterModule],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss']
})
export class ResetPasswordComponent {

  errMsg:string = '';
  isLoading:boolean = false;
  constructor(
    private _Router:Router,
    private _ForgotPassService:ForgotPasswordService
    ) {}

resetPassword:FormGroup = new FormGroup ({
  email : new FormControl('', [Validators.required, Validators.email]),
  newPassword : new FormControl('', [Validators.required, Validators.pattern(/^\w{6,}$/)]),
})


newPassword(){
  this.isLoading = true
  let newPassword = this.resetPassword.value
   this._ForgotPassService.newPassword(newPassword).subscribe({
    next:(response)=>{
      console.log(response);
      this._Router.navigate(['/login'])
      this.isLoading = false
    }
   })
  }

}
