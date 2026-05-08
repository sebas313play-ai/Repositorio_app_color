import { Component } from '@angular/core';

@Component({
  selector: 'app-color-panel',
  templateUrl: './color-panel.component.html',
  styleUrls: ['./color-panel.component.scss']
})
export class ColorPanelComponent {

  colorActual: string = 'yellow';

  cambiarColor(color: string) {
    this.colorActual = color;
  }

}