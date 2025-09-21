function setup() {
  createCanvas(600, 600);
  noLoop();
  noStroke();
}

function draw() {
  background(255);
  
  let cols = 10;
  let rows = 10;
  let w = width / cols;
  let h = height / rows;

  // Pick a random triangle to be "different"
  let specialCol = int(random(cols));
  let specialRow = int(random(rows));

  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let x = i * w;
      let y = j * h;

      push();
      translate(x + w / 2, y + h / 2); // center of cell

      let size = w * 0.6;
      if (i === specialCol && j === specialRow) {
        // Special triangle: smaller and transparent
        fill(0, 100); // black with alpha (transparency)
        size *= 0.75; // smaller
      } else {
        fill(0); // solid black
      }

      drawTriangle(size);
      pop();
    }
  }
}

function drawTriangle(size) {
  // Upward-pointing triangle centered at (0, 0)
  beginShape();
  vertex(-size / 2, size / 2);
  vertex(0, -size / 2);
  vertex(size / 2, size / 2);
  endShape(CLOSE);
}
