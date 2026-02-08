import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from 'src/app/Services/auth.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,HttpClientModule,ReactiveFormsModule,RouterModule,],
  templateUrl: './log-in.component.html',
  styleUrls: ['./log-in.component.scss']
})
export class LoginComponent {
  errMsg:string = '';
  isLoading:boolean = false;
  constructor(private _Router:Router, private _AuthService:AuthService,) {}
   

// ============================================ start Auth Logic =============================================
loginForm:FormGroup = new FormGroup ({
  email : new FormControl('', [Validators.required, Validators.email]),
  password: new FormControl('', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).+$/)]),
})


  login(){
    this.isLoading = true
   const userData = this.loginForm.value
  
    this._AuthService.loginForm(userData).subscribe({
      next:(response)=>{
        if (response.email) {
          localStorage.setItem('_token', response.token)
          this._Router.navigate(["./home"])
          this.isLoading = false;
        }
        console.log(response);
      },
      error:(err)=> {
        this.errMsg = err.error.message
      this.isLoading = false;
      console.log(err);
      
        
      },

    })


  }
  

}
