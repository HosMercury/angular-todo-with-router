import { Component, effect, inject, input, output, signal } from '@angular/core';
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

  localTodo = signal<Todo | null>(null);

  constructor() {
    effect(() => {
      this.localTodo.set({ ...this.todo() });
    });
  }

  makeCompleted() {
    const local = this.localTodo();
    if (!local || local == null) return;

    this.api
      .markCompleted(local.id )
      .subscribe((serverTodo) => this.localTodo.set(serverTodo));
  }
}
