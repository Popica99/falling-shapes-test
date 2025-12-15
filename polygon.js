class PolygonShape extends Shape {
  constructor(app, x, y, color, sides, radius) {
    super(app, x, y, color);
    this.sides = sides;
    this.radius = radius;
    this.points = []; //retin toate coordonatele varfurilor

    for (let i = 0; i < sides; i++) { // generez varfurile
      const angle = (i / sides) * Math.PI * 2 - Math.PI / 2;
      this.points.push({
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
      });
    }

    this.draw();
  }

  draw() {
    this.graphics.clear();
    this.graphics.beginFill(this.color);

    const flat = [];
    for (const p of this.points) {
      flat.push(p.x, p.y);
    }
    this.graphics.drawPolygon(flat);
    this.graphics.endFill();
  }

  getArea() {
    //aria poligonului regulat
    return (
      (this.sides *
        this.radius *
        this.radius *
        Math.sin((2 * Math.PI) / this.sides)) /
      2
    );
  }

  getBoundingRadius() {
    return this.radius;
  }
}