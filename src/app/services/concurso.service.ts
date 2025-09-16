// src/app/concurso.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Concurso } from '../dto/concurso';

@Injectable({
  providedIn: 'root'
})
export class ConcursoService {
  private apiUrl = 'http://localhost:9090/api/concursos';  // URL da API
  private _http : HttpClient;

  constructor(public http: HttpClient) { 
    this._http = http;
  }

  createConcurso(concurso: Concurso): Observable<Concurso> {
    return this._http.post<Concurso>(this.apiUrl, concurso);
  }

  listarConcursos(): Observable<any[]> {
    return this._http.get<any[]>(this.apiUrl);
  }

  excluirConcurso(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  obterConcursoPorId(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  atualizarConcurso(concursoData: any): Observable<any> {
    return this.http.put(`${this.apiUrl + "/alterarConcurso"}`, concursoData);
  }
}
