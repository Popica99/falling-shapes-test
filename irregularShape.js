class IrregularShape extends Shape {
  constructor(app, x, y, color, pointsCount, radius) {
    super(app, x, y, color);
    this.radius = radius;
    this.points = [];

    for (let i = 0; i < pointsCount; i++) { //generez punctele neregulate
      const angle = (i / pointsCount) * Math.PI * 2;
      const r = radius * (0.5 + Math.random() * 0.6);
      this.points.push({x: Math.cos(angle) * r, y: Math.sin(angle) * r,});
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
    //formula shoelace pentru poligon neregulat (aproximare bună)
    let area = 0;
    for (let i = 0, j = this.points.length - 1; i < this.points.length; j = i++) {
      const xi = this.points[i].x;
      const yi = this.points[i].y;
      const xj = this.points[j].x;
      const yj = this.points[j].y;
      area += xj * yi - xi * yj;
    }
    return Math.abs(area / 2);
  }

  getBoundingRadius() {
    return this.radius;
  }
}