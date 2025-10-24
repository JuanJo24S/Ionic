import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Character } from '../Models/character.interface';

@Injectable({
  providedIn: 'root'
})
export class CharactersService {

  private url = `${environment.apiUrl}/character`

  private http = inject(HttpClient);

  getCharacters(): Observable<Character> {
    return this.http.get<Character>(this.url);
  }

}
