import { Component } from '@angular/core';
import { Todos } from '../../components/todos/todos';

@Component({
  selector: 'app-home',
  imports: [Todos],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
