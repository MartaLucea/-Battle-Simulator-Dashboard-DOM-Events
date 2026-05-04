import { Guerrer } from "./Guerrer.js"
import { Mag } from "./Mag.js"
import { GestioJoc } from "./GestioJoc.js"
import { Arquer } from "./Arquer.js"

let heroi = null
let pocions = 2

document.getElementById("nom").addEventListener("blur", function () {
    const errorSpan = document.getElementById("errorNom")
    if (!/[a-zA-ZàèéíïòóúüçÀÈÉÍÏÒÓÚÜÇ]{3,}/.test(this.value)) {
        errorSpan.textContent = "Mínim 3 lletres."
    } else {
        errorSpan.textContent = ""
    }
})

document.getElementById("atac").addEventListener("blur", function () {
    const errorSpan = document.getElementById("errorAtac")
    errorSpan.textContent = (this.value < 1 || this.value > 450)
        ? "Atac entre 1 i 450." : ""
})

document.getElementById("defensa").addEventListener("blur", function () {
    const errorSpan = document.getElementById("errorDefensa")
    errorSpan.textContent = (this.value < 1 || this.value > 350)
        ? "Defensa entre 1 i 350." : ""
})

document.getElementById("vida").addEventListener("blur", function () {
    const errorSpan = document.getElementById("errorVida")
    errorSpan.textContent = (this.value < 1 || this.value > 450)
        ? "Vida entre 1 i 450." : ""
})

document.getElementById("mana").addEventListener("blur", function () {
    const errorSpan = document.getElementById("errorMana")
    errorSpan.textContent = (this.value < 1 || this.value > 150)
        ? "Mana entre 1 i 150." : ""
})

document.getElementById("agilitat").addEventListener("blur", function () {
    const errorSpan = document.getElementById("errorAgilitat")
    errorSpan.textContent = (this.value < 1 || this.value > 150)
        ? "Agilitat entre 1 i 150." : ""
})

document.getElementById("classe").addEventListener("change", function () {
    const campMana = document.getElementById("mana")
    const labelMana = document.querySelector("label[for='mana']")
    const errorMana = document.getElementById("errorMana")
    const campAgilitat = document.getElementById("agilitat")
    const labelAgilitat = document.querySelector("label[for='agilitat']")
    const errorAgilitat = document.getElementById("errorAgilitat")

    if (this.value === "mag") {
        campMana.style.display = "block"
        labelMana.style.display = "block"
        errorMana.style.display = "block"
    } else {
        campMana.style.display = "none"
        labelMana.style.display = "none"
        errorMana.style.display = "none"
        campMana.value = ""
    }

    if (this.value === "arquer") {
        campAgilitat.style.display = "block"
        labelAgilitat.style.display = "block"
        errorAgilitat.style.display = "block"
    } else {
        campAgilitat.style.display = "none"
        labelAgilitat.style.display = "none"
        errorAgilitat.style.display = "none"
        campAgilitat.value = ""
    }
})

document.getElementById("formHeroi").addEventListener("submit", function (event) {
    event.preventDefault()

    const nom = document.getElementById("nom").value.trim()
    const classe = document.getElementById("classe").value
    const atac = parseInt(document.getElementById("atac").value)
    const defensa = parseInt(document.getElementById("defensa").value)
    const vida = parseInt(document.getElementById("vida").value)
    const mana = parseInt(document.getElementById("mana").value) || 1
    const agilitat = parseInt(document.getElementById("agilitat").value) || 1

    if (!nom || isNaN(atac) || isNaN(defensa) || isNaN(vida)) {
        document.getElementById("errorBoto").textContent = "Omple tots els camps obligatoris."
        return
    }

    if (classe === "mag") {
        heroi = new Mag("Mag", nom, vida, atac, defensa, mana)
    } else if (classe === "guerrer") {
        heroi = new Guerrer("Guerrer", nom, vida, atac, defensa)
    } else {
        heroi = new Arquer("Arquer", nom, vida, atac, defensa, agilitat)
    }

    pocions = 2

    GestioJoc.generarHorda()
    iniciarBatalla()

    console.log(`%c${heroi.nom} (${heroi.titol}) | Vida: ${heroi.vida} | Atac: ${heroi.atac} | Defensa: ${heroi.defensa}`, "color: PaleGreen")
    console.log("S'apropa una horda d'enemics!")
})

