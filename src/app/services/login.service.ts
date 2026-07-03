import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { InfoUsuario } from '../models/user.model';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  http = inject(HttpClient)

  login(nome: string, senha: string): Observable<InfoUsuario> {
     return this.http.post<InfoUsuario>(
      "http://localhost:3001/login",
      { nome, senha }
    )
    .pipe(
      tap(
        (user) => {
          sessionStorage.setItem("user", user.nome)
        }
      )
    )
  }
}