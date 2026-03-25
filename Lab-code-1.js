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

// Se crea una funcion flecha capturando los datos del array para mostrarlo en consola
pinturas.forEach(pintura => {
  console.log(`Título: ${pintura.titulo}`);
  console.log(`Artista: ${pintura.artista}`);
  console.log(`Año: ${pintura.anio}`);
});