// constructor
function Image(title, artist, date) {
    this.title = title;
    this.artist = artist;
    this.date = date;
}

// objeto principal
let images = {
    list: [],

    // revisa si ya existe
    contains: function(title) {
        let retVal = false;
        for (image of this.list) {
            if (image.title === title) {
                retVal = true;
                break;
            }
        }
        return retVal;
    },

    // agrega si no está repetido
    add: function(title, artist, date) {
        if (!this.contains(title)) {
            this.list.push(new Image(title, artist, date));
        }
    },

    // muestra todo
    show: function() {
        for (image of this.list) {
            image.show();
        }
    },

    // limpia la lista
    clear: function() {
        this.list = [];
    }
};

// mostrar una sola imagen
Image.prototype.show = function() {
    console.log(`${this.title} (${this.artist}, ${this.date})`);
};

// editar datos
images.edit = function(title, artist, date) {
    for (image of this.list) {
        if (image.title === title) {
            image.artist = artist;
            image.date = date;
            break;
        }
    }
};

// borrar imagen
images.delete = function(title) {
    for (let i = 0; i < this.list.length; i++) {
        if (this.list[i].title === title) {
            this.list.splice(i, 1);
            break;
        }
    }
};