/* DM3008 Generative Art, Mervell Tan 2026
 * Week 3 - Modulo
*/

//i=0,s=900,t=1200;function setup(){createCanvas(t,s);noStroke()}function draw(){fill(i++%256,25);quad(i%t,i/3%s,i/4%t,i%s,i/5%t,i/4%s,i/3%t,i/2%s)}


//To change how fast the sketch runs, set the frame rate to your preferred pace.

i=0,    //It is a counter that advances once per draw() call.
        //You also use it to advance the draw faster or slower, without changing the frame rate, 
        //in the following ways e.g. i++, i+=2, or i+=0.5   

s=512,  //The height of the canvas

t=512;  //The width of the canvas

function setup(){       //The setup() function is called once when the program starts. 
                        //It is used to define initial environment properties such as screen size and background color 
                        //and to load media such as images and fonts as the program starts.

    createCanvas(t,s);  //Creates a canvas of width t and height s

    frameRate(50);       //Sets the number of frames to be displayed every second.
    noStroke()          //Disables drawing the stroke (outline) around shapes.
}

function draw(){        //The draw() function continuously executes the lines of code contained inside its block until the program is stopped or noLoop() is called.
    
    fill(               //Affects the colour of the quad drawn. To customise the fill (colour) of the quad, you can change the values of the fill() function.
                
        30,             //The first value is the red component,
        i++%230,        //the second value is the green component,  
        i++%255         //and the third value is the blue component. 
    );    
                        //The values can be between 0 and 255. 
                        //The first value is set to 30, which means that the red component will always be 30.
                        //The second value is set to i++%230, which means that it will cycle through values from 0 to 230 as i increases.
                        //The third value is set to i++%255, which means that it will cycle through values from 0 to 255 as i increases. 
                        

    quad(               //Draws a quadrilateral (a four-sided polygon) to the screen which is also represented as quad(x1, y1, x2, y2, x3, y3, x4, y4). 
        i%t,            //This is the x-coordinate of the first vertex of the quadrilateral, which is calculated using 
                        //i and the modulo operator to wrap around the width of the canvas (t).

        i/10%s,         //This is the y-coordinate of the first vertex of the quadrilateral, which is calculated using 
                        //division of i by 10 and the modulo operator to wrap around the height of the canvas (s).

        i/10%t,         //This is the x-coordinate of the second vertex of the quadrilateral, which is calculated using 
                        //division of i by 10 and the modulo operator to wrap around the width of the canvas (t).   

        i%s,            //This is the y-coordinate of the second vertex of the quadrilateral, which is calculated using 
                        //i and the modulo operator to wrap around the height of the canvas (s).


        i/10*t/4,       //this is the x-coordinate of the third vertex of the quadrilateral, which is calculated using
                        //division of i by 10 and multiplication by t to scale it to a quarter width of the canvas (t).


        i/10*s,         //this is the y-coordinate of the third vertex of the quadrilateral, which is calculated using
                        //division of i by 10 and multiplication by s to scale it to the height of the canvas (s).

        i/3*t,          //this is the x-coordinate of the fourth vertex of the quadrilateral, which is calculated using
                        //division of i by 3 and multiplication by t to scale it to the width of the canvas (t).


        i/2*s           //this is the y-coordinate of the fourth vertex of the quadrilateral, which is calculated using
                        //division of i by 2 and multiplication by s to scale it to the height of the canvas (s).
    
    );
}

//I find the modulo operator applied on counter i to be fascinating as it creates a cyclical pattern of values that can be used to create interesting visual effects in generative art. 
//As I played further with other kinds of mathematical operations such as division and multiplication, I noticed how it forms more complex and evolving patterns can be formed with loops.
