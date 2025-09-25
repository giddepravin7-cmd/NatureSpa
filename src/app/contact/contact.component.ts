import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contactForm: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.http.post('http://localhost:5000/api/contact', this.contactForm.value)
        .subscribe({
          next: (res: any) => {
            alert(res.message);          // Show success message
            this.contactForm.reset();    // Reset form
          },
          error: (err) => {
            alert('Something went wrong!');
            console.error(err);
          }
        });
    }
  }
}
