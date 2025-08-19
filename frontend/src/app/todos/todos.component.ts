import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TodoService, Todo } from '../core/todo.service';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todos.component.html'
})
export class TodosComponent {
  todos = signal<Todo[]>([]);
  newTitle = '';

  constructor(private todoSrv: TodoService, private auth: AuthService, private router: Router) {
    this.load();
  }

  load() { this.todoSrv.list().subscribe(t => this.todos.set(t)); }

  add() {
    if (!this.newTitle.trim()) return;
    this.todoSrv.add(this.newTitle).subscribe(t => {
      this.todos.set([t, ...this.todos()]);
      this.newTitle = '';
    });
  }

  toggle(todo: Todo) {
    this.todoSrv.update(todo._id, { completed: !todo.completed }).subscribe(updated => {
      this.todos.set(this.todos().map(x => x._id === updated._id ? updated : x));
    });
  }

  edit(todo: Todo, title: string) {
    const newTitle = title.trim();
    if (!newTitle || newTitle === todo.title) return;
    this.todoSrv.update(todo._id, { title: newTitle }).subscribe(updated => {
      this.todos.set(this.todos().map(x => x._id === updated._id ? updated : x));
    });
  }

  remove(id: string) {
    this.todoSrv.remove(id).subscribe(() => {
      this.todos.set(this.todos().filter(x => x._id !== id));
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }

  editingId: string | null = null;
editingTitle = '';

startEdit(todo: Todo) {
  this.editingId = todo._id;
  this.editingTitle = todo.title;
}

saveEdit(todo: Todo) {
  const title = this.editingTitle.trim();
  if (!title || title === todo.title) {
    this.cancelEdit();
    return;
  }
  this.todoSrv.update(todo._id, { title }).subscribe(updated => {
    this.todos.set(this.todos().map(x => x._id === updated._id ? updated : x));
    this.cancelEdit();
  });
}

cancelEdit() {
  this.editingId = null;
  this.editingTitle = '';
}

}