document.getElementById("btnAtacar").addEventListener("click", function () {
    if (!heroi || heroi.vida <= 0) return

    resoldreTorn()
    renderHeroi()
    renderHorda()

    if (GestioJoc.comprovarVictoria()) {
        mostrarMissatgeFinal("VICTÒRIA! Has derrotat tota l'horda!", "victòria")
        document.getElementById("btnAtacar").disabled = true
        document.getElementById("btnPocion").disabled = true
    } else if (heroi.vida <= 0) {
        mostrarMissatgeFinal("GAME OVER – Has estat derrotat!", "derrota")
        document.getElementById("btnAtacar").disabled = true
        document.getElementById("btnPocion").disabled = true
    }
})

document.getElementById("btnPocion").addEventListener("click", function () {
    if (!heroi || pocions <= 0) return

    const curacio = Math.floor(heroi.vidaMax * 0.3)
    heroi.vida = heroi.vida + curacio
    pocions--

    console.log(`${heroi.nom} beu una poció! +${curacio} de vida. (Pocions restants: ${pocions})`)

    renderHeroi()
    actualitzarBotoPocion()
})

const btnGuardarPartida = document.getElementById("btnGuardarPartida")
const btnCarregarPartida = document.getElementById("btnCarregarPartida")
const btnEsborrarPartida = document.getElementById("btnEsborrarPartida")
const btnEsborrarPartidaBatalla = document.getElementById("btnEsborrarPartidaBatalla")

btnGuardarPartida.addEventListener("click", guardarPartida)
btnCarregarPartida.addEventListener("click", carregarPartida)
btnEsborrarPartida.addEventListener("click", esborrarPartida)
btnEsborrarPartidaBatalla.addEventListener("click", esborrarPartida)

function guardarPartida() {
    if (!heroi) {
        afegirRegistre("No hi ha cap partida activa per guardar.", "vermell")
        return
    }

    let classeTriada = "guerrer"
    if (heroi.titol === "Mag") classeTriada = "mag"
    else if (heroi.titol === "Arquer") classeTriada = "arquer"

    const estatJoc = {
        heroi: {
            nom: heroi.nom,
            titol: heroi.titol,
            classe: classeTriada,
            vida: heroi.vida,
            vidaMax: heroi.vidaMax,
            atac: heroi.atac,
            defensa: heroi.defensa,
            or: heroi.or,
            mana: heroi.mana ?? null,
            agilitat: heroi.agilitat ?? null,
            agilitatMax: heroi.agilitatMax ?? null,
            furia: heroi.furia ?? null,
            atacMagic: heroi.atacMagic ?? null,
        },
        pocions: pocions,
        horda: GestioJoc.monstres.map(m => ({
            titol: m.titol,
            nom: m.nom,
            vida: m.vida,
            vidaMax: m.vidaMax,
            atac: m.atac,
            defensa: m.defensa,
            or: m.or,
            mana: m.mana ?? null,
            agilitat: m.agilitat ?? null,
            agilitatMax: m.agilitatMax ?? null,
            furia: m.furia ?? null,
            atacMagic: m.atacMagic ?? null,
        }))
    }

    const jocSerialitzat = JSON.stringify(estatJoc)
    localStorage.setItem('partida_guardada', jocSerialitzat)

    console.log("%cPartida guardada correctament!", "color: cyan; font-weight: bold")
    afegirRegistre("Partida guardada correctament!", "verd")
}

