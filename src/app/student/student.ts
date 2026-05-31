import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class Student implements OnInit {

  http = inject(HttpClient);

  apiUrl = 'https://localhost:7070/api/StudentMaster';

  student = {
    studentId: 0,
    studentName: '',
    mobileNo: '',
    email: '',
    city: '',
    state: '',
    pincode: '',
    addressLine1: '',
    addressLine2: ''
  };

  studentList: any[] = [];

  ngOnInit(): void {
    this.getAllStudent();
   
     
  }
 getAllStudent() {
    this.http.get('https://localhost:7070/api/StudentMaster',
    ).subscribe({
      next: (result: any) => {
     
        console.log(result);
        this.studentList = result; // Bind API data to table
      },
      error: (err) => {
        console.log(err);
      }
    });
  }
  // getAllStudent() {
  //   this.http.get<any[]>(this.apiUrl)
  //     .subscribe({
  //       next: (res) => {
  //         this.studentList = res;
  //       }
  //     });
  // }

 saveStudent() {
  debugger
  console.log(this.student);

  this.http.post(
    'https://localhost:7070/api/StudentMaster',
    this.student
  ).subscribe({
    next: (res) => {
      console.log(res);
      alert('Saved Successfully');
    },
    error: (err) => {
      console.log(err);
    }
  });
}
editStudent(item: any) {
  this.student = {
    studentId: item.studentId,
    studentName: item.studentName,
    mobileNo: item.mobileNo,
    email: item.email,
    city: item.city,
    state: item.state,
    pincode: item.pincode,
    addressLine1: item.addressLine1,
    addressLine2: item.addressLine2
  };
}
  // editStudent(item: any) {
  //   this.student = { ...item };
  // }

  deleteStudent(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`)
      .subscribe({
        next: () => {
          this.getAllStudent();
        }
      });
  }

  resetForm() {
    this.student = {
      studentId: 0,
      studentName: '',
      mobileNo: '',
      email: '',
      city: '',
      state: '',
      pincode: '',
      addressLine1: '',
      addressLine2: ''
    };
  }
} 