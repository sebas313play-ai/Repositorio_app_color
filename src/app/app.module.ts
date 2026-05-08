import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ColorPanelComponent } from './color-panel/color-panel.component';
import { ColorBoxComponent } from './color-box/color-box.component';
import { ColorButtonComponent } from './color-button/color-button.component';

@NgModule({
  declarations: [
    AppComponent,
    ColorPanelComponent,
    ColorBoxComponent,
    ColorButtonComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
