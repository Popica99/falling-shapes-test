class Shape {
  constructor(app, x, y, color) {
    this.app = app;
    this.graphics = new PIXI.Graphics(); //formele vor fi desenate printr-un obiect Pixi.Graphics
    this.graphics.x = x; //coordonata x a unui shape
    this.graphics.y = y; //coordonata y a unui shape
    this.color = color; // culoarea shape-ului
    this.vy = 0; // viteza de cadere
    this.markedForRemoval = false; //pentru a sterge shape-ul

    // pentru click pe formă
    this.graphics.eventMode = "static"; // pentru a putea aavea evenimente de click
    this.graphics.cursor = "pointer"; // pt a schimba cursorul in mana cand e pe un shape
    this.graphics.on("pointerdown", (event) => { //creez evenimentul pe click
      event.stopPropagation(); // opresc sa se ajunga la stage pt a nu crea alt shape
      this.markedForRemoval = true; // elimin shape-ul pe care dau click
    });

    this.app.stage.addChild(this.graphics); //adaug shape-ul pe ecran
  }

  draw() { // metoda ce va fi implementata in clasele ce mostenesc aceasta clasa
  }

  update(dt, gravity) { // implementarea gravitatiei asupra shape-urilor
    this.vy += gravity * dt;
    this.graphics.y += this.vy * dt;
  }

  getArea() { // metoda ce va fi implementata in clasele ce mostenesc aceasta clasa
    return 0;
  }

  getBoundingRadius() { // metoda ce va fi implementata in clasele ce mostenesc aceasta clasa
    return 0;
  }

  isBelowBottom(canvasHeight) { // verific daca foram a iesit de tot din zona vizibila
    return this.graphics.y - this.getBoundingRadius() > canvasHeight + 20;
  }

  isInsideVertically(canvasHeight) {
    // folosit pentru counter-ul "shapes being displayed in rectangle"
    return (
      this.graphics.y + this.getBoundingRadius() >= 0 &&
      this.graphics.y - this.getBoundingRadius() <= canvasHeight
    );
  }

  destroy() { // sterg shape-ul din scena si eliberez memoria
    this.app.stage.removeChild(this.graphics);
    this.graphics.destroy();
  }
}