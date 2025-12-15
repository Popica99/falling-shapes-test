class FallingShapesGame {
  constructor() {
    //HTML elements
    this.container = document.getElementById("canvas-container");
    this.shapeCountLabel = document.getElementById("shapeCount");
    this.shapeAreaLabel = document.getElementById("shapeArea");
    this.spawnRateText = document.getElementById("spawnRateText");
    this.gravityText = document.getElementById("gravityText");

    //Pixi app
    this.app = new PIXI.Application({
      width: this.container.clientWidth,
      height: this.container.clientHeight,
      backgroundColor: 0x222222,
      antialias: true,
    });

    this.container.appendChild(this.app.view);

    const mask = new PIXI.Graphics();
    mask.beginFill(0xffffff);
    mask.drawRect(0, 0, this.app.renderer.width, this.app.renderer.height);
    mask.endFill();
    this.app.stage.mask = mask;
    this.app.stage.addChild(mask);

    this.shapes = [];
    this.factory = new ShapeFactory(this.app);

    // setari
    this.gravity = 500; // px/s^2
    this.spawnRate = 1; // shapes / second
    this.spawnAccumulator = 0;

    this.setupInput();

    this.setupControls();

    this.app.ticker.add(this.update, this);
  }

  setupInput() {
    this.app.stage.eventMode = "static";
    this.app.stage.hitArea = new PIXI.Rectangle(
      0,
      0,
      this.app.renderer.width,
      this.app.renderer.height
    );

    this.app.stage.on("pointerdown", (event) => {
      const pos = event.getLocalPosition(this.app.stage);
      const shape = this.factory.createRandomShapeAt(pos.x, pos.y);
      this.shapes.push(shape);
    });
  }

  setupControls() {
    const spawnMinus = document.getElementById("spawnMinus");
    const spawnPlus = document.getElementById("spawnPlus");
    const gravityMinus = document.getElementById("gravityMinus");
    const gravityPlus = document.getElementById("gravityPlus");

    spawnMinus.addEventListener("click", () => {
      this.spawnRate = Math.max(0, this.spawnRate - 0.5);
      this.spawnRateText.textContent = this.spawnRate.toFixed(1);
    });

    spawnPlus.addEventListener("click", () => {
      this.spawnRate = Math.min(10, this.spawnRate + 0.5);
      this.spawnRateText.textContent = this.spawnRate.toFixed(1);
    });

    gravityMinus.addEventListener("click", () => {
      this.gravity = Math.max(50, this.gravity - 50);
      this.gravityText.textContent = this.gravity.toFixed(0);
    });

    gravityPlus.addEventListener("click", () => {
      this.gravity = Math.min(2000, this.gravity + 50);
      this.gravityText.textContent = this.gravity.toFixed(0);
    });

    this.spawnRateText.textContent = this.spawnRate.toFixed(1);
    this.gravityText.textContent = this.gravity.toFixed(0);
  }

  update() {
    const dt = this.app.ticker.deltaMS / 1000; //secunde

    if (this.spawnRate > 0) {
      this.spawnAccumulator += dt;
      const interval = 1 / this.spawnRate;
      while (this.spawnAccumulator >= interval) {
        this.spawnAccumulator -= interval;
        const shape = this.factory.createRandomShapeAbove(
          this.app.renderer.width
        );
        this.shapes.push(shape);
      }
    }

    //update la toate formele
    for (const s of this.shapes) {
      s.update(dt, this.gravity);
    }

    //șterg formele care au ieșit pe jos sau au fost click-uite
    this.shapes = this.shapes.filter((s) => {
      const shouldStay = !s.markedForRemoval && !s.isBelowBottom(this.app.renderer.height);
      if (!shouldStay) {
        s.destroy();
      }
      return shouldStay;
    });

    //counters
    let count = 0;
    let area = 0;
    for (const s of this.shapes) {
      if (s.isInsideVertically(this.app.renderer.height)) {
        count++;
        area += s.getArea();
      }
    }

    this.shapeCountLabel.textContent = count.toString();
    this.shapeAreaLabel.textContent = area.toFixed(0);
  }
}