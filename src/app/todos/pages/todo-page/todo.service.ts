import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Todo } from '../../components/todos/todos.service';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private readonly http = inject(HttpClient);

  getTodo(id: number) {
    return this.http.get<Todo>(`/api/todos/${id}`);
  }
}
