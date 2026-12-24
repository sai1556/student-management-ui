import { StudentService } from '../../services/student.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  constructor(private studentService: StudentService) {}

  get total(): number {
    return this.studentService.getAll().length;
  }
}
