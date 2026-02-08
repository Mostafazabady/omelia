import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router,RouterModule } from '@angular/router';
import { Validators } from '@angular/forms'
import { AuthService } from 'src/app/Services/auth.service';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,HttpClientModule,RouterModule],
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss']
})
export class SignUpComponent {
  loginForm!: FormGroup;
  errMsg:string = '';
  isLoading:boolean = false;


  constructor(private _AuthService:AuthService, private _Router:Router ) {}



signUpForm:FormGroup = new FormGroup ({
  firstName : new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(25) ]),
  lastName : new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(25) ]),
  email : new FormControl('', [Validators.required, Validators.email]),
  password: new FormControl('', [Validators.required, Validators.minLength(8), Validators.pattern(/^01[0125][0-9]{8}$/)]),

})


handleForm(){
  this.isLoading = true;
const userdata = this.signUpForm.value;
const isValid = this.signUpForm.valid
  this._AuthService.signUpForm(userdata).subscribe({
    next: (response)=>{
      if (response.email) {
        localStorage.setItem('_token', response.token)
        this._Router.navigate(["./login"])
        this.isLoading = false;
      }
      console.log(response);
    },
    error:(err)=>{
      this.errMsg = err.error.message
      this.isLoading = false;
      console.log(err);
      
    }
  })  
}







// handleForm(){
//   this.isLoading = true;
// const userdata = this.loginForm.value;
// const isValid = this.loginForm.valid
// if (isValid) {
//   this._AuthService.signUpForm(userdata).subscribe({
//     next: (response)=>{
//       if (response.email) {
//         localStorage.setItem('_token', response.token)
//         this._Router.navigate(["./home"])
//         this.isLoading = false;
//       }
//       console.log(response);
      
//     },
//     error:(err)=>{
//       this.errMsg = err.error.message
//       this.isLoading = false;
//     }
//   })
// }    
// }









}

