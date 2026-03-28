import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable, tap } from 'rxjs';

export interface User {
  id: string;
  nombre: string;
  correo: string;
  rolId: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser: User | null = null;

  constructor(private api: ApiService) {}

  /**
   * Sincroniza el usuario autenticado en Firebase con nuestra base de datos en PostgreSQL
   * @param idFirebase UID del usuario en Firebase
   * @param nombre Nombre del usuario
   * @param correo Correo electrónico del usuario
   */
  sincronizarConBackend(idFirebase: string, nombre: string, correo: string): Observable<any> {
    return this.api.post('Auth/sincronizar', {
      idFirebase,
      nombre,
      correo
    }).pipe(
      tap((res: any) => {
        this.currentUser = res.usuario;
      })
    );
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  setToken(token: string) {
    localStorage.setItem('auth_token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('auth_token');
  }
}
