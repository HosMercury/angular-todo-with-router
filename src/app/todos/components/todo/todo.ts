import { Component, input, signal } from '@angular/core';
import { Todo } from '../../todo.service';

@Component({
  selector: 'app-todo',
  imports: [],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class TodoComponent {
  todo = input.required<Todo | undefined>();
  localTodo = signal(this.todo);
}
