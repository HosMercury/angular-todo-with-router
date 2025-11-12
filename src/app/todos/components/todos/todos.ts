import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TodoItem } from '../todo-item/todo-item';
import { Todo, TodoService } from '../../todo.service';

@Component({
  selector: 'app-todos',
  imports: [TodoItem],
  templateUrl: './todos.html',
  styleUrl: './todos.css',
})
export class Todos {
  private api = inject(TodoService);

  todos = toSignal(this.api.getTodos(), { initialValue: [] as Todo[] });

  markCompleted(id: number | undefined) {
    return this.api.markCompleted(id).subscribe(() => {});
  }
}
