import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Todo } from '../../todos.service';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private readonly http = inject(HttpClient);

  getTodo(id: number) {
    return this.http.get<Todo>(`/api/todos/${id}`);
  }

  addTodo(text: string, date: Date) {
    const id = Math.floor(1000 + Math.random() * 9000);
    let newTodo: Todo = {
      text,
      date,
      id,
      completed: false,
    };
    return this.http.post('/api/todos', newTodo);
  }
}
