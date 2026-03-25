// constructor anterior
function Image(title, artist, date) {
    this.title = title;
    this.artist = artist;
    this.date = date;
}

let images = {
    list: [],


    // verifica si ya existe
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

    
    // agrega una imagen si no está repetida
    add: function(title, artist, date) {
        if (!this.contains(title)) {
            this.list.push(new Image(title, artist, date));
        }
    },

    show: function() {
        for (image of this.list) {
            console.log(`${image.title} (${image.artist}, ${image.date})`);
        }
    },

    clear: function() {
        this.list = [];
    }
};

