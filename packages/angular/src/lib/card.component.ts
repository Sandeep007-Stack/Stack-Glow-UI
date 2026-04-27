import { Component } from "@angular/core";

@Component({
  selector: "sg-card",
  standalone: true,
  template: `<div class="sg-card"><ng-content /></div>`
})
export class StackGlowCardComponent {}

