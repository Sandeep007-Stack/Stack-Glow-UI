import { Component, Input } from "@angular/core";

@Component({
  selector: "sg-button",
  standalone: true,
  template: `<button [class]="buttonClass"><ng-content /></button>`
})
export class StackGlowButtonComponent {
  @Input() variant: "primary" | "secondary" | "ghost" = "primary";
  @Input() rounded: "lg" | "xl" = "lg";

  get buttonClass() {
    return `sg-btn sg-btn-${this.variant}${this.rounded === "xl" ? " sg-rounded-xl" : ""}`;
  }
}

