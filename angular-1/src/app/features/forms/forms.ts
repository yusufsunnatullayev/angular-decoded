import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InputComponent } from './components/input/input';

@Component({
  standalone: true,
  selector: 'app-forms',
  templateUrl: './forms.html',
  styleUrls: ['./forms.css'],
  imports: [ReactiveFormsModule, InputComponent],
})
export default class FormsComponent implements OnInit {
  private fb = inject(FormBuilder);

  form = this.fb.group({
    username: [''],
  });

  onSubmit() {
    console.log('Form:', this.form.value);
  }

  constructor() {}

  ngOnInit(): void {}
}
