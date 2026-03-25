// se crea un array con la informacion de las pinturas
const pinturas = [
  { titulo: "La Mona Lisa", 
    artista: "Leonardo da Vinci", 
    anio: 1503 },

  { titulo: "La Última Cena", 
    artista: "Leonardo da Vinci", 
    anio: 1495 },

  { titulo: "La Noche Estrellada", 
    artista: "Vincent van Gogh", 
    anio: 1889 },

  { titulo: "El Grito", 
    artista: "Edvard Munch", 
    anio: 1893 },

  { titulo: "Guernica", 
    artista: "Pablo Picasso", 
    anio: 1937 },

  { titulo: "El Beso", 
    artista: "Gustav Klimt", 
    anio: 1907 },

  { titulo: "La Joven de la Perla", 
    artista: "Johannes Vermeer", 
    anio: 1665 },

  { titulo: "El Nacimiento de Venus", 
    artista: "Sandro Botticelli", 
    anio: 1485 },

  { titulo: "Las Meninas", 
    artista: "Diego Velázquez", 
    anio: 1656 },

  { titulo: "La Creación de Adán", 
    artista: "Miguel Ángel", 
    anio: 1512 }
];

// funcion que crea un nuevo objeto
function Imagen(titulo, artista, anio) {
  this.titulo = titulo;
  this.artista = artista;
  this.anio = anio;
}

// funcion que tambien crea un nuevo objeto 
function obtenerImagen(titulo, artista, anio) {
  return {
    titulo,
    artista,
    anio
  };
}

// nuevos arrays
let pinturas1 = [];
let pinturas2 = [];

// se llena pinturas1 usando la primera funcion
pinturas.forEach(pintura => 
  pinturas1.push(new Imagen(pintura.titulo, pintura.artista, pintura.anio))
);

// se llena pinturas2 usando la segunda funcion 
pinturas1.forEach(pintura => 
  pinturas2.push(obtenerImagen(pintura.titulo, pintura.artista, pintura.anio))
);

// se muestran los datos en consola
pinturas2.forEach(pintura => {
  console.log(`${pintura.titulo}`);
  console.log(`(${pintura.artista}, ${pintura.anio})`);
});