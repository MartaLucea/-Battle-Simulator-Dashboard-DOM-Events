import { Personatge } from "./Personatge.js"
import {Dau} from "./Dau.js"
export class Mag extends Personatge {
    constructor(titol, nom, vida, atac, defensa, mana){
        super(titol, nom, vida, atac, defensa)
        this.mana = mana
        this.atacMagic=90
    }

    atacar(objectiu){
        if(this.mana >= 10){
            console.log("🔥 BOLA DE FOC!")
            const dany = (this.atacMagic + Dau.tirar(20))
            this.mana -= 10
            objectiu.rebreDany(dany)
        } else {
            console.log(`No hi ha prou manà! Pero ataca amb el bastó 🪄 (Manà restant: ${this.mana})`)
            super.atacar(objectiu)
        }
    }
}