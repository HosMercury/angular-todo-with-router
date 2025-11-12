import { Component, inject, input, output } from '@angular/core';
import { Todo, TodoService } from '../../todo.service';

@Component({
  selector: 'app-todo-item',
  imports: [],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItem {
  todo = input.required<Todo>();
  api = inject(TodoService);
  markCompleted = output<Todo>();

  onMarkCompleted() {
    this.markCompleted.emit(this.todo());
  }
}
