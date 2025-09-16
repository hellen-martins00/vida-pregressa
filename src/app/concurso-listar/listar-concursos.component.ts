import { ConcursoService } from './../services/concurso.service';
import { Component, inject, OnInit } from '@angular/core';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NgFor } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';  
import { MatButtonModule } from '@angular/material/button';  
import { MatIconModule } from '@angular/material/icon'; 


import {
  MatSnackBar,
  MatSnackBarHorizontalPosition,
  MatSnackBarVerticalPosition,
} from '@angular/material/snack-bar';

@Component({
  standalone: true,
  imports: [MatTableModule,  MatInputModule,  HttpClientModule, NgFor, MatFormFieldModule, ReactiveFormsModule, MatButtonModule, MatIconModule],
  selector: 'app-listar-concursos',
  templateUrl: './listar-concursos.component.html',
  styleUrls: ['listar-concursos.component.scss']
})
export class ListarConcursosComponent implements OnInit {

  form: FormGroup;
  concursos: MatTableDataSource<any> = new MatTableDataSource<[]>;
  private concursoService: ConcursoService;
  _snackBar = inject(MatSnackBar);

  constructor(private http :HttpClient,
     private fb: FormBuilder, private router: Router) {

   this.concursoService = new ConcursoService(http);
   this.form = this.fb.group({
    filtro: ['']
    } );
  }

  ngOnInit(): void {
    this.concursoService.listarConcursos().subscribe((data: any[]) => {
      this.concursos = new MatTableDataSource(data);
    });
   
  }

  navegarParaCadastro() {
    this.router.navigate(['/cadastrar-concurso']); // leva para a tela de cadastro de concurso
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.concursos.filter = filterValue.trim().toLowerCase();

    if (this.concursos.paginator) {
      this.concursos.paginator.firstPage();
    }
  }


  excluirConcurso(idParaExcluir: any) {
    console.log("excluindo o concurso " + idParaExcluir)
    const menssagemConfirmacao = window.confirm("Tem certeza que deseja excluir o concurso com ID:" + idParaExcluir);


    if(menssagemConfirmacao) {
      this.exibirMenssagem("Concurso " + idParaExcluir + " excluído.");
      this.concursoService.excluirConcurso(idParaExcluir).subscribe((response) => {
        let concursosArray = this.concursos.data;
        
        for (let i = 0; i < concursosArray.length; i++) {
          if (concursosArray[i].id === idParaExcluir) {
            concursosArray.splice(i, 1);
            break;
          }
        }

        this.concursos = new MatTableDataSource(concursosArray);
        this.concursos._updateChangeSubscription(); 

      });

    }
    }


    editarConcurso(id: number): void {
     // console.log("Editando")
      this.router.navigate(['/editar-concurso', id]);
    }

    exibirMenssagem(mensagem: string) {
      let horizontalPosition: MatSnackBarHorizontalPosition = 'right';
      let verticalPosition: MatSnackBarVerticalPosition = 'top';

      this._snackBar.open(mensagem, 'Fechar', {
        horizontalPosition: horizontalPosition,
        verticalPosition:  verticalPosition,
      });
    }
}