import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-color-button',
  templateUrl: './color-button.component.html',
  styleUrls: ['./color-button.component.scss']
})
export class ColorButtonComponent {

  @Input() texto: string = '';
  @Input() color: string = '';

  @Output() colorClick = new EventEmitter<string>();

  seleccionarColor() {
    this.colorClick.emit(this.color);
  }

}