function carregarPartida() {
    const jocSerialitzat = localStorage.getItem('partida_guardada')

    if (!jocSerialitzat) {
        afegirRegistre("No s'ha trobat cap partida guardada.", "vermell")
        console.warn("No hi ha cap partida guardada al localStorage.")
        return
    }

    const estatJoc = JSON.parse(jocSerialitzat)
    const dHeroi = estatJoc.heroi
    const dHorda = estatJoc.horda

    if (dHeroi.classe === "mag") {
        heroi = new Mag(dHeroi.titol, dHeroi.nom, dHeroi.vidaMax, dHeroi.atac, dHeroi.defensa, dHeroi.mana ?? 1)
        if (dHeroi.atacMagic !== null) heroi.atacMagic = dHeroi.atacMagic
    } else if (dHeroi.classe === "arquer") {
        heroi = new Arquer(dHeroi.titol, dHeroi.nom, dHeroi.vidaMax, dHeroi.atac, dHeroi.defensa, dHeroi.agilitatMax ?? dHeroi.agilitat ?? 1)
        if (dHeroi.agilitat !== null) heroi.agilitat = dHeroi.agilitat
    } else {
        heroi = new Guerrer(dHeroi.titol, dHeroi.nom, dHeroi.vidaMax, dHeroi.atac, dHeroi.defensa)
        if (dHeroi.furia !== null) heroi.furia = dHeroi.furia
    }

    heroi.vida = dHeroi.vida
    heroi.or = dHeroi.or

    pocions = estatJoc.pocions ?? 2

    GestioJoc.monstres = dHorda.map(dM => {
        let monstre
        const titolNet = dM.titol.trim().toLowerCase()

        if (titolNet === "mag" || titolNet === "bruixot" || titolNet === "dimoni") {
            monstre = new Mag(dM.titol, dM.nom, dM.vidaMax, dM.atac, dM.defensa, dM.mana ?? 1)
            if (dM.atacMagic !== null) monstre.atacMagic = dM.atacMagic
        } else if (titolNet === "arquer") {
            monstre = new Arquer(dM.titol, dM.nom, dM.vidaMax, dM.atac, dM.defensa, dM.agilitatMax ?? dM.agilitat ?? 1)
            if (dM.agilitat !== null) monstre.agilitat = dM.agilitat
        } else {
            monstre = new Guerrer(dM.titol, dM.nom, dM.vidaMax, dM.atac, dM.defensa)
            if (dM.furia !== null) monstre.furia = dM.furia
        }

        monstre.vida = dM.vida
        monstre.or = dM.or
        return monstre
    })

    document.getElementById("seccioFormulari").style.display = "none"
    document.getElementById("seccioBatalla").style.display = "block"
    document.getElementById("overlayFinal").style.display = "none"
    document.getElementById("btnAtacar").disabled = false

    renderHeroi()

    const contenidor = document.getElementById("horda-container")
    contenidor.innerHTML = ""

    GestioJoc.monstres.forEach((enemic, index) => {
        const card = document.createElement("div")
        card.className = "enemic"
        card.dataset.index = index

        const titolEl = document.createElement("div")
        titolEl.className = "enemic-titol"
        titolEl.textContent = `${enemic.titol}${enemic.nom}`

        const statsEl = document.createElement("div")
        statsEl.className = "enemic-stats"
        statsEl.textContent = ` ${enemic.atac}  ${enemic.defensa}`

        const barraContenidor = document.createElement("div")
        barraContenidor.className = "barra-contenidor"

        const barraVida = document.createElement("div")
        barraVida.className = "barra-vida"
        const pct = Math.max(0, Math.round((enemic.vida / enemic.vidaMax) * 100))
        barraVida.style.width = pct + "%"

        barraContenidor.appendChild(barraVida)

        const vidaEl = document.createElement("div")
        vidaEl.className = "enemic-vida"
        vidaEl.textContent = `${enemic.vida} / ${enemic.vidaMax}`

        card.appendChild(titolEl)
        card.appendChild(statsEl)
        card.appendChild(barraContenidor)
        card.appendChild(vidaEl)

        if (enemic.vida <= 0) {
            card.classList.add("mort")
        } else if (enemic.vida < 20) {
            card.classList.add("critica")
        } else {
            card.classList.add("viva")
        }

        contenidor.appendChild(card)
    })

    actualitzarBotoPocion()

    console.log("%cPartida carregada correctament!", "color: cyan; font-weight: bold")
    afegirRegistre("Partida carregada correctament!", "verd")
}

