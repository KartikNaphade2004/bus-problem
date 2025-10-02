import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BoardingService } from './app/services/boarding.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Bus Boarding Sequence (Min Boarding Time)</h2>

    <form (ngSubmit)="compute()">
      <div>
        <label>Enter passenger bookings in JSON format (copy/paste the example below):</label>
        <textarea [(ngModel)]="raw" name="raw" rows="12" style="width:100%" placeholder='[
  { "Booking_ID": "101", "Seats": ["A1", "B1"] },
  { "Booking_ID": "120", "Seats": ["A20", "C2"] },
  { "Booking_ID": "201", "Seats": ["C2"] },
  { "Booking_ID": "213", "Seats": ["C18"] }
]'></textarea>
      </div>
      <button type="submit">Compute Sequence</button>
      <button type="button" (click)="loadSample()" style="margin-left:8px">Load Sample</button>
    </form>

    <div *ngIf="sequence?.length" style="margin-top:16px">
      <h3>Sequence</h3>
      <table border="1" cellpadding="6">
        <tr><th>Seq</th><th>Booking_ID</th></tr>
        <tr *ngFor="let row of sequence">
          <td>{{row.Seq}}</td>
          <td>{{row.Booking_ID}}</td>
        </tr>
      </table>
    </div>
  `
})
export class HomeComponent {
  raw = '';
  sequence: any[] = [];

  constructor(private svc: BoardingService) {}

  parseRaw(): any[] {
    try {
      const parsed = JSON.parse(this.raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map((b: any) => ({
        Booking_ID: String(b.Booking_ID),
        Seats: Array.isArray(b.Seats) ? b.Seats : String(b.Seats || '')
      }));
    } catch {
      return [];
    }
  }

  compute() {
    const bookings = this.parseRaw();
    if (!bookings.length) return;
    this.svc.getMaxBoardingSequence(bookings).subscribe(res => {
      this.sequence = res;
    });
  }

  loadSample() {
    this.raw = JSON.stringify([
      { Booking_ID: '101', Seats: ['A1','B1'] },
      { Booking_ID: '120', Seats: ['A20','C2'] },
      { Booking_ID: '201', Seats: ['C2'] },
      { Booking_ID: '213', Seats: ['C18'] }
    ], null, 2);
  }
}
