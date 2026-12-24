import { Component, EventEmitter, Output } from '@angular/core';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent {
  @Output() edit = new EventEmitter<Student>();
  searchTerm = '';
  constructor(private studentService: StudentService) {}

    get students(): Student[] {
    return this.studentService.search(this.searchTerm);
  }

  remove(id: number): void {
    if (confirm('Delete this student?')) {
      this.studentService.delete(id);
    }
  }
}