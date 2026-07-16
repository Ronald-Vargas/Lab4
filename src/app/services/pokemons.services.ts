import { HttpResponse } from "@capacitor/core";
import { CapacitorHttp } from "@capacitor/core";
import { Injectable } from "@angular/core";
import { IPokemon } from "../models/pokemon.model";
import { IStat } from "../models/stat.model";

@Injectable({
  providedIn: 'root',
})


export class PokemonsServices {



private readonly URL_BASE = 'https://pokeapi.co/api/v2/pokemon';  //comilla simple
private nextUrl = `${this.URL_BASE}?limit=20&offset=0`            //comilla apóstrofe


getPokemons(){

    // Comprobamos si hay una siguiente url
    if(this.nextUrl){


      const options = {
        url: this.nextUrl,
        params: {}
      }

      // Hacemos una peticion
      return CapacitorHttp.get(options).then( async (response: HttpResponse) => {

        console.log(response);
        const pokemons: IPokemon[] = [];

        // Datos de la respuesta
        if(response.data){

          // Resultados
          const results = response.data.results;
          // Actualizamos la URL siguiente
          this.nextUrl = response.data.next;

          // Guardamos todas las promesas de las pokemons
          const promises: Promise<HttpResponse>[] = [];

          // Obtenemos cada una de las promesas
          for (const result of results) {
            const urlPokemon = result.url;
            const optionsPokemon = {
              url: urlPokemon,
              params: {}
            }
            promises.push(CapacitorHttp.get(optionsPokemon))
          }

          // Ejecutamos y procesamos todas las promesas
          await Promise.all(promises).then( (responses: HttpResponse[]) => {

            console.log(responses);
            for (const response of responses) {
              // Procesamos un pokemon
              const pokemon = this.processPokemon(response.data);
              pokemons.push(pokemon);
            }


          })

        }

        return pokemons;

      })

    }
    return null;
  }

  /**
   * Obtenemos un pokemon
   * @param id
   * @returns
   */
  getPokemon(id: number){
    const options = {
      url: `${this.URL_BASE}/${id}`,
      params: {}
    }
    // Hacemos una peticion get
    return CapacitorHttp.get(options).then( (response: HttpResponse) => this.processPokemon(response.data))
  }

  /**
   * Transforma la data cruda de la PokeAPI al modelo IPokemon
   * @param data
   * @returns
   */
  private processPokemon(data: any): IPokemon {
    const abilities: string[] = [];
    let hiddenAbility: string | undefined;

    for (const ability of data.abilities) {
      if (ability.is_hidden) {
        hiddenAbility = ability.ability.name;
      } else {
        abilities.push(ability.ability.name);
      }
    }

    const stats: IStat[] = data.stats.map((stat: any) => ({
      base_stat: stat.base_stat,
      name: stat.stat.name,
    }));

    return {
      id: data.id,
      name: data.name,
      type1: data.types[0]?.type.name,
      type2: data.types[1]?.type.name,
      sprite: data.sprites.front_default,
      height: data.height,
      weight: data.weight,
      abilities,
      hiddenAbility,
      stats,
    };
  }
}
