import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent,IonButton,IonInput,IonItem } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent,IonButton,IonInput,IonItem],
})
export class HomePage {
  constructor() {}

    display: string = '';
  numbers: string[] = ['7','8','9','4','5','6','1','2','3','0'];

  appendNumber(num: string) {
    this.display += num;
  }

  appendOperator(op: string) {
    if (this.display.length > 0 && !this.isOperator(this.display.slice(-1))) {
      this.display += op;
    }
  }

  calculate() {
    try {
      if (/^[0-9+\-*/(). ]+$/.test(this.display)) {
        const result = Function(`"use strict"; return (${this.display})`)();
        this.display = result.toString();
      } else {
        this.display = 'Error';
      }
    } catch {
      this.display = 'Error';
    }
  }

  clear() {
    this.display = '';
  }

  private isOperator(char: string): boolean {
    return ['+','-','*','/'].includes(char);
  }
}
