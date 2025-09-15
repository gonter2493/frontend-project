import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoginS } from '../../services/auth/loginS';
@Component({
  selector: 'app-nav',
  imports: [CommonModule, RouterModule],
  templateUrl: './nav.html',
  styleUrl: './nav.css'
})
export class Nav {
  userLoginOn: boolean = false;
  constructor(private loginService:LoginS){}

  ngOnInit():void{
    this.loginService.currentUserLoginOn.subscribe({
      next:(userLoginOn) => {
      this.userLoginOn=userLoginOn;
      }
    })
  }

}
