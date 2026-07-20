import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'helpdesk.sesion';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _isAuthenticated = signal(!!localStorage.getItem(STORAGE_KEY));
  private readonly _usuario = signal(localStorage.getItem(STORAGE_KEY));

  readonly isAuthenticated = this._isAuthenticated.asReadonly();
  readonly usuario = this._usuario.asReadonly();

  // mock: cualquier user/pass no vacío entra, no hay backend de usuarios
  login(usuario: string, password: string): boolean {
    if (!usuario.trim() || !password.trim()) return false;

    localStorage.setItem(STORAGE_KEY, usuario);
    this._isAuthenticated.set(true);
    this._usuario.set(usuario);
    return true;
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
    this._isAuthenticated.set(false);
    this._usuario.set(null);
  }
}
