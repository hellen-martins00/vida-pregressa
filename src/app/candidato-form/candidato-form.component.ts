import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatSnackBar, MatSnackBarHorizontalPosition, MatSnackBarVerticalPosition } from '@angular/material/snack-bar';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatGridListModule } from '@angular/material/grid-list';
import { CommonModule } from '@angular/common';
import { CandidatoService } from '../services/candidato.service';
import { ConcursoService } from '../services/concurso.service';

@Component({
    selector: 'app-candidato-form',
    standalone: true,
    providers: [],
    imports: [
        MatFormFieldModule, MatInputModule, MatCardModule, MatGridListModule,
        MatSelectModule, MatButtonModule, ReactiveFormsModule, HttpClientModule, CommonModule
    ],
    templateUrl: 'candidato-form.component.html',
    styleUrls: ['candidato-form.component.scss']
})

export class CandidatoComponent implements OnInit {
    title = 'Cadastro de Candidato';
    form!: FormGroup;
    isEditMode: boolean = false;
    candidatoId = 0;
    concursos: any[] = [];
    private candidatoService: CandidatoService;
    private concursoService: ConcursoService;

    _snackBar = inject(MatSnackBar);
    horizontalPosition: MatSnackBarHorizontalPosition = 'right';
    verticalPosition: MatSnackBarVerticalPosition = 'top';

    constructor(
        private fb: FormBuilder,
        private http: HttpClient,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.candidatoService = new CandidatoService(http);
        this.concursoService = new ConcursoService(http);

        this.inicializarFormulario();
    }

    ngOnInit(): void {
        this.candidatoId = Number(this.route.snapshot.paramMap.get('id'));

        if (this.candidatoId !== 0) {
            this.isEditMode = true;
            this.candidatoService.obterCandidatoPorId(this.candidatoId).subscribe(candidato => {
                this.form.patchValue({
                    nome: candidato.nome,
                    cpf: candidato.cpf,
                    classificacao: candidato.classificacao,
                    nomeMae: candidato.nomeMae,
                    concurso: candidato.concurso?.id, // Aqui foi alterado para capturar apenas o ID do concurso
                });
            });
        }

        this.concursoService.listarConcursos().subscribe((data: any[]) => {
            this.concursos = data;
        });
    }

    inicializarFormulario(): void {
        this.form = this.fb.group({
            nome: ['', [Validators.required, Validators.minLength(3)]],
            cpf: ['', Validators.required],
            classificacao: ['', Validators.required],
            nomeMae: ['', Validators.required],
            concurso: [null, Validators.required]
        });
    }

    cadastrarCandidato(): void {
        if (this.form.valid) {
            const dto = {
                ...this.form.value,
                cpf: this.form.get('cpf')?.value, // Envia como string sem formatação, se necessário
                concurso: { id: this.form.get('concurso')?.value } // Envia o ID do concurso como um objeto
            };
    
            if (this.candidatoId !== 0) {
                this.candidatoService.atualizarCandidato(dto).subscribe(response => {
                    this.exibirMensagem('Candidato atualizado com sucesso!');
                });
            } else {
                this.candidatoService.createCandidato(dto).subscribe(response => {
                    this.exibirMensagem('Candidato cadastrado com sucesso!');
                    this.form.reset();
                    this.router.navigate(['/listar-candidatos']);
                });
            }
        }
    }
    
    exibirMensagem(mensagem: string): void {
        this._snackBar.open(mensagem, 'Fechar', {
            horizontalPosition: this.horizontalPosition,
            verticalPosition: this.verticalPosition,
        });
    }

    limparFormulario(): void {
        this.form.reset();
    }
}
