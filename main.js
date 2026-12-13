//main setup 
const canvas = document.getElementById("simCanvas");
const ctx = canvas.getContext("2d");
const statusEl = document.getElementById("status");

//Stars
const stars = [];
for (let i = 0; i < 90; i++)
{
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1
    });
}

//moon crates
const craters = [];
for (let i = 0; i < 7; i++)
{
    craters.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 25 + 15
    });
}
//Buggy
const rover = {x:400, y: 250, angle: 0, speed:0, steer: 0};
const keys = {};

window.addEventListener("keydown", (e) => {
    keys[e.code] = true;
});
window.addEventListener("keyup",(e)=>{
    keys[e.code] = false;
});
//Background
function draw()
{
    ctx.clearRect(0, 0, canvas.width, canvas.height);

//stars
ctx.fillStyle = "White";
for (const s of stars)
{
    ctx.fillRect(s.x, s.y, s.size, s.size);
}

//Crates
ctx.fillStyle = "#374151";
ctx.strokeStyle = "#1f2937";
for(const c of craters)
{
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
}

    //steer
    ctx.save();
    ctx.translate(rover.x, rover.y);
    ctx.rotate(rover.angle);

    ctx.save();
    ctx.translate(16, -15);
    ctx.rotate(rover.steer);
    ctx.fillStyle = "#9ca3af";
    ctx.fillRect(-6, -3, 12, 6);
    ctx.restore();

    ctx.save();
    ctx.translate(16, 15);
    ctx.rotate(rover.steer);
    ctx.fillStyle = "#9ca3af";
    ctx.fillRect(-6, -3, 12, 6);
    ctx.restore();

ctx.fillStyle = "#9ca3af";
ctx.fillRect(-22, -18, 12, 6);
ctx.fillRect(-22, 12, 12, 6);

ctx.fillStyle = "#eab308";
ctx.fillRect(-22, -12, 44, 24);
ctx.fillStyle = "#1d4ed8";
ctx.fillRect(-14, -8, 16, 16);

ctx.restore();
}
function update() 
    {
        if (keys["KeyW"] || keys ["ArrowUp"]) rover.speed = Math.min(rover.speed + 0.15,4);
        else if ( keys["KeyS"] || keys["ArrowDown"]) rover.speed = Math.max(rover.speed -0.15, -2);
        else rover.speed*=0.96;

        if (keys["KeyA"] || keys["ArrowLeft"]) rover.steer = Math.max(rover.steer -0.06, -0.55);
        else if (keys["KeyD"] || keys["ArrowRight"]) rover.steer = Math.min(rover.steer +0.06, 0.55);
        else rover.steer *=0.85;

        rover.angle += (rover.speed / 45) * rover.steer;
        rover.x +=Math.cos(rover.angle) * rover.speed;
        rover.y +=Math.sin(rover.angle) * rover.speed;

        if(rover.x < 0) rover.x = canvas.width;
        if(rover.x > canvas.width) rover.x = 0;
        if(rover.y < 0) rover.y = canvas.height;
        if(rover.y > canvas.height) rover.y = 0;

        statusEl.innerText = "Speed: " + rover.speed.toFixed(1);
    }
    function loop(){
        update ();
        draw();
        requestAnimationFrame(loop);
    }

    loop();