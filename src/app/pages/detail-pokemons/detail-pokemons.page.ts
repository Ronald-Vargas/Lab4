import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonImg,
  IonText,
  IonBadge,
  IonChip,
  IonList,
  IonItem,
  IonItemDivider,
  IonLabel,
  IonProgressBar,
  LoadingController
} from '@ionic/angular/standalone';
import { IPokemon } from 'src/app/models/pokemon.model';
import { PokemonsServices } from 'src/app/services/pokemons.services';
import { GetStatPipe } from 'src/app/pipes/get-stat.pipe';

@Component({
  selector: 'app-detail-pokemons',
  templateUrl: './detail-pokemons.page.html',
  styleUrls: ['./detail-pokemons.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonImg,
    IonText,
    IonBadge,
    IonChip,
    IonList,
    IonItem,
    IonItemDivider,
    IonLabel,
    IonProgressBar,
    GetStatPipe
  ]
})
export class DetailPokemonsPage implements OnInit {

  private route: ActivatedRoute = inject(ActivatedRoute);
  private pokemonService: PokemonsServices = inject(PokemonsServices);
  private loadingController: LoadingController = inject(LoadingController);

  // Pokemon a mostrar
  public pokemon?: IPokemon;

  // Estadisticas a mostrar, con su nombre en la api y su etiqueta
  public readonly statsList = [
    { key: 'hp', label: 'HP' },
    { key: 'attack', label: 'Ataque' },
    { key: 'defense', label: 'Defensa' },
    { key: 'special-attack', label: 'Atq. Especial' },
    { key: 'special-defense', label: 'Def. Especial' },
    { key: 'speed', label: 'Velocidad' },
  ];

  // Maximo valor referencial de una estadistica base para pintar la barra de progreso
  public readonly MAX_STAT = 255;

  ngOnInit() {
    this.loadPokemon();
  }

  async loadPokemon() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    const loading = await this.loadingController.create({
      message: 'Cargando...'
    });
    loading.present();

    this.pokemonService.getPokemon(id).then((pokemon: IPokemon) => {
      this.pokemon = pokemon;
    }).catch(error => {
      console.error(error);
    }).finally(() => {
      loading.dismiss();
    });
  }

}
