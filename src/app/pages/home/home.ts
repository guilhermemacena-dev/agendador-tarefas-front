import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth.service';

@Component({
  imports: [MatButtonModule, MatDividerModule, MatIconModule, RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {

  imgHero = 'assets/imagem-hero.svg'

  // constructor(
  //   private auth: Auth,
  //   private router: Router
  // ) {}

  private auth = inject(Auth)
  private router = inject(Router)

  ngOnInit(): void {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/tasks'])
    }
  }
}
