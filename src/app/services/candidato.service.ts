import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Candidato } from './../dto/candidato'; 

@Injectable({
  providedIn: 'root'
})
export class CandidatoService {
  private apiUrl = 'http://localhost:9090/api/candidatos';  // URL da API
  private _http: HttpClient;

  constructor(public http: HttpClient) { 
    this._http = http;
  }

  createCandidato(candidato: Candidato): Observable<Candidato> {
    return this._http.post<Candidato>(this.apiUrl, candidato);
  }

  listarCandidatos(): Observable<any[]> {
    return this._http.get<any[]>(this.apiUrl);
  }

  excluirCandidato(id: number): Observable<void> {
    return this._http.delete<void>(`${this.apiUrl}/${id}`);
  }

  obterCandidatoPorId(id: number): Observable<any> {
    return this._http.get<any>(`${this.apiUrl}/${id}`);
  }

  atualizarCandidato(candidatoData: any): Observable<any> {
    return this._http.put(`${this.apiUrl}/alterarCandidato`, candidatoData);
  }
}
