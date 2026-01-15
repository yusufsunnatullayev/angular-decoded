import { CdkMenuModule } from '@angular/cdk/menu';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-cdk',
  templateUrl: './cdk.html',
  styleUrl: './cdk.css',
  imports: [CdkMenuModule],
})
export default class CdkComponent implements OnInit {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  constructor() {}

  ngOnInit(): void {
    console.log('Router:', this.router);
    console.log('Activated Route:', this.activatedRoute);
  }
}
