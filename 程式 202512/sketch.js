let spriteIdleImg;
let spriteWalkImg;
let spriteJumpImg;
let idleFrames = [];
let walkFrames = [];
let jumpFrames = [];

const IDLE_FRAMES = 3;
const WALK_FRAMES = 6;
const IDLE_FRAME_DURATION = 200; // ms
const WALK_FRAME_DURATION = 100; // ms
const JUMP_FRAMES = 9;
const JUMP_FRAME_DURATION = 80;

let posX;
let posY;
let speed = 2.5; // px per frame
let facing = 1; // 1 = right, -1 = left
let vy = 0;
let gravity = 0.5;
let jumpSpeed = -9; // 初速度 (px/frame)
let jumping = false;
let groundY;

function preload() {
  spriteIdleImg = loadImage('1201/1/笑/all 3.png');
  spriteWalkImg = loadImage('1201/1/走/all1.png');
  spriteJumpImg = loadImage('1201/1/搭/all4.png');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  // 初始化位置在畫面中央
  posX = width / 2;
  // 將角色站在畫面垂直中線作為地面（可改）
  groundY = height / 2;
  posY = groundY;

  // 切出 idle 幀
  const idleW = Math.floor(spriteIdleImg.width / IDLE_FRAMES);
  const idleH = spriteIdleImg.height;
  for (let i = 0; i < IDLE_FRAMES; i++) {
    idleFrames.push(spriteIdleImg.get(i * idleW, 0, idleW, idleH));
  }

  // 切出 walk 幀
  const walkW = Math.floor(spriteWalkImg.width / WALK_FRAMES);
  const walkH = spriteWalkImg.height;
  for (let i = 0; i < WALK_FRAMES; i++) {
    walkFrames.push(spriteWalkImg.get(i * walkW, 0, walkW, walkH));
  }

  // 切出 jump 幀
  const jumpW = Math.floor(spriteJumpImg.width / JUMP_FRAMES);
  const jumpH = spriteJumpImg.height;
  for (let i = 0; i < JUMP_FRAMES; i++) {
    jumpFrames.push(spriteJumpImg.get(i * jumpW, 0, jumpW, jumpH));
  }
}

function draw() {
  background('#fffcf2');

  // 判斷按鍵狀態（連續偵測）
  const movingRight = keyIsDown(RIGHT_ARROW);
  const movingLeft = keyIsDown(LEFT_ARROW);

  let currentFrames = idleFrames;
  let frameDuration = IDLE_FRAME_DURATION;

  if (movingRight) {
    facing = 1;
    posX += speed;
    currentFrames = walkFrames;
    frameDuration = WALK_FRAME_DURATION;
  } else if (movingLeft) {
    facing = -1;
    posX -= speed;
    currentFrames = walkFrames;
    frameDuration = WALK_FRAME_DURATION;
  }

  // 跳躍控制：若正在跳躍，套用垂直速度與重力，使用 jumpFrames
  if (jumping) {
    vy += gravity;
    posY += vy;
    currentFrames = jumpFrames;
    frameDuration = JUMP_FRAME_DURATION;

    // 落地檢查
    if (posY >= groundY) {
      posY = groundY;
      vy = 0;
      jumping = false;
    }
  }

  // 防止移出畫面
  posX = constrain(posX, 0, width);

  // 計算幀索引
  const idx = floor((millis() / frameDuration) % currentFrames.length);
  const f = currentFrames[idx];
  const fw = f.width;
  const fh = f.height;

  // 畫出（根據方向翻轉）
  if (facing === 1) {
    image(f, posX - fw / 2, posY - fh / 2);
  } else {
    push();
    translate(posX, posY);
    scale(-1, 1);
    image(f, -fw / 2, -fh / 2);
    pop();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  // 垂直維持置中
  // 更新地面高度並且維持角色站在地面
  groundY = height / 2;
  if (!jumping) posY = groundY;
}

function keyPressed() {
  // 按下上鍵啟動跳躍（僅在未跳躍時）
  if (keyCode === UP_ARROW && !jumping) {
    jumping = true;
    vy = jumpSpeed;
  }
}
