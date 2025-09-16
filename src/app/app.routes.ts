import { Routes } from '@angular/router';
import { ConcursoComponent } from './concurso-form/concurso-form.component';

import { ListarConcursosComponent } from './concurso-listar/listar-concursos.component';
import { CandidatoComponent } from './candidato-form/candidato-form.component';
import { ListarCandidatoComponent } from './candidato-listar/listar-candidato.component';
import { HomeComponent } from './home/home-componente';

export const routes: Routes = [
    //{ path: '', redirectTo: '/listar-concursos', pathMatch: 'full' },
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent }, 

    { path: 'cadastrar-concurso', component: ConcursoComponent },
    { path: 'editar-concurso/:id', component: ConcursoComponent },
    { path: 'listar-concursos', component: ListarConcursosComponent },

    { path: 'candidato', component: CandidatoComponent },
    { path: 'listar-candidatos', component:  ListarCandidatoComponent},
    { path: 'editar-candidato/:id', component: CandidatoComponent}
];

