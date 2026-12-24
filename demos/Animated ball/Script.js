const c1 = document.getElementById("c1");
c1.width = 640;
c1.height = 640;
const ctx = c1.getContext("2d");

const ball = {
    x: 100,
    y: 250,
    radius: 15,
    velocityX: 4,
    velocityY: 3,
    colour: "yellow"
};

const box = {
    left: 20,
    top: 140,
    right: 20 + 600,
    bottom: 140 + 360
};

function animate() {
    ctx.clearRect(0, 0, c1.width, c1.height);
    ctx.fillStyle = "red";
    ctx.fillRect(20, 140, 600, 360);
    ctx.strokeStyle = "blue";
    ctx.strokeRect(18, 138, 604, 364);
    ctx.clearRect(200, 200, 240, 240);

    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = ball.colour;
    ctx.fill();
    ctx.closePath();
    ball.x += ball.velocityX;
    ball.y += ball.velocityY;

    if (ball.x + ball.radius > box.right || ball.x - ball.radius < box.left) {
    ball.velocityX = -ball.velocityX;
    }
    if (ball.y + ball.radius > box.bottom || ball.y - ball.radius < box.top) {
    ball.velocityY = -ball.velocityY;
    }

    requestAnimationFrame(animate);
}

animate();