import { Component, input } from '@angular/core';
import { Todo } from '../todos/todos.service';

@Component({
  selector: 'app-todo',
  imports: [],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class TodoComponent {
  todo = input.required<Todo | undefined>();
}
