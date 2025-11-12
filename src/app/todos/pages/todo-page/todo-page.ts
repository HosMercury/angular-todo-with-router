import { Component, inject, input, signal } from '@angular/core';
import { TodoService } from './todo.service';
import { Todo } from '../../components/todos/todos.service';
import { TodoComponent } from '../../components/todo/todo';

@Component({
  selector: 'app-todo-page',
  imports: [TodoComponent],
  templateUrl: './todo-page.html',
  styleUrl: './todo-page.css',
})
export class TodoPage {
  private api = inject(TodoService);
  id = input.required<string>();
  todo = signal<Todo | undefined>(undefined);

  ngOnInit(): void {
    this.api.getTodo(+this.id()).subscribe((todo) => this.todo.set(todo));

    console.log(this.todo());
  }
}
