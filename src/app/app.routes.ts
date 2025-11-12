import { Routes } from '@angular/router';
import { Home } from './todos/pages/home/home';
import { Add } from './todos/pages/add/add';
import { TodoPage } from './todos/pages/todo-page/todo-page';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'add', component: Add },
  { path: 'todos/:id', component: TodoPage },
];
