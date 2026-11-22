/* DM3008 Generative Art, Mervell Tan 2026
 * Week 5 - Randomness & Noise
 * Christmas Tree 
 */

var ledColors;

function setup() {
  createCanvas(512, 512);
  frameRate(1.1);
  stroke(255); 
  noFill();
  ledColors=[color(255, 0, 0),     // red
  color(0, 255, 0),     // green
  color(0, 0, 255),     // blue
  color(255, 0, 255),   // magenta
  color(0, 255, 255),   // cyan
  color(255, 255, 0)    // yellow
];
}

function drawTreeLayer(centerX,topY, halfWidth, layerHeight, dotCount, layerColor) {
  push();
  stroke(layerColor);
  strokeWeight(3);

  for (var i = 0; i < dotCount; i++) {
    var u = random();
    var v = random();

    if (u + v > 1) {
      u = 1 - u;
      v = 1 - v;
    }

    var dotX = centerX + (u - v) * halfWidth;
    var dotY = topY + (u + v) * layerHeight;
    point(dotX, dotY);
  }

  pop();
}

function drawOrnament(x, y, radius, pointWeight) {
  push();
  stroke(random(ledColors));
  strokeWeight(pointWeight);

  for (var i = 0; i < 1500; i++) {
    var angle = random(TWO_PI);             // angle is a random value between 0 and TWO_PI (360 degrees) to create a circular shape
    var distance = sqrt(random()) * radius; // distance is a random value between 0 and the radius of the ornament, multiplied by the square root of a random value to create a more uniform distribution of points within the circle
    point(
      x + cos(angle) * distance,            // x-coordinate of the point gives the horizontal position of the point by adding the x-cooordinate of the center of the ornament to the cosine of the angle multiplied by the distance from the center. 
                                            // This creates a circular shape of points around the center of the ornament in the horizontal direction.
      y + sin(angle) * distance             // y-coordinate of the point gives the vertical position of the point by adding the y-coordinate of the center of the ornament to the sine of the angle multiplied by the distance from the center.
                                            // This creates a circular shape of points around the center of the ornament in the vertical direction.
    );
  }
  pop();
}

function draw() {
  background(20, 80, 150);

  // Draw the tree layers
  drawTreeLayer(275, 360, 150, 100, 1800, color(40, 160, 40));
  drawTreeLayer(275, 280, 120, 100, 1800, color(40, 170, 40));
  drawTreeLayer(275, 200, 90, 100, 1500, color(40, 180, 40));

  //random coloured tree led ornaments
  drawOrnament(250, 250, 13, 2);
  drawOrnament(285, 260, 13, 2);
  drawOrnament(320, 270, 13, 2);

  drawOrnament(230, 330, 13, 2);
  drawOrnament(265, 340, 13, 2);
  drawOrnament(300, 350, 13, 2);  
  drawOrnament(335, 345, 13, 2);

  drawOrnament(225, 410, 13, 2);
  drawOrnament(255, 420, 13, 2);
  drawOrnament(290, 430, 13, 2);
  drawOrnament(330, 425, 13, 2);
  
  //background of random points_1
  for (var i = 0; i < 1000; i++) {
    var x = random(0, width);
    var y = random(0, height);
    point(x, y);
  }

  // background of random points_2
  stroke(255, 255, 255);
  var standardDeviation = 400;
  for (var i = 0; i < 5000; i++) {
    var backDist = randomGaussian(0, standardDeviation);
    var b = createVector(backDist, random(-height, height));
    point(b.x, b.y);
  }

  // moon
  stroke(255, 255, 255);
  translate(width / 5, height / 4);
  for (var i = 0; i < 5000; i++) {
    var cirDist = (max(random(0, 1), random(0, 1)) * width) / 10;
    var angle = random(0, PI * 2);
    var c = createVector(cos(angle), sin(angle));
    c.mult(cirDist);
    point(c.x, c.y);
  }

  // stem of christmas tree
  stroke(80, 15, 15);
  for (var i = 0; i < 8000; i++) {
    var lineX = random(150, 200);
    var lineY = random(330,height); //The coordinates in the random() function are the range of the random points
    push ();
    strokeWeight(2); 
    point(lineX, lineY);
    pop();
  }

  // white snow on the ground
  push();
  stroke(255);
  strokeWeight(3);
  translate(-100, height / 2 + 140);
  var amp = 20;
  for (var i = 0; i < 6000; i++) {
    var waveX = random(0, width);
    var waveY = cos((waveX / width) * PI * 6) * amp;
    waveY += random(-35, 35);
    point(waveX, waveY);
  }
  pop();
  
}
