import { Component, inject } from '@angular/core';
import { Todo, TodosService } from '../../todos.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { TodoComponent } from '../todo/todo';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-todos',
  imports: [RouterLink],
  templateUrl: './todos.html',
  styleUrl: './todos.css',
})
export class Todos {
  private api = inject(TodosService);

  todos = toSignal(this.api.getTodos(), { initialValue: [] as Todo[] });
}
