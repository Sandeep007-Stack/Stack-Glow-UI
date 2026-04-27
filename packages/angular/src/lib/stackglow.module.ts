import { NgModule } from "@angular/core";
import { StackGlowButtonComponent } from "./button.component";
import { StackGlowCardComponent } from "./card.component";

@NgModule({
  imports: [StackGlowButtonComponent, StackGlowCardComponent],
  exports: [StackGlowButtonComponent, StackGlowCardComponent]
})
export class StackGlowModule {}

