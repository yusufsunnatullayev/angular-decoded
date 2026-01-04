import { CdkMenuModule } from '@angular/cdk/menu';
import { Component, OnInit } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-cdk',
  templateUrl: './cdk.html',
  styleUrl: './cdk.css',
  imports: [CdkMenuModule],
})
export class CdkComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
