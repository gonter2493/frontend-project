import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginRequest } from '../../services/auth/loginRequest';
import { LoginS } from '../../services/auth/loginS';

@Component({
  selector: 'app-login',
  imports: [ ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginError:string="";
  loginForm: FormGroup;
  constructor(private formBuilder: FormBuilder, private router:Router, private loginService: LoginS){
    this.loginForm = this.formBuilder.group({
      email: ['iva@gmail.com',[Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  get email(){
    return this.loginForm.controls['email'];
  }
  get password(){
    return this.loginForm.controls['password'];
  }

  login(){
    if(this.loginForm.valid){
      this.loginService.login(this.loginForm.value as LoginRequest).subscribe({
        next:(userData) => {
          console.log(userData);
        },
        error:(errorData) => {
          console.error(errorData);
          this.loginError = errorData;
        },
        complete:() => {
          console.info("Login completo");
          this.router.navigateByUrl('/inicio');
          this.loginForm.reset();
        }
      });
    }else{
      this.loginForm.markAllAsTouched();
      alert("Error al ingresar los datos.")
    }
  }
}

