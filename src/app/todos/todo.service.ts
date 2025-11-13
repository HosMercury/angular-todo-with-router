import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  date: Date;
}

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private readonly http = inject(HttpClient);

  getTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(`/api/todos`);
  }

  getTodo(id: number) {
    return this.http.get<Todo>(`/api/todos/${id}`);
  }

  addTodo(text: string, date: Date) {
    const id = Math.floor(1000 + Math.random() * 9000).toString();
    let newTodo: Todo = {
      text,
      date,
      id,
      completed: false,
    };
    return this.http.post('/api/todos', newTodo);
  }

  markCompleted(id: string | undefined) {
    return this.http.patch<Todo>('/api/todos/' + id, { completed: true });
  }
}
