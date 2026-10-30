import { AfterViewInit, Component } from '@angular/core';
import { MatTabLink, MatTabNav, MatTabNavPanel } from '@angular/material/tabs';
import { ResolveEnd, Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [
    MatTabNav,
    MatTabLink,
    MatTabNavPanel,
    RouterLink,
    RouterOutlet
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit {
  currentRoute: string = '';

  constructor(private router: Router) {}

  ngAfterViewInit() {
      this.router.events.subscribe((event) => {
        // Reduces excessive times this observable pipe is executed.
        if (!(event instanceof ResolveEnd)) {
            return;
          }

        this.currentRoute = event.url;
    });
  }
}
