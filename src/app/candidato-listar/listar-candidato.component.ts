import { CandidatoService } from './../services/candidato.service';
import { Component, inject, OnInit } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NgFor } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarHorizontalPosition, MatSnackBarVerticalPosition } from '@angular/material/snack-bar';

@Component({
  standalone: true,
  imports: [MatTableModule, MatInputModule, HttpClientModule, NgFor, MatFormFieldModule, ReactiveFormsModule, MatButtonModule, MatIconModule],
  selector: 'app-listar-candidato',
  templateUrl: './listar-candidato.component.html',
  styleUrls: ['listar-candidato.component.scss']
})
export class ListarCandidatoComponent implements OnInit {

  form: FormGroup;
  candidatos: MatTableDataSource<any> = new MatTableDataSource<[]>(); // Armazena a lista de candidatos
  private candidatoService: CandidatoService;
  _snackBar = inject(MatSnackBar); // Injeta o MatSnackBar para exibir mensagens

  constructor(private http: HttpClient, private fb: FormBuilder, private router: Router) {
    this.candidatoService = new CandidatoService(http); // Cria uma instância do serviço de candidatos
    this.form = this.fb.group({
      filtro: [''] // Formulário para filtro de candidatos
    });
  }

  ngOnInit(): void {
    this.candidatoService.listarCandidatos().subscribe((data: any[]) => {
      this.candidatos = new MatTableDataSource(data); // Atribui os dados recebidos à tabela
    });
  }

  navegarParaCadastro() {
    this.router.navigate(['/candidato']); // Redireciona para a tela de cadastro de candidato
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.candidatos.filter = filterValue.trim().toLowerCase(); // Aplica o filtro na tabela

    if (this.candidatos.paginator) {
      this.candidatos.paginator.firstPage();
    }
  }

  excluirCandidato(idParaExcluir: any) {
    const menssagemConfirmacao = window.confirm("Tem certeza que deseja excluir o candidato com ID:" + idParaExcluir);

    if (menssagemConfirmacao) {
      this.exibirMenssagem("Candidato " + idParaExcluir + " excluído.");
      this.candidatoService.excluirCandidato(idParaExcluir).subscribe((response) => {
        let candidatosArray = this.candidatos.data;

        for (let i = 0; i < candidatosArray.length; i++) {
          if (candidatosArray[i].id === idParaExcluir) {
            candidatosArray.splice(i, 1); // Remove o item do array
            break; // Para o loop assim que encontrar o item
          }
        }

        this.candidatos = new MatTableDataSource(candidatosArray);
        this.candidatos._updateChangeSubscription();
      });
    }
  }

  editarCandidato(id: number): void {
    this.router.navigate(['/editar-candidato', id]); // Redireciona para a página de edição do candidato
  }

  exibirMenssagem(mensagem: string) {
    let horizontalPosition: MatSnackBarHorizontalPosition = 'right';
    let verticalPosition: MatSnackBarVerticalPosition = 'top';

    this._snackBar.open(mensagem, 'Fechar', {
      horizontalPosition: horizontalPosition,
      verticalPosition: verticalPosition,
    });
  }
}
