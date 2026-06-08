import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  title = 'Student_RegistrationForm';

  studentObj = {
    fullName: '',
    email: '',
    mobileNumber: '',
    gender: '',
    course: '',
    address: '',
    termsAccepted: false
  };

  @ViewChild('StudentForm')
  StudentForm!: NgForm;

  onsubmit() {

    if (this.StudentForm.invalid) {
      return this.StudentForm.control.markAllAsTouched();
    }

    console.log(this.StudentForm.value);


    this.StudentForm.reset();

    this.studentObj = {
      fullName: '',
      email: '',
      mobileNumber: '',
      gender: '',
      course: '',
      address: '',
      termsAccepted: false
    };
  }
}