class CircleShape extends Shape {
  constructor(app, x, y, color, radius) {
    super(app, x, y, color);
    this.radius = radius;
    this.draw();
  }

  draw() {
    this.graphics.clear();
    this.graphics.beginFill(this.color);
    this.graphics.drawCircle(0, 0, this.radius);
    this.graphics.endFill();
  }

  getArea() {
    return Math.PI * this.radius * this.radius;
  }

  getBoundingRadius() {
    return this.radius;
  }
}