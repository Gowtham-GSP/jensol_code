import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { delay, map, Observable, of } from 'rxjs';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})


export class SignUpComponent {
signupForm: FormGroup;
loginForm: FormGroup;
submitted = false;
 passwordStrength: any;
passwordTyping = false;


passwordStrengthColor: string = 'danger';


constructor(private fb: FormBuilder, private router: Router) {
  this.signupForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(7), this.camelCaseAndSymbolsValidator]
  ],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email, this.gmailValidator]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required]
  }, { validators: this.passwordMatchValidator });

  this.loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });
}

camelCaseAndSymbolsValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (!value) return null;
    const regex = /^[a-z]+([A-Z][a-z]*)*[\W_]*$/;
    return regex.test(value) ? null : { camelCaseSymbols: true };
  }

passwordMatchValidator(form: FormGroup) {
  return form.get('password')?.value === form.get('confirmPassword')?.value
    ? null : { mismatch: true };
}

onSubmit(): void {
  this.submitted = true;

  console.log('Form instance:', this.signupForm);
  console.log('Form valid?', this.signupForm.valid);
  console.log('Form value:', this.signupForm.value);

  if (this.signupForm.valid) {
    const newUser = this.signupForm.value;
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    //this.toastr.success('Signup complete!', 'Account created')
    alert('Signup successful!');
  //  this.router.navigate(['/login']);
  } else {
     alert('Signup fialed!');
   // this.toastr.error('Signup failed!', 'Please try again')
  }
}


login() {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const { username, password } = this.loginForm.value;
  const foundUser = users.find((u: any) => u.username === username && u.password === password);
  console.log("Logged User:",foundUser);
  
  if (foundUser) {
   // this.toastr.success('Sign in complete!')
    alert('Login successful!');
    this.router.navigate(['/dashboard']); // or wherever you want
  } else {
    //this.toastr.error('Sign in failed!', 'Please try again')
    alert('Invalid credentials');
  }
}

 togglePanel(): void {
    const container = document.getElementById('container');         
    if (container) {
      container.classList.toggle('right-panel-active');
      // Reset form submission state when toggling
      this.submitted = false;
      this.signupForm.reset();
      this.loginForm.reset();
    }
  }

  gmailValidator(control: AbstractControl): ValidationErrors | null {
    const email = control.value;
    if (email && !email.endsWith('@gmail.com')) {
      return { gmailOnly: true };
    }
    return null;
  }

onPasswordInput(event: Event) {
  const password = (event.target as HTMLInputElement).value;
  this.passwordTyping = password.length > 0;

  const hasLetters = /[a-zA-Z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecials = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  if (password.length < 6) {
    this.passwordStrength = 1;
  } else if (hasLetters && hasNumbers && hasSpecials) {
    // All three types present — strong
    this.passwordStrength = 3;
  } else if (
    (hasLetters && hasNumbers) ||
    (hasLetters && hasSpecials) ||
    (hasNumbers && hasSpecials)
  ) {
    // Only two types present — medium
    this.passwordStrength = 2;
  } else {
    // One type or something weak — weak
    this.passwordStrength = 1;
  }
}



}
