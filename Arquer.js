import { Personatge } from "./Personatge.js"
import { Dau } from "./Dau.js"

export class Arquer extends Personatge {
    constructor(titol, nom, vida, atac, defensa, agilitat) {
        super(titol, nom, vida, atac, defensa)
        this.agilitat = agilitat
        this.agilitatMax = agilitat
    }

    rebreDany(dany) {
        super.rebreDany(dany)

        const pctVida = this.vida / this.vidaMax
        this.agilitat = Math.floor(this.agilitatMax * pctVida)
        console.log(`Agilitat reduïda a ${this.agilitat}/${this.agilitatMax}`)
    }

    atacar(objectiu) {
        if (this.agilitat > objectiu.atac) {
            console.log(`🏹 TRET ÀGIL! (Agilitat: ${this.agilitat})`)
            const dany = this.atac + Dau.tirar(this.agilitat) - objectiu.defensa
            if (dany <= 0) {
                console.log("Bloqueig!")
            } else {
                objectiu.rebreDany(dany)
            }
        } else {
            console.log(`🏹 TRET NORMAL (Agilitat baixa: ${this.agilitat})`)
            super.atacar(objectiu)
        }
    }
}