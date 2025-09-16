import { Component, inject, OnInit } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';  
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, NavigationEnd } from '@angular/router';
import { MatSnackBar, MatSnackBarHorizontalPosition, MatSnackBarVerticalPosition } from '@angular/material/snack-bar';
import { ConcursoService } from '../services/concurso.service';

@Component({
  selector: 'concurso-form',
  standalone: true,
  providers: [
    provideNativeDateAdapter(),
    { provide: MAT_DATE_LOCALE, useValue: 'pt-BR' },
  ],
  imports: [
    RouterOutlet,
    MatFormFieldModule, MatInputModule, MatDatepickerModule, MatCardModule,
    MatGridListModule, MatSelectModule, MatButtonModule, ReactiveFormsModule,
    HttpClientModule
  ],
  templateUrl: '../concurso-form/concurso-form.component.html',
  styleUrls: ['../concurso-form/concurso-form.component.scss'],
})

export class ConcursoComponent implements OnInit {
  title = 'Cadastro de Concurso';
  form: FormGroup;
  concursoId = 0;
  private concursoService: ConcursoService;
  isEditMode: boolean = false;
  currentMenuText: string = 'Home';
  
  _snackBar = inject(MatSnackBar);
  horizontalPosition: MatSnackBarHorizontalPosition = 'right';
  verticalPosition: MatSnackBarVerticalPosition = 'top';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.concursoService = new ConcursoService(http);

    this.form = this.fb.group({
      id: null,
      nome: ['', [Validators.required, Validators.minLength(3)]],
      descricao: ['', [Validators.required, Validators.maxLength(500)]],
      dataInicio: ['', Validators.required],
      dataTermino: ['', Validators.required],
      status: ['', Validators.required],
      banca: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.concursoId = Number(this.route.snapshot.paramMap.get('id'));

    if (this.concursoId !== 0) {
      this.isEditMode = true;
      this.concursoService.obterConcursoPorId(this.concursoId).subscribe(concurso => {
        this.form.patchValue({
          id: concurso.id,
          nome: concurso.nome,
          descricao: concurso.descricao,
          dataInicio: concurso.dataInicio,
          dataTermino: concurso.dataTermino,
          status: concurso.status,
          banca: concurso.banca,
        });
      });
    }
  }

  exibirMenssagem(mensagem: string) {
    this._snackBar.open(mensagem, 'Fechar', {
      horizontalPosition: this.horizontalPosition,
      verticalPosition: this.verticalPosition,
    });
  }

  validarDatas(): string {
    const dtInicio = new Date(this.form.get('dataInicio')?.value);
    const dtFim = new Date(this.form.get('dataTermino')?.value);

    if (dtFim <= dtInicio) {
      return "Data de término não pode ser inferior ou igual à data de início.";
    }
    return "";
  }

  cadastrarProduto(): void {
    let errorMessage = this.validarDatas();

    if (this.form.valid && errorMessage === '') {
      const dto = this.form.value;
      const url = "http://localhost:9090/api/concursos"; // backend URL

      if (this.concursoId !== 0) {
        this.concursoService.atualizarConcurso(dto).subscribe(
          response => {
            this.exibirMenssagem("Concurso atualizado com sucesso!");
          }
        );
      } else {
        this.concursoService.createConcurso(dto).subscribe(
          response => {
            this.exibirMenssagem("Concurso cadastrado com sucesso!");
            this.form.reset();
            this.router.navigate(['/listar-concursos']); // redireciona para a listagem após cadastro

          }
        );
      }
    } else {
      if (this.form.get('nome')?.hasError('required')) {
        errorMessage += 'O campo Nome é obrigatório.\n';
      } else if (this.form.get('nome')?.hasError('minlength')) {
        errorMessage += 'O Nome precisa ter no mínimo 3 caracteres.\n';
      } else if (this.form.get('descricao')?.hasError('required')) {
        errorMessage += 'O campo Descrição é obrigatório.\n';
      } else if (this.form.get('descricao')?.hasError('maxlength')) {
        errorMessage += 'A Descrição pode ter no máximo 500 caracteres.\n';
      } else if (this.form.get('dataInicio')?.hasError('required')) {
        errorMessage += 'O campo Data de Início é obrigatório.\n';
      } else if (this.form.get('dataTermino')?.hasError('required')) {
        errorMessage += 'O campo Data de Término é obrigatório.\n';
      } else if (this.form.get('status')?.hasError('required')) {
        errorMessage += 'O campo Status é obrigatório.\n';
      } else if (this.form.get('banca')?.hasError('required')) {
        errorMessage += 'O campo Banca é obrigatório.\n';
      }

      this.exibirMenssagem(errorMessage || 'Formulário inválido.');
    }
  }

  limparFormulario(): void {
    this.form.reset();
  }
}
