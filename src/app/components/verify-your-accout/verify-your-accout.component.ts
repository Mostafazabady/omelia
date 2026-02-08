import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
// import { ToastrService } from 'ngx-toastr';
import { ForgotPasswordService } from 'src/app/Services/forgot-password.service';


@Component({
  selector: 'app-verify-your-accout',
  standalone: true,
  imports: [CommonModule,HttpClientModule,ReactiveFormsModule,RouterModule],
  templateUrl: './verify-your-accout.component.html',
  styleUrls: ['./verify-your-accout.component.scss']
})
export class VerifyYourAccoutComponent   {
  succsesMsg:string = '';
  isLoading:boolean = false;
  toastr: any;
  errMsg:string = '';
  constructor(
    private _Router:Router,
    private _ForgetPassService:ForgotPasswordService
    // private _ToastrService:ToastrService,
    ) { }

resetCode:FormGroup = new FormGroup ({
  resetCode : new FormControl('', [Validators.required]),
})


passwordCode():void{
  this.isLoading = true
  let resetCode = this.resetCode.value
this._ForgetPassService.resetCode(resetCode).subscribe({
  next:(response)=>{
    this.succsesMsg = response.status
    console.log(response);
    
    if (this.succsesMsg === 'Success') {
      console.log(response);
      this.errMsg = response.message
      this._Router.navigate(['/resetPassword'])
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
