import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface Todo {
  id?: number;
  text: string;
  completed: boolean;
  date: Date;
}

@Injectable({
  providedIn: 'root',
})
export class TodosService {
  private http = inject(HttpClient);

  getTodos() {
    return this.http.get<Todo[]>('/api/todos');
  }
}
