import { Dau } from "./Dau.js"
export class Personatge{
    #_vida
    #_atac
    #_defensa
    constructor (titol, nom, vida, atac, defensa){
        this.titol=titol
        this.nom=nom
        this.#_vida=vida
        this.#_atac=atac
        this.#_defensa=defensa
        this.vidaMax=vida
        this.or = 100
    }

    get vida(){return this.#_vida}
    set vida(valor){
        if (valor<0){
            this.#_vida=0
        }else if (valor>this.vidaMax){
            this.#_vida=this.vidaMax
        }else{
            this.#_vida=valor
        }
    }    
    get atac(){return this.#_atac}
    set atac(atac){this.#_atac = atac}
    get defensa(){return this.#_defensa} 
    rebreDany(dany){
        const vidaAbans=this.#_vida
        const vidaFinal=this.#_vida-dany
        this.vida=vidaFinal
        console.log(`${this.nom} rep ${dany} punts de dany. (${vidaAbans} → ${this.#_vida} ❤️)`)
    }
    atacar(objectiu){
        const dany = this.#_atac + Dau.tirar(10) - objectiu.defensa
        if (dany <=0){
            console.log("Bloqueig!")
        }else{
            objectiu.rebreDany(dany)
        }
    }
}

