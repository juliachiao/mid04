let seeds = [];
let vinePoints = 100;

function setup() {
  // 將畫布放入指定的容器中
  let cnv = createCanvas(windowWidth * 0.4, windowHeight - 200);
  cnv.parent('canvas-container');

  // 更新後的作業連結
  // 第一周連結：https://juliachiao.github.io/20261234/
  // 第二周連結：https://juliachiao.github.io/00000/
  
  seeds.push(new Seed(width / 2, 0.8, "W1: 基礎繪圖與造型", "https://juliachiao.github.io/20261234/"));
  seeds.push(new Seed(width / 2, 0.6, "W2: 迴圈與重複結構", "https://juliachiao.github.io/00000/"));
  
  // 您可以繼續保留或新增後續周次的預留位置
  seeds.push(new Seed(width / 2, 0.4, "W3: 互動物件開發", "about:blank"));
  seeds.push(new Seed(width / 2, 0.2, "Midterm: 期中報告整合", "about:blank"));
}

function draw() {
  background(13, 27, 42);

  // 1. 使用 Vertex 與 For 迴圈繪製動態藤蔓
  noFill();
  stroke(119, 141, 169, 150);
  strokeWeight(3);
  
  beginShape();
  for (let i = 0; i < vinePoints; i++) {
    // 利用 sin 函數讓藤蔓產生律動感
    let xOffset = sin(frameCount * 0.02 + i * 0.1) * 20;
    let y = map(i, 0, vinePoints, height, 50);
    let x = width / 2 + xOffset;
    vertex(x, y);
    
    // 將座標資訊傳給種子，讓種子跟著藤蔓動
    for (let s of seeds) {
      if (abs(y - s.targetY) < 5) {
        s.updatePos(x, y);
      }
    }
  }
  endShape();

  // 2. 顯示所有種子物件
  for (let s of seeds) {
    s.display();
  }
}

// 3. Class 物件導向：定義周次節點
class Seed {
  constructor(x, yPercent, label, url) {
    this.x = x;
    this.targetY = height * yPercent;
    this.y = this.targetY;
    this.label = label;
    this.url = url;
    this.size = 20;
    this.isHovered = false;
  }

  updatePos(nx, ny) {
    this.x = nx;
    this.y = ny;
  }

  display() {
    // 偵測滑鼠懸停
    let d = dist(mouseX, mouseY, this.x, this.y);
    this.isHovered = d < this.size;

    // 繪製造型 (結合 Vertex 畫出小星形或花朵)
    push();
    translate(this.x, this.y);
    fill(this.isHovered ? "#e0e1dd" : "#778da9");
    noStroke();
    
    // 繪製一個簡單的 Vertex 花朵
    beginShape();
    for (let a = 0; a < TWO_PI; a += PI / 4) {
      let r = this.isHovered ? 15 : 10;
      let x = cos(a) * r;
      let y = sin(a) * r;
      vertex(x, y);
      let x2 = cos(a + PI/8) * (r/2);
      let y2 = sin(a + PI/8) * (r/2);
      vertex(x2, y2);
    }
    endShape(CLOSE);

    // 顯示文字
    if (this.isHovered) {
      textAlign(LEFT);
      fill(255);
      text(this.label, 20, 5);
      cursor(HAND);
    } else {
      cursor(ARROW);
    }
    pop();
  }

  checkClick() {
    let d = dist(mouseX, mouseY, this.x, this.y);
    if (d < this.size) {
      // 關鍵：更新 HTML 裡的 Iframe src
      document.getElementById('portfolio-view').src = this.url;
    }
  }
}

function mousePressed() {
  for (let s of seeds) {
    s.checkClick();
  }
}

function windowResized() {
  resizeCanvas(windowWidth * 0.4, windowHeight - 200);
}