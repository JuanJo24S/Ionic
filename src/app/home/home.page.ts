import { CharactersService } from './../Services/characters-service';
import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonItem, IonInput, IonButton, IonAlert } from '@ionic/angular/standalone';
import { Character, Result } from '../Models/character.interface';
import { FormsModule } from '@angular/forms';
import { LocalstorageService } from '../Services/localstorage.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonAlert, IonButton, IonInput, IonItem, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, FormsModule],
})
export class HomePage implements OnInit {
  constructor(private characterService: CharactersService, private localService: LocalstorageService) { }

  characters: Result[] = [];

  name: string = '';
  age: number = 0;

  alertButton = ['Action'];

  getCharacters() {
    this.characterService.getCharacters().subscribe({
      next: (res: Character) => {
        this.characters = res.results;
      }
    })
  }

  setLocalData() {
    this.localService.saveLocalStorage(this.name, this.age);
    window.alert(`Información guardada en localStorage: ${this.name} edad: ${this.age}`);
  }

  getLocalData() {
    this.name = this.localService.getLocalStorage().name;
    this.age = this.localService.getLocalStorage().age;
  }

  ngOnInit(): void {
    this.getCharacters();
  }

}
