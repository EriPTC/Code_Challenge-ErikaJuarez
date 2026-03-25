// funcion para comparar objetos
let deepComp = function(src, trg) {

    // primero revisa si tienen la misma cantidad de propiedades
    let retVal = Object.keys(src).length === Object.keys(trg).length;

    if (retVal) {
        for (property in src) {

            // revisa si son del mismo tipo
            if (typeof(src[property]) === typeof(trg[property])) {

                // si es objeto, vuelve a comparar (recursivo)
                if (typeof(src[property]) === 'object') {
                    retVal = deepComp(src[property], trg[property]);
                } else {
                    // si no es objeto, compara normal
                    retVal = src[property] === trg[property];
                }

            } else {
                retVal = false;
            }

            // si algo falla, se detiene
            if (!retVal) break;
        }
    }

    return retVal;
};