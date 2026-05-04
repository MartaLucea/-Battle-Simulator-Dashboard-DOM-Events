import { Dau } from "./Dau.js"
import { Guerrer } from "./Guerrer.js"
import { Mag } from "./Mag.js"
import { Arquer } from "./Arquer.js"

export class GestioJoc {
    constructor() {
        if (new.target == GestioJoc) {
            throw new Error("No es pot instanciar una classe abstracte")
        }
    }

    static monstres = []

    static generarHorda() {
        const titols = ["Mag ", "Guerrer ", "Arquer ", "Bruixot "]
        const noms = ["Zarkoth", "Maldrak", "Vorath", "Nyxar", "Kragor", "Velkar", "Tharion", "Zyra"]
        const nomsUtilitzats = new Set()

        this.monstres = Array.from({ length: 5 }, () => {
            const titol = titols[Dau.tirar(titols.length) - 1]
            let nom
            do {
                nom = noms[Dau.tirar(noms.length) - 1]
            } while (nomsUtilitzats.has(nom))
            nomsUtilitzats.add(nom)

            const vida    = Dau.tirar(200)
            const atac    = Dau.tirar(100)
            const defensa = Dau.tirar(100)

            switch (titol) {
                case "Mag ":
                case "Bruixot ": {
                    const mana = Dau.tirar(100)
                    return new Mag(titol, nom, vida, atac, defensa, mana)
                }
                case "Arquer ":{
                    const agilitat = Dau.tirar(100)
                    return new Arquer(titol, nom, vida, atac, defensa, agilitat)
                }
                default:
                    return new Guerrer(titol, nom, vida, atac, defensa)
            }
        })

        this.afegirEnemic()
    }

    static augmentarDificultat() {
        this.monstres = this.monstres.map(m => {
            m.atac = Math.floor(m.atac * 1.2)
            return m
        })
    }

    static afegirEnemic() {
        this.monstres.push(new Mag("Dimoni", "Lord Sauron", 300, 200, 100, 100))
    }
    static primerEnemicViu() {
        return this.monstres.find(m => m.vida > 0) || null
    }

    static trobarObjectiuFeble() {
        const feble = this.monstres.find(m => m.vida > 0 && m.vida < 30)
        if (feble) return feble
        return this.primerEnemicViu()
    }

    static heroeEnPerill(heroi) {
        return this.monstres.some(m => m.atac > 50) || heroi.vida < heroi.vidaMax * 0.3
    }

    // Victòria: tots els monstres tenen vida <= 0
    static comprovarVictoria() {
        return this.monstres.length > 0 && this.monstres.every(m => m.vida <= 0)
    }

    static racesUniques() {
        return new Set(this.monstres.map(m => m.titol))
    }

    static crearBestiari() {
        return new Map(this.monstres.map(m => [m.nom, m.vida]))
    }
}