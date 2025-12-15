class EllipseShape extends Shape {
  constructor(app, x, y, color, rx, ry) {
    super(app, x, y, color);
    this.rx = rx;
    this.ry = ry;
    this.draw();
  }

  draw() {
    this.graphics.clear();
    this.graphics.beginFill(this.color);
    this.graphics.drawEllipse(0, 0, this.rx, this.ry);
    this.graphics.endFill();
  }

  getArea() {
    return Math.PI * this.rx * this.ry;
  }

  getBoundingRadius() {
    return Math.max(this.rx, this.ry);
  }
}