import { CharactersService } from './../Services/characters-service';
import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle } from '@ionic/angular/standalone';
import { Character, Result } from '../Models/character.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle],
})
export class HomePage implements OnInit{
  constructor(private characterService: CharactersService) {}

  characters: Result[] = [];

  getCharacters() {
    this.characterService.getCharacters().subscribe({
      next:(res: Character) => {
        this.characters = res.results;
      }
    })
  }

  ngOnInit(): void {
      this.getCharacters();
  }

}
