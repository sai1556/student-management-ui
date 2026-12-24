import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private students: Student[] = [
    { id: 1, fullName: 'Sura Sai', email: 'surasaikalyan3@gmail.com', course: 'Java', age: 22 },
    { id: 2, fullName: 'Sura Kalyan', email: 'surasaikalyan@gmail.com', course: 'Angular', age: 23 }
  ];
  private nextId = 3;

  getAll(): Student[] {
    return this.students;
  }

  add(student: Omit<Student, 'id'>): void {
    this.students.push({ ...student, id: this.nextId++ });
  }

  update(updated: Student): void {
    this.students = this.students.map(s => s.id === updated.id ? updated : s);
  }

  delete(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
  }

  search(term: string): Student[] {
    const text = term.trim().toLowerCase();
    return this.students.filter(s =>
      [s.fullName, s.email, s.course].some(v => v.toLowerCase().includes(text))
    );
  }
}