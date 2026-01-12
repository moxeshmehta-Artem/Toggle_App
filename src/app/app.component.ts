import { Component,effect,signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  count = signal(0);
  displayHeadings=false;
  constructor()
  {
    effect(()=>
    {
      if(this.count()==2)
      {
        this.displayHeadings=true;
        setTimeout(() => {
          this.displayHeadings=false;
        },2000);
      }
      else
      {
        this.displayHeadings=false;
      }
    })
  }
  toggleValue()
  {
    this.count.set(this.count()+1);
  }
}
