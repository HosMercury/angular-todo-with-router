import { Component } from '@angular/core';
import { AddTodo } from "../../components/add-todo/add-todo";

@Component({
  selector: 'app-add',
  imports: [AddTodo],
  templateUrl: './add.html',
  styleUrl: './add.css',
})
export class Add {

}
