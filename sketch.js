let capture;

function setup() {
  createCanvas(windowWidth, windowHeight);
  // 取得攝影機影像
  capture = createCapture(VIDEO);
  // 隱藏預設的 HTML 影像元件，只在畫布上繪製
  capture.hide();
}

function draw() {
  background('#e7c6ff');
  
  // 計算影像顯示的寬高（全螢幕的 60%）
  let vW = width * 0.6;
  let vH = height * 0.6;
  
  // 將影像繪製在視窗正中間
  image(capture, (width - vW) / 2, (height - vH) / 2, vW, vH);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
