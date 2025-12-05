import { Component } from '@angular/core';
import { Ip } from './service/ip';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  title: string = 'projet title';
  ipAddress: string = 'Inconnue IP';
  readonly nowLocal = new Date().toLocaleString();

  constructor(private http: Ip) {
    this.getIP();
  }


  getIP() 
  {
    this.http.getIPAddress().subscribe((res:any) => {
      this.ipAddress = res.ip;
    });
  }



}
