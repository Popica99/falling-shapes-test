// genereaza o culoare random in formatul dolosit de Pixi.js (0xRRGGBB)
function randomColorInt() {
  const r = Math.floor(Math.random() * 256); //generam un numar intre 0-256
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return (r << 16) + (g << 8) + b;
}