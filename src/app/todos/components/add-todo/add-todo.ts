import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TodoService } from '../../todo.service';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DatePickerModule } from 'primeng/datepicker';

@Component({
  selector: 'app-add-todo',
  imports: [ReactiveFormsModule, ButtonModule, InputTextModule, DatePickerModule],
  templateUrl: './add-todo.html',
  styleUrl: './add-todo.css',
})
export class AddTodo {
  private api = inject(TodoService);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  form = this.fb.group({
    text: ['', [Validators.required, Validators.pattern(/\S/)]],
    date: ['', Validators.required],
  });

  onSubmit() {
    if (this.form.valid) {
      const { text, date } = this.form.value;
      this.api.addTodo(text!, new Date(date!)).subscribe((t) => t);
      this.form.reset();
      this.router.navigate(['/']);
    } else {
      this.form.markAllAsTouched();
    }
  }
}
