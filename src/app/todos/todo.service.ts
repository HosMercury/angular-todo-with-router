import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  date: Date;
}

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private readonly http = inject(HttpClient);

  getTodos() {
    return this.http.get<Todo>(`/api/todos`);
  }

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

  markCompleted(id: number | undefined) {
    return this.http.patch<Todo>('/api/todos/' + id, { completed: true });
  }
}
