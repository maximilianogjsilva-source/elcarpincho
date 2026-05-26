import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthJwtService } from '../../services/auth-jwt.service';
import { UserLoginDto } from '../../models/dto/user-login-dto';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  
  userDto : UserLoginDto = new UserLoginDto("", "");

  constructor(private authJwtService: AuthJwtService, private route: Router){}


  submit(){
    
    this.authJwtService.login(this.userDto).subscribe((data)=>{
      console.log(data)
      localStorage.setItem("jwt_token", data.jwt.trim())
    })

    console.log(this.userDto.username)
    console.log(this.userDto.password)
    this.route.navigate(['/'])
  }

}