function esborrarPartida() {
    localStorage.removeItem('partida_guardada')

    heroi = null
    pocions = 2
    GestioJoc.monstres = []

    document.getElementById("formHeroi").reset()
    document.getElementById("errorNom").textContent = ""
    document.getElementById("errorAtac").textContent = ""
    document.getElementById("errorDefensa").textContent = ""
    document.getElementById("errorVida").textContent = ""
    document.getElementById("errorMana").textContent = ""
    document.getElementById("errorAgilitat").textContent = ""
    document.getElementById("errorBoto").textContent = ""

    const campsMana = ["mana", "label[for='mana']", "#errorMana"]
    document.getElementById("mana").style.display = "none"
    document.querySelector("label[for='mana']").style.display = "none"
    document.getElementById("errorMana").style.display = "none"
    document.getElementById("agilitat").style.display = "none"
    document.querySelector("label[for='agilitat']").style.display = "none"
    document.getElementById("errorAgilitat").style.display = "none"

    document.getElementById("seccioFormulari").style.display = "block"
    document.getElementById("seccioBatalla").style.display = "none"
    document.getElementById("overlayFinal").style.display = "none"

    document.getElementById("horda-container").innerHTML = ""
    document.getElementById("registre-combat").innerHTML = ""
    document.getElementById("mercat").innerHTML = ""
    document.getElementById("inventari-heroi").innerHTML = ""

    document.getElementById("btnAtacar").disabled = false
    document.getElementById("btnPocion").disabled = true
    document.getElementById("btnPocion").textContent = "Beure Poció (2)"

    console.log("%cPartida esborrada. Torna a començar!", "color: orange; font-weight: bold")
}


function iniciarBatalla() {
    document.getElementById("seccioFormulari").style.display = "none"
    document.getElementById("seccioBatalla").style.display = "block"
    renderHeroi()
    renderHorda()
    actualitzarBotoPocion()
    renderMercat()
}

function renderHorda() {
    const contenidor = document.getElementById("horda-container")
    contenidor.innerHTML = ""

    GestioJoc.monstres.forEach((enemic, index) => {
        const card = document.createElement("div")
        card.className = "enemic " + classeCSS(enemic)
        card.dataset.index = index

        const pct = Math.max(0, Math.round((enemic.vida / enemic.vidaMax) * 100))

        card.innerHTML = `
            <div class="enemic-titol">${enemic.titol}${enemic.nom}</div>
            <div class="enemic-stats">
                ${enemic.atac} &nbsp; ${enemic.defensa}
            </div>
            <div class="barra-contenidor">
                <div class="barra-vida" style="width:${pct}%"></div>
            </div>
            <div class="enemic-vida">${enemic.vida} / ${enemic.vidaMax}</div>
        `
        contenidor.appendChild(card)
    })
}

function renderHeroi() {
    if (!heroi) return

    const pct = Math.max(0, Math.round((heroi.vida / heroi.vidaMax) * 100))

    document.getElementById("heroiNom").textContent = `${heroi.titol}: ${heroi.nom}`
    document.getElementById("heroiVida").textContent = `${heroi.vida} / ${heroi.vidaMax}`
    document.getElementById("heroiAtac").textContent = `Atac: ${heroi.atac}`
    document.getElementById("heroiDefensa").textContent = `Defensa: ${heroi.defensa}`
    document.getElementById("heroiOr").textContent = `Or: ${heroi.or}`
    document.getElementById("heroiBarraVida").style.width = pct + "%"

    const manaEl = document.getElementById("heroiMana")
    if (heroi.titol === "Mag") {
        manaEl.textContent = `✦ Mana: ${heroi.mana}`
        manaEl.style.display = "block"
    } else {
        manaEl.style.display = "none"
    }

    const panellHeroi = document.getElementById("panellHeroi")
    if (heroi.vida < heroi.vidaMax * 0.3) {
        panellHeroi.classList.add("perill")
    } else {
        panellHeroi.classList.remove("perill")
    }
}

function resoldreTorn() {
    const objectiu = GestioJoc.trobarObjectiuFeble()
    if (!objectiu) return

    console.log(`%c${heroi.nom} ataca a ${objectiu.nom}!`, "color: PaleGreen; font-weight: bold")
    heroi.atacar(objectiu)

    if (objectiu.vida <= 0) {
        console.log(`%c${objectiu.nom} ha mort!`, "color: red; font-weight: bold")
    }

    if (!GestioJoc.comprovarVictoria()) {
        const atacant = GestioJoc.primerEnemicViu()
        if (atacant && heroi.vida > 0) {
            console.log(`%c${atacant.nom} contraataca!`, "color: tomato; font-weight: bold")
            atacant.atacar(heroi)
        }
    }

    console.log("─".repeat(60))
}

function classeCSS(enemic) {
    if (enemic.vida <= 0) return "mort"
    if (enemic.vida < 20) return "critica"
    return "viva"
}

