import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocalstorageService {

  saveLocalStorage(name:string, age:number) {
    localStorage.setItem('name', name);
    localStorage.setItem('age', age.toString());
  }

  getLocalStorage() {

    const name: string = localStorage.getItem('name') || 'Sin nombre';
    const age: number = Number(localStorage.getItem('age') || 0);

    return {
      name, age
    };
  }

}
