import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, finalize, throwError, tap } from 'rxjs';

export interface Character {
  fullName: string;
  slug: string;
  nickname: string;
  hogwartsHouse: string;
  interpretedBy: string;
  birthdate: string;
  image: string;
  children: string[];
}

@Injectable({
  providedIn: 'root',
})
export class PotterService {
  private baseUrl = 'https://potterapi-fedeperin.vercel.app/es';

  loading = false;
  error: string | null = null;

  constructor(private http: HttpClient) {}

  getCharacters(): Observable<Character[]> {
    this.loading = true;
    this.error = null;

    return this.http.get<Character[]>(`${this.baseUrl}/characters`).pipe(
      tap(() => {
        this.error = null;
      }),
      catchError(err => {
        this.error = 'Error al cargar personajes';
        return throwError(() => err);
      }),
      finalize(() => {
        this.loading = false;
      })
    );
  }
}