function mostrarMissatgeFinal(text, tipus) {
    const overlay = document.getElementById("overlayFinal")
    const msg = document.getElementById("missatgeFinal")
    overlay.style.display = "flex"
    msg.textContent = text
    msg.className = "missatge-final " + tipus
}

function actualitzarBotoPocion() {
    const btn = document.getElementById("btnPocion")
    btn.disabled = (pocions <= 0)
    btn.textContent = `Beure Poció (${pocions})`
}

function renderMercat() {
    const items = [
        { nom: "Poció de vida", efecte: "+20 de vida", preu: 50 },
        { nom: "Espasa màgica", efecte: "+15 d'atac", preu: 80 }
    ]

    const mercat = document.getElementById("mercat")
    mercat.innerHTML = ""

    items.forEach(item => {
        const targeta = document.createElement("div")

        const titol = document.createElement("h4")
        titol.textContent = item.nom

        const efecte = document.createElement("p")
        efecte.textContent = item.efecte

        const boto = document.createElement("button")
        boto.textContent = `Comprar (${item.preu} or)`

        targeta.appendChild(titol)
        targeta.appendChild(efecte)
        targeta.appendChild(boto)
        mercat.appendChild(targeta)

        boto.addEventListener("click", () => comprar(item, targeta))
    })
}

function comprar(item, targeta) {
    if (heroi.or < item.preu) {
        afegirRegistre("No tens prou or!", "vermell")
        return
    }

    heroi.or -= item.preu
    targeta.remove()

    const botoInventari = document.createElement("button")
    botoInventari.textContent = item.nom
    document.getElementById("inventari-heroi").appendChild(botoInventari)
    botoInventari.addEventListener("click", () => utilitzar(item, botoInventari))

    renderHeroi()

    const barra = document.getElementById("heroiBarraVida")
    barra.style.backgroundColor = "gold"
    setTimeout(() => barra.style.backgroundColor = "", 800)

    afegirRegistre(`Has comprat: ${item.nom}`, "blau")
}

function utilitzar(item, botoInventari) {
    heroi.vida += 20
    botoInventari.remove()
    renderHeroi()
    const barra = document.getElementById("heroiBarraVida")
    barra.style.backgroundColor = "gold"
    setTimeout(() => barra.style.backgroundColor = "", 800)
    afegirRegistre(`Has utilitzat: ${item.nom} (+20 HP)`, "verd")
}

function afegirRegistre(missatge, tipus) {
    const registre = document.getElementById("registre-combat")
    registre.innerHTML = `<p class="registre-${tipus}">${missatge}</p>` + registre.innerHTML
}


document.getElementById("cambiarApariencia").addEventListener("click", function () {
    let nuevaVentana = window.open("", "", "width=500,height=200,left=100,top=200")

    nuevaVentana.document.write(`
        <!DOCTYPE html>
        <html>
        <head><title>Popup</title></head>
        <body>
        <h1>Configuración de apariencia</h1>
        <div id="overlay">
            <div id="modal">
                <div class="field">
                    <label>Color de fondo</label>
                    <input type="color" id="pick-bg" value="#ffffff"/>
                </div>
                <div class="field">
                    <label>Color de texto</label>
                    <input type="color" id="pick-fg" value="#000000"/>
                </div>
                <div class="actions">
                    <button onclick="guardar()">Guardar</button>
                    <button onclick="cerrar()">Cancelar</button>
                </div>
            </div>
        </div>
        <script>
            function guardar() {
                const bg = document.getElementById("pick-bg").value;
                const fg = document.getElementById("pick-fg").value;
                window.opener.document.body.style.backgroundColor = bg;
                window.opener.document.body.style.color = fg;
                window.opener.document.cookie = "bg=" + bg + "; max-age=86400; path=/";
                window.opener.document.cookie = "fg=" + fg + "; max-age=86400; path=/";
            }
            function cerrar() { window.close(); }
        <\/script>
        </body>
        </html>
    `)
    nuevaVentana.document.close()
})

function getCookie(nombre) {
    let cookies = document.cookie.split("; ")
    for (let c of cookies) {
        let [key, value] = c.split("=")
        if (key === nombre) return value
    }
    return null
}

window.onload = function () {
    const bg = getCookie("bg")
    const fg = getCookie("fg")
    if (bg) document.body.style.backgroundColor = bg
    if (fg) document.body.style.color = fg
}