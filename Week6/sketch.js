/* DM3008 Generative Art, Mervell 2026
 * Week 6 - Autonomous Agents
 * Boids
 */

let flock;

function setup() {
  createCanvas(512, 512); // *** change artwork size here

  background(255, 230, 245); // *** change background colour here

  // Add an initial set of boids into the system.
  flock = new Flock();
  for (let i = 0; i < 100; i++) {
    let b = new Boid(random(width), random(height));
    flock.addBoid(b);
  }
}

function draw() {
  flock.run();

  // Instructions Text
  // *** comment to remove
  //textSize(16);
  //textStyle(NORMAL);
  //text("Click anywhere for lines to follow mouse.", 50, 50);
  //text("Press 's' for separation.", 50, 70);
  //text("Press 'a' for alignment.", 50, 90);
  //text("Press 'c' for cohesion.", 50, 110);
  //text("Press any other key to clear effects.", 50, 130);
}

///////////////////////////////////////////////////////////////////
// Flock Object
// Manages the array of all the boids.
///////////////////////////////////////////////////////////////////

function Flock() {
  // Initialises an array for all the boids.
  this.boids = [];
}

Flock.prototype.run = function () {
  // Passing the entire list of boids to each boid individually.
  for (let i = 0; i < this.boids.length; i++) {
    //Calls boid's run method and gives it to the entire flock 
    this.boids[i].run(this.boids);
  }
};

//Appends provided boid b to the flock's array
Flock.prototype.addBoid = function (b) {
  this.boids.push(b);
};

///////////////////////////////////////////////////////////////////
// Boid Class
// Manages all methods and properties of the boids.
///////////////////////////////////////////////////////////////////

// Create main properties of boid.
function Boid(x, y) { //A boid constructor 
  this.acceleration = createVector(0, 0); // Creates a 2D vector to represent acceleration and set the starting acceleration for the boid to zero.
  this.velocity = createVector(random(-1, 1), random(-1, 1)); //Gives the boid a random starting velocity between -1 to 1. This determines its initial direction and movement. 
  this.position = createVector(x, y); //Sets the boid's starting position using the created coordinates. 
  this.r = 1.0; // Sets the size for drawing or collision-related calculations??
  this.maxSpeed = 1; // Limits how fast the boid can move. 
  this.maxForce = 0.1; // Limits how strongly the boid can change direction or velocity.
}

// Run all other boid methods.
Boid.prototype.run = function (boids) {  
  this.flock(boids); //calculates flocking forces using all other boids. See details below.
  this.update(); //applies acceleration to velocity and velocity to position. See details below.
  this.borders(); //makes the boid wrap around or return from screen edges. See details below.
  this.render(); //draws the boid on the canvas. See details below.
};

// Applies all forces for extra effects.
Boid.prototype.applyForce = function (force) {
  this.acceleration.add(force);
};

// Accumulates a new acceleration each time based on 4 rules.
Boid.prototype.flock = function (boids) {
  let sep = this.separate(boids); // Separation
  let ali = this.align(boids); // Alignment
  let coh = this.cohesion(boids); // Cohesion
  let fol = this.mouse(boids); // Follow Mouse

  // Arbitrarily weight these forces.
  sep.mult(1.0);
  ali.mult(1.0);
  coh.mult(1.0);
  // Specially weighted (<1) so lines subtly follow the mouse and do not immediately race to the mouse position.
  fol.mult(0.4);

  // Add the force vectors to acceleration based on conditions.
  if (key == "s") this.applyForce(sep);
  else if (key == "a") this.applyForce(ali);
  else if (key == "c") this.applyForce(coh);
  else;
  this.applyForce(fol);
};

// Update location.
Boid.prototype.update = function () {
  this.velocity.add(this.acceleration); //changes the vector by adding the supplied acceleration velocity 
  this.velocity.limit(this.maxSpeed); //limits velocity to maxSpeed
  this.position.add(this.velocity); //moves the boid by adding velocity to its position

  // For aesthetic effect only. Draws extra lines when momentum changes.
  push();
  stroke(20, 200, 250); // *** change line colour here
  strokeWeight(0.2); // *** change line weight here
  line( //line (x1, y1, x2, y2) draws a line between 2 points 
    this.acceleration.x * 70 + this.position.x,
    this.acceleration.y * 70 + this.position.y,
    this.position.x, 
    this.position.y
  );
  pop();

  // Reset acceleration to 0 each cycle. Happens each frame so forces are not accidentally carried forward. 
  this.acceleration.mult(0);
};

// Calculates and applies a steering force towards a target.
Boid.prototype.seek = function (target) {
  // A vector pointing from the location to the target.
  let desired = p5.Vector.sub(target, this.position);

  // Normalize desired and scale to maximum speed.
  desired.normalize();
  desired.mult(this.maxSpeed);

  // Steering = Desired minus Velocity.
  let steer = p5.Vector.sub(desired, this.velocity);

  // Limit to maximum steering force.
  steer.limit(this.maxForce);
  return steer;
};

// Displays boids to canvas.
Boid.prototype.render = function () {
  let theta = this.velocity.heading() + PI / 2; //returns velocity direction in radians
  fill(0);
  stroke(0);
  push();
  translate(this.position.x, this.position.y);
  rotate(theta);
  pop();
};

// Checks borders to exit and continue from opposite side.
Boid.prototype.borders = function () {
  if (this.position.x < -this.r)          //the boid has moved completely left of the canvas 
    this.position.x = width + this.r;     //It reappears right of the canvas
  if (this.position.y < -this.r)          //the boid has moved completely above the canvas
    this.position.y = height + this.r;    //It reappears below the canvas 
  if (this.position.x > width + this.r)   //the boid has moved completely past the right edge 
    this.position.x = -this.r;            //It reappears left of the  canvas 
  if (this.position.y > height + this.r)  //the boid has moved completely below the canvas 
    this.position.y = -this.r;            //It reappears just above the canvas
};

///////////////////////////////////////////////////////////////////
// Rules of Flocking
///////////////////////////////////////////////////////////////////

// Separation - calculates a force that moves the boid away from nearby flock members
// Checks for nearby boids and steers away.
Boid.prototype.separate = function (boids) {
  let desiredSeparation = 100; //minimum preferred distance, measured in canvas pixels 

  let steer = createVector(0, 0); //store the direction the boid should turn                                      
  let count = 0; //records how many nearby boids are found 

  // For every boid in the system, check if it's too close.
  for (let i = 0; i < boids.length; i++) { //boids.length is the number of boids in the flock array 
    let d = p5.Vector.dist(this.position, boids[i].position); //calculates the straight-line distance between two vectors

    if (d > 0 && d < desiredSeparation) { 
      // Calculate vector pointing away from neighbor
      let diff = p5.Vector.sub(this.position, boids[i].position); //creates a vector pointing from the neighbour toward this boid 
      diff.normalize(); //converts that vector to a unit vector preserving only its direction
      steer.add(diff); //adds the direction away from this neighbour to the steering result
      count++; //increases the neighbour count 
    }
  }

  if (count > 0) {
    stroke(0, 0, 255); // *** change line colour here
    strokeWeight(0.1);
    line(
      steer.x + this.position.x,
      steer.y + this.position.y,
      this.position.x,
      this.position.y
    );
    steer.div(count);
  }

  if (steer.mag() > 0) { //gets the length of the steering vector
    // Implement Reynolds: Steering = Desired - Velocity
    steer.normalize();  
    steer.mult(this.maxSpeed); //gives it the boid's maximum target speed
    steer.sub(this.velocity); //produces a steering force by substracting the current velocity
    steer.limit(this.maxForce); 
  }

  return steer;
};

// Alignment - calculates a force that makes the boid match the movement direction of nearby boids
// For every nearby boid in the system, calculate the average velocity.
Boid.prototype.align = function (boids) {
  let neighbordist = 50;  //sets a neighborhood radius of 50 pixels

  let sum = createVector(0, 0);
  let count = 0;

  for (let i = 0; i < boids.length; i++) {
    let d = p5.Vector.dist(this.position, boids[i].position);
    if (d > 0 && d < neighbordist) { //exclude the boid itself and include only boids less than 50 pixels away
      sum.add(boids[i].velocity); //represents the combined directions and speeds of nearby boids
      count++;
    }
  }

  if (count > 0) {
    sum.div(count); //divides the combined velocity by count, producing the average velocity
    sum.normalize(); 
    sum.mult(this.maxSpeed);
    let steer = p5.Vector.sub(sum, this.velocity);
    steer.limit(this.maxForce);
    return steer;
  } else {
    return createVector(0, 0);
  }
};

// Cohesion
// For the average location (i.e. center) of all nearby boids, calculate steering vector towards that location.
Boid.prototype.cohesion = function (boids) {
  let neighbordist = 50;

  let sum = createVector(0, 0);
  let count = 0;
  for (let i = 0; i < boids.length; i++) {
    let d = p5.Vector.dist(this.position, boids[i].position);
    if (d > 0 && d < neighbordist) {
      sum.add(boids[i].position);
      count++;
    }
  }

  if (count > 0) {
    sum.div(count);
    return this.seek(sum); // Steer towards the location.
  } else {
    return createVector(0, 0);
  }
};

// Follow Mouse
// Steers all boids to mouse position when mouse is pressed.
Boid.prototype.mouse = function (boids) {
  if (mouseIsPressed) return this.seek(createVector(mouseX, mouseY));
  else return createVector(0, 0);
};
