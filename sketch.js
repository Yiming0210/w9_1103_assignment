let x, y, d, xDir, yDir, speed;

        function setup() {
            createCanvas(windowWidth, windowHeight);
            x = width / 2;
            y = height / 2;
            d = 50;
            xDir = 1;
            yDir = 1;
            speed = 3;
        }

        function draw() {
            background(90, 105, 157);
            
            // LOOP - Draw 3 circles
            for (let i = 0; i < 3; i++) {
                fill(242, 193, 58);
                circle(x + i * 30, y, d);
            }
            
            keepInCanvas();
            update();
        }

        function keepInCanvas() {
            if ((x > width) || (x < 0)) {
                xDir = -xDir;
            }
            if ((y > height) || (y < 0)) {
                yDir = -yDir;
            }
        }

        function update() {
            x += xDir * speed;
            y += yDir * speed;
        }

        function windowResized() {
            resizeCanvas(windowWidth, windowHeight);
        }