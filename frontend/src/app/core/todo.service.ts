import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

const BASE_URL = 'http://localhost:4000/api';

export interface Todo {
  _id: string;
  title: string;
  completed: boolean;
  createdAt?: string; 
  updatedAt?: string; 
}

@Injectable({ providedIn: 'root' })
export class TodoService {
  constructor(private http: HttpClient) {}

  list() {
    return this.http.get<Todo[]>(`${BASE_URL}/todos`);
  }

  add(title: string) {
    return this.http.post<Todo>(`${BASE_URL}/todos`, { title });
  }

  update(id: string, data: Partial<Todo>) {
    return this.http.put<Todo>(`${BASE_URL}/todos/${id}`, data);
  }

  remove(id: string) {
    return this.http.delete(`${BASE_URL}/todos/${id}`);
  }
}
