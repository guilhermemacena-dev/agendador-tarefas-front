import { Component, ViewEncapsulation, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { PasswordField } from '../../shared/components/password-field/password-field';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';
@Component({
  imports: [
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    PasswordField,
    ReactiveFormsModule,
  ],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
  encapsulation: ViewEncapsulation.None,
})
export class Register {
  // Propiedade que recebe os campos/controles do formulário.
  // FormGroup agrupa controles de formulário para gerenciar seus valores e validações.
  form: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    // Lógica para criar os campos/controles do formulário. Todos são FormControl.
    this.form = this.formBuilder.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  get passwordControl(): FormControl {
    // A lógica para o componente pai fornece o controle password do tipo FormControl para o filho.
    return this.form.get('password') as FormControl;
  }

  get fullNameErrors(): string | null {
    const FullNameControl = this.form.get('fullName');
    if (FullNameControl?.hasError('required')) return 'O nome completo é obrigatório';
    if (FullNameControl?.hasError('minlength')) return 'Cadastre um nome com mais de 3 letras';
    return null;
  }

  get emailErrors(): string | null {
    const emailControl = this.form.get('email');
    if (emailControl?.hasError('required')) return 'O cadastro do e-mail é obrigatório';
    if (emailControl?.hasError('minlength')) return 'Este e-mail é inválido';
    return null;
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log('formulário submetido', this.form.value);
  }
}
