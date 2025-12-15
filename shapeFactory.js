class ShapeFactory {
  constructor(app) {
    this.app = app;
  }

  //pentru generarea deasupra dreptunghiului
  createRandomShapeAbove(canvasWidth) {
    const color = randomColorInt();
    const baseSize = 20 + Math.random() * 25;
    const x = baseSize + Math.random() * (canvasWidth - 2 * baseSize);
    const y = -baseSize; //deasupra dreptunghiului
    const typeIndex = Math.floor(Math.random() * 7);

    switch (typeIndex) {
      case 0:
        return new PolygonShape(this.app, x, y, color, 3, baseSize);
      case 1:
        return new PolygonShape(this.app, x, y, color, 4, baseSize);
      case 2:
        return new PolygonShape(this.app, x, y, color, 5, baseSize);
      case 3:
        return new PolygonShape(this.app, x, y, color, 6, baseSize);
      case 4:
        return new CircleShape(this.app, x, y, color, baseSize);
      case 5:
        return new EllipseShape(this.app, x, y, color, baseSize, baseSize * (0.6 + Math.random() * 0.4));
      case 6:
      default: return new StarShape(this.app, x, y, color, 5, baseSize, baseSize * 0.5);
    }
  }

  //pentru click la o anumită poziție
  createRandomShapeAt(x, y) {
    const color = randomColorInt();
    const baseSize = 20 + Math.random() * 25;
    const r = Math.random();

    if (r < 0.15) return new CircleShape(this.app, x, y, color, baseSize);
    if (r < 0.3)
      return new EllipseShape(this.app, x, y, color, baseSize, baseSize * (0.6 + Math.random() * 0.4));
    if (r < 0.6) {
      const sides = 3 + Math.floor(Math.random() * 4); // 3-6
      return new PolygonShape(this.app, x, y, color, sides, baseSize);
    }
    if (r < 0.85)
      return new StarShape(this.app, x, y, color, 5, baseSize, baseSize * 0.5);

    //formă neregulată
    const points = 6 + Math.floor(Math.random() * 5);
    return new IrregularShape(this.app, x, y, color, points, baseSize);
  }
}