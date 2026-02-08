import { Component,  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { ForgotPasswordService } from 'src/app/Services/forgot-password.service';
// import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule,HttpClientModule,ReactiveFormsModule,RouterModule],
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.scss']
})
export class ForgotPasswordComponent {
  succsesMsg:string = ''
  errMsg:string = '';
  isLoading:boolean = false;
  constructor(
    private _Router:Router,
    private _ForgotPassService:ForgotPasswordService,
    // private _ToastrService:ToastrService
    ) {}

forgotPassword:FormGroup = new FormGroup ({
  email : new FormControl('', [Validators.required, Validators.email]),
})


  forgotpassword():void{ 
    this.isLoading = true
    let userEmail = this.forgotPassword.value
    this._ForgotPassService.forgotPassword(userEmail).subscribe({
      next:(response)=>{
        this.succsesMsg = response.statusMsg
        if (this.succsesMsg === "success") {
        console.log(response);
        // this._ToastrService.success('لقد ارسلنا رمزا الى بريدك الالكترونى برجاء ادخال هذا الرمز لتأكيد حسابك');
        this.isLoading
        this.errMsg = response.message
        this._Router.navigate(['/verify-your-account'])
        this.isLoading = false
        }

      },
      error:(err)=>{
        this.errMsg = err.error.message
        this.isLoading = false;

      }
    })
   }

}
