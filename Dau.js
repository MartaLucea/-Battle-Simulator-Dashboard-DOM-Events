export class Dau{
    constructor(){
        if (new.target == Dau){
            throw new Error ( "No es pot instanciar una classe abstracte")
        }
    }
    static tirar(cares){
        return Math.floor(Math.random()*cares) + 1
    }
}
