import { Component } from '@angular/core';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css']
})
export class StudentFormComponent {
  student = { fullName: '', email: '', course: '', age: null as number | null };
  message = '';
  editingId: number | null = null;

  constructor(private studentService: StudentService) {}

  load(s: Student): void {
    this.editingId = s.id;
    this.student = { fullName: s.fullName, email: s.email, course: s.course, age: s.age };
    this.message = '';
  }

  save(form: any): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      this.message = '';
      return;
    }
    const data = { ...this.student, age: Number(this.student.age) };
    if (this.editingId === null) {
      this.studentService.add(data);
      this.message = 'Student added successfully.';
    } else {
      this.studentService.update({ ...data, id: this.editingId });
      this.message = 'Student updated successfully.';
      this.editingId = null;
    }
    form.resetForm();
  }
}