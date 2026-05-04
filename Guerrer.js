import { Personatge } from "./Personatge.js"
import {Dau} from "./Dau.js"
export class Guerrer extends Personatge{
    constructor(titol, nom, vida, atac, defensa){ 
        super(titol, nom, vida, atac, defensa)
        this.furia=0
    }

    atacar(objectiu){
        this.furia+=10
        if(this.furia >= 50){
            console.log("🔥 COLP DE FÚRIA")
            const dany = ((this.atac + Dau.tirar(20))*2)-objectiu.defensa
            if (dany <=0){
                console.log("Bloqueig!")
            }else{
                objectiu.rebreDany(dany)
            }
            this.furia=0
        } else {
            console.log(`ATAC AMB L'ESPASA 🗡️ (Fúria: ${this.furia}/50)`)
            super.atacar(objectiu)
        }
    }
}
