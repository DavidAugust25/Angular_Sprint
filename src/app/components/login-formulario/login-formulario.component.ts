import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-login-formulario',
  imports: [ReactiveFormsModule],
  templateUrl: './login-formulario.component.html',
  styleUrl: './login-formulario.component.css',
})
export class LoginFormularioComponent {

     private router = inject(Router);
     loginService = inject(LoginService);

     loginForm = new FormGroup({
        nome: new FormControl("", [Validators.required]),
        senha: new FormControl("", [Validators.required, Validators.minLength(6)]),
     })
     oApaixonadoLogin() {
       const { nome, senha } = this.loginForm.value

       if(!this.loginForm.valid || !nome || !senha) {
          alert("Existem campos não preenchidos")
          return
       } 

       this.loginService.login(nome, senha).subscribe({
       error: (err) => {
            if(err.status === 401) {
                alert("Usuário ou senha incorretos!")
                return
            }
            if(err.status === 500) {
                alert("Erro interno, ou lascou tudo ou você esqueceu de ligar o API")
                return
            }
       },
       next: () => {
         this.router.navigate(['/home']);
       }
       })
     }
}