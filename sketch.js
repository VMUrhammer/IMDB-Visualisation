// Variable to hold our remote SQL database API endpoint
let server = "https://tdb01.ruc.dk/tdb-api/?q=";
let personParticles = [];
let posterParticles = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  imageMode(CENTER);
  textAlign(CENTER);
  
  // Asynchronous ETL: Ingest popular entities from the relational database
  loadJSON(
    server + "SELECT name, image, popularity FROM person WHERE popularity > 99;",
    gotdata
  );
  
  // Asynchronous ETL: Relational JOIN query fetching multi-table mappings
  loadJSON(
    server + "SELECT name, poster, title, year FROM person NATURAL JOIN casting NATURAL JOIN movie WHERE pid IN ('nm3154303','nm5896355','nm0050959','nm0000129','nm0000206') AND poster IS NOT NULL;",
    gotPosterdata
  );
}

function gotdata(rows) {
  for (let i = 0; i < rows.length; i++) {
    personParticles[i] = new personParticle(
      loadImage(rows[i].image),
      rows[i].name,
      rows[i].popularity
    );
  }
}

function gotPosterdata(rows) {
  for (let i = 0; i < rows.length; i++) {
    posterParticles[i] = new posterParticle(
      loadImage(rows[i].poster),
      rows[i].title,
      rows[i].year,
      rows[i].name
    );
  }
}

class personParticle {
  constructor(personImg, name, popularity) {
    this.x = random(0, width);
    this.y = random(0, height);
    this.r = 80;
    this.xSpeed = random(-1.4, 2);
    this.ySpeed = random(-2, 2);
    this.personImg = personImg;
    this.namePerson = name;
    this.popularity = popularity;
    this.isHovered = false;
  }

  createParticle() {
    image(this.personImg, this.x, this.y, this.r, this.r * 1.4);
  }

  moveParticle() {
    if (this.x < 0 || this.x > width) this.xSpeed *= -1;
    if (this.y < 0 || this.y > height) this.ySpeed *= -1;

    this.x += this.isHovered ? this.xSpeed * 0.5 : this.xSpeed;
    this.y += this.isHovered ? this.ySpeed * 0.5 : this.ySpeed;
  }

  checkPosition() {
    if (
      mouseX > this.x - this.r / 2 &&
      mouseX < this.x + this.r / 2 &&
      mouseY > this.y - (this.r * 1.4) / 2 &&
      mouseY < this.y + (this.r * 1.4) / 2
    ) {
      fill(0, 0, 0, 150);
      noStroke();
      rect(this.x - 60, this.y + 55, 120, 40, 20);
      fill("white");

      text(this.popularity, this.x, this.y + 85);
      text(this.namePerson, this.x, this.y + 73);

      this.isHovered = true;
    } else {
      this.isHovered = false;
    }
  }
}

class posterParticle {
  constructor(posterImg, title, year, name) {
    this.x = random(0, width);
    this.y = random(0, height);
    this.r = 50;
    this.xSpeed = random(-1, 1);
    this.ySpeed = random(-1, 1);
    this.posterImg = posterImg;
    this.name = name;
    this.year = year;
    this.title = title;
    this.isPosterHovered = false;
  }

  createPosterParticle() {
    image(this.posterImg, this.x, this.y, this.r, this.r * 1.4);
  }

  movePosterParticle() {
    if (this.x < 0 || this.x > width) this.xSpeed *= -1;
    if (this.y < 0 || this.y > height) this.ySpeed *= -1;

    this.x += this.isPosterHovered ? this.xSpeed * 0.5 : this.xSpeed;
    this.y += this.isPosterHovered ? this.ySpeed * 0.5 : this.ySpeed;
  }

  checkPosterPosition() {
    if (
      mouseX > this.x - this.r / 2 &&
      mouseX < this.x + this.r / 2 &&
      mouseY > this.y - (this.r * 1.4) / 2 &&
      mouseY < this.y + (this.r * 1.4) / 2
    ) {
      fill(0, 0, 0, 150);
      noStroke();
      rect(this.x - 60, this.y + 33, 120, 40, 20);

      fill("white");
      text(this.title, this.x, this.y + 50);
      text(this.year, this.x, this.y + 63);

      this.isPosterHovered = true;
    } else {
      this.isPosterHovered = false;
    }
  }

  joinParticles(personParticles) {
    for (let person of personParticles) {
      if (this.name === person.namePerson) {
        if (this.isPosterHovered || person.isHovered) {
          stroke("green");
          strokeWeight(2);
        } else {
          stroke(100, 50); // Translucent gray line for idle states
          strokeWeight(1);
        }
        line(this.x, this.y, person.x, person.y);
      }
    }
  }
}

function draw() {
  background(232, 209, 132);
  textFont("Scope One", 11);

  for (let i = 0; i < personParticles.length; i++) {
    personParticles[i].moveParticle();
    personParticles[i].createParticle();
    personParticles[i].checkPosition();
  }

  for (let i = 0; i < posterParticles.length; i++) {
    posterParticles[i].movePosterParticle();
    posterParticles[i].createPosterParticle();
    posterParticles[i].checkPosterPosition();
    posterParticles[i].joinParticles(personParticles);
  }
}

function keyPressed() {
  if (key === "f") {
    fullscreen(!fullscreen());
  }
}
