import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { RouterState } from '../../../../core/router/router-state.service';
import { MatMenuModule } from '@angular/material/menu';
import { Auth } from '../../../../services/auth.service';
import { User } from '../../../../services/user.service';

@Component({
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    RouterModule,
    RouterLink,
    MatMenuModule,
  ],
  selector: 'app-top-menu',
  styleUrl: './top-menu.scss',
  templateUrl: './top-menu.html',
})
export class TopMenu implements OnInit, OnDestroy {
  appLogo = 'assets/logo-agendador-javanauta.png';

  rotaAtual: string = '';
  inscricaoRota!: Subscription;

  private routerService = inject(RouterState);
  private auth = inject(Auth);
  private router = inject(Router);
  private user = inject(User);

  ngOnInit(): void {
    this.inscricaoRota = this.routerService.rotaAtual$.subscribe((url) => (this.rotaAtual = url));
  }

  ngOnDestroy(): void {
    this.inscricaoRota.unsubscribe();
  }

  estarNaRotaRegister(): boolean {
    return this.rotaAtual === '/register';
  }

  estarNaRotaLogin(): boolean {
    return this.rotaAtual === '/login';
  }

  get estalogado(): boolean {
    return this.auth.isLoggedIn();
  }

  pegarInicialUsuario(): string {
    const user = this.user.getUser();

    if (user && user.nome) {
      return user.nome.charAt(0).toUpperCase();
    }

    return '?';
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
