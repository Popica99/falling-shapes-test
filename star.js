class StarShape extends Shape {
  constructor(app, x, y, color, spikes, outerRadius, innerRadius) {
    super(app, x, y, color);
    this.spikes = spikes; //numarul de colturi
    this.outerRadius = outerRadius; //distanta pana la varfurile exterioare
    this.innerRadius = innerRadius; //distanta pana la varfurile itnerioare
    this.points = [];

    const step = Math.PI / spikes;
    for (let i = 0; i < spikes * 2; i++) { //generez punctele stelei
      const r = i % 2 === 0 ? outerRadius : innerRadius; //par-punct exterior, impar-punct interor
      const angle = i * step - Math.PI / 2;
      this.points.push({ //transform perechile {{x,y}, {x, y}, ...} in {x1, y1, x2, y2, ...} pt Pixi 
        x: Math.cos(angle) * r,
        y: Math.sin(angle) * r,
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
    //aproximare ca poligon regulat cu raza exterioară
    const n = this.points.length;
    return (
      (n *
        this.outerRadius *
        this.outerRadius *
        Math.sin((2 * Math.PI) / n)) /
      2
    );
  }

  getBoundingRadius() {
    return this.outerRadius;
  }
}