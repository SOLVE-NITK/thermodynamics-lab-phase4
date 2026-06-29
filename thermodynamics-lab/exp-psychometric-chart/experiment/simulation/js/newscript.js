var canvas, context, imageObj;

window.onload = function () {
  canvas = document.getElementById("simscreen");
  if (!canvas) {
    console.error("Canvas element not found!");
    return;
  }

  context = canvas.getContext("2d");
  context.setLineDash([22, 8]);

  imageObj = new Image();
  imageObj.src = "images/graph2.png";
  imageObj.onload = function () {
    context.drawImage(imageObj, 30, 60);
  };
};

// <!-- } -->
//variables
var x = 700;
var y_start = 700;
var y_end = 701;
var z_start = -700;
var z_end = -700;
const time = 0;
var x11 = 625;
var y11_start = 660;
var y11_end = 701;
var x0 = 580;
var y0_start = 700;
var y0_end = 701;
var lW = 3;

//Time Intervals
var d0 = 0,
  d01 = 0,
  d011 = 0,
  d1 = 0,
  d2 = 0,
  d3 = 0,
  d32 = 0,
  d4 = 0,
  d5 = 0,
  d6 = 0,
  d7 = 0,
  d72 = 0,
  d8 = 0,
  d9 = 0,
  d10 = 0,
  d11 = 0,
  d112 = 0,
  d12 = 0;
function check1() {
  clearAllIntervals();
  draw1();
  function draw1() {
    context.beginPath();
    context.lineWidth = lW;
    context.setLineDash([22, 8]);
    context.arc(700, 700, 4, 0, 2 * Math.PI, false);
    context.fill();
    context.moveTo(y_start, x);
    context.lineTo(y_end, x);
    context.strokeStyle = "navy";
    context.stroke();
    y_end += 1;
    if (y_end <= 1420) {
      d1 = setTimeout(draw1, time);
    } else {
      clearIntervals(d1);
    }
  }

  draw2();

  function draw2() {
    context.beginPath();
    context.lineWidth = 5;
    context.moveTo(x, y_start);
    context.lineTo(x, y_end);
    context.strokeStyle = "green";
    context.stroke();
    y_end += 1;
    if (y_end <= 945) {
      d2 = setTimeout(draw2, time);
    } else {
      clearIntervals(d2);
    }
  }

  draw31();

  function draw31() {
    context.beginPath();
    context.lineWidth = lW;
    context.strokeStyle = "#87CEEB";
    // context.moveTo(-z_start, x);
    // context.lineTo(-z_end, x);
    context.moveTo(700, 700);
    context.lineTo(625, 660);
    context.stroke();
    z_end += 1;
    if (z_end <= -580) {
      d3 = setTimeout(draw31, time);
    } else {
      clearIntervals(d3);
    }
  }

  draw32();

  function draw32() {
    context.beginPath();
    context.lineWidth = lW;
    context.strokeStyle = "#FF8C00";
    context.moveTo(-z_start, x);
    context.lineTo(580, x);
    // context.moveTo(700, 700);
    // context.lineTo(625, 660);
    context.stroke();
    z_end += 1;
    if (z_end <= -580) {
      d32 = setTimeout(draw32, time);
    } else {
      clearIntervals(d32);
    }
  }

  draw4();

  function draw4() {
    context.beginPath();
    context.lineWidth = 5;
    context.strokeStyle = "black";
    context.moveTo(x11, y11_start);
    context.lineTo(x11, y11_end);
    context.strokeStyle = "#87CEEB";
    context.stroke();
    y11_end += 1;
    if (y11_end <= 945) {
      d4 = setTimeout(draw4, time);
    } else {
      clearIntervals(d4);
    }
  }

  draw0();
  function draw0() {
    context.beginPath();
    context.lineWidth = 5;
    context.moveTo(x0, y0_start);
    context.lineTo(x0, y0_end);
    context.strokeStyle = "#FF8C00";
    context.stroke();
    y0_end += 1;
    if (y0_end <= 945) {
      d0 = setTimeout(draw0, time);
    } else {
      clearIntervals(d0);
    }
  }

  if (document.getElementById("radio1").checked) {
    document.getElementById("check1").style.visibility = "visible";
    document.getElementById("check3").style.visibility = "hidden";
    document.getElementById("check2").style.visibility = "hidden";
  } else {
    document.getElementById("check3").style.visibility = "hidden";
  }

  document.getElementById("p1").innerHTML =
    'Dry bulb temperature = <span style="color: green;">Green Line</span> ';

  document.getElementById("p2").innerHTML =
    'Humidity ratio = <span style="color: navy;">Navy Blue Line</span> ';

  document.getElementById("p3").innerHTML =
    'Relative Humidity = <span style="color: red;">Red Line</span> ';

  document.getElementById("p22").innerHTML =
    'Wet bulb temperature = <span style="color: dodgerblue;">Light Blue Line</span> ';

  document.getElementById("p4").innerHTML =
    'Enthalpy = <span style="color: black;">Black Line</span> ';

  document.getElementById("p11").innerHTML =
    'Dew point temperature = <span style="color: orange;">Orange Line</span> ';

  document.getElementById("p33").innerHTML = "Relative Humidity = 70%"; // No color needed here
}

// //variables
var x1 = 894;
var y1_start = 892;
var y1_end = 892;
var xg = 892;
var yg_start = 894.85;
var yg_end = 894.85;
var z1_start = -890;
var z1_end = -890;
var x12 = 550;
var y12_start = 720;
var y12_end = 725;
var x01 = 175;
var y01_start = 890;
var y01_end = 890;

function check2() {
  clearAllIntervals();
  draw1();
  function draw1() {
    context.beginPath();
    context.lineWidth = lW;
    context.setLineDash([22, 8]);
    context.arc(892, 894.85, 4, 0, 2 * Math.PI, false);
    context.fill();
    context.moveTo(y1_start, x1);
    context.lineTo(y1_end, x1);
    context.strokeStyle = "navy";
    context.stroke();
    y1_end += 1;
    if (y1_end <= 1420) {
      d5 = setTimeout(draw1, time);
    } else {
      clearIntervals(d5);
    }
  }
  draw2();
  function draw2() {
    context.beginPath();
    context.lineWidth = 5;
    context.moveTo(xg, yg_start);
    context.lineTo(xg, yg_end);
    context.strokeStyle = "green";
    context.stroke();
    yg_end += 0.25;
    if (yg_end <= 945) {
      d6 = setTimeout(draw2, time);
    } else {
      clearIntervals(d6);
    }
  }
  draw31();
  function draw31() {
    context.beginPath();
    context.lineWidth = lW;
    context.strokeStyle = "#FF8C00";
    context.moveTo(-z1_start, x1);
    context.lineTo(x01, x1);
    // context.moveTo(900, 900);
    // context.lineTo(550, 720);
    context.stroke();
    z1_end += 1;
    if (z1_end <= -x01) {
      d7 = setTimeout(draw31, time);
    } else {
      clearIntervals(d7);
    }
  }

  draw32();
  function draw32() {
    context.beginPath();
    context.lineWidth = lW;
    context.strokeStyle = "#87CEEB";
    // context.moveTo(-z1_start,x1);
    // context.lineTo(-z1_end, x1);
    context.moveTo(892, 895.88);
    context.lineTo(550, 720);
    context.stroke();
    z1_end += 1;
    if (z1_end <= -130) {
      d72 = setTimeout(draw32, time);
    } else {
      clearIntervals(d72);
    }
  }

  draw21();
  function draw21() {
    context.beginPath();
    context.lineWidth = 5;
    context.moveTo(x12, y12_start);
    context.lineTo(x12, y12_end);
    context.strokeStyle = "#87CEEB";
    context.stroke();
    y12_end += 1;
    if (y12_end <= 945) {
      d8 = setTimeout(draw21, time);
    } else {
      clearIntervals(d8);
    }
  }

  draw01();
  function draw01() {
    context.beginPath();
    context.lineWidth = 5;
    context.moveTo(x01, y01_start);
    context.lineTo(x01, y01_end);
    context.strokeStyle = "#FF8C00";
    context.stroke();
    y01_end += 0.25;
    if (y01_end <= 945) {
      d01 = setTimeout(draw01, time);
    } else {
      clearIntervals(d01);
    }
  }

  if (document.getElementById("radio2").checked) {
    document.getElementById("check2").style.visibility = "visible";
    document.getElementById("check1").style.visibility = "hidden";
    document.getElementById("check3").style.visibility = "hidden";
  } else {
    document.getElementById("check3").style.visibility = "hidden";
  }

  document.getElementById("p1").innerHTML =
    'Dry bulb temperature = <span style="color: green;">Green Line</span> ';

  document.getElementById("p2").innerHTML =
    'Humidity ratio = <span style="color: navy;">Navy Blue Line</span> ';

  document.getElementById("p3").innerHTML =
    'Relative Humidity = <span style="color: red;">Red Line</span> ';

  document.getElementById("p22").innerHTML =
    'Wet bulb temperature = <span style="color: dodgerblue;">Light Blue Line</span> ';

  document.getElementById("p4").innerHTML =
    'Enthalpy = <span style="color: black;">Black Line</span> ';

  document.getElementById("p11").innerHTML =
    'Dew point temperature = <span style="color: orange;">Orange Line</span> ';

  document.getElementById("p33").innerHTML = "Enthalpy = 34.85 kJ/kg"; // No color change needed here
}

// variables
var x3 = 750;
var y3_start = 750;
var y3_end = 750;
var z3_start = -750;
var z3_end = -750;
var x112 = 609;
var y112_start = 672;
var y112_end = 682;
var x011 = 512;
var y011_start = 750;
var y011_end = 750;

function check3() {
  clearAllIntervals();
  draw1();
  function draw1() {
    context.beginPath();
    context.lineWidth = lW;
    context.setLineDash([22, 8]);
    context.arc(750, 750, 4, 0, 2 * Math.PI, false);
    context.fill();
    context.moveTo(y3_start, x3);
    context.lineTo(y3_end, x3);
    context.strokeStyle = "navy";
    context.stroke();
    y3_end += 1;
    if (y3_end <= 1419) {
      d9 = setTimeout(draw1, time);
    } else {
      clearIntervals(d9);
    }
  }
  draw2();
  function draw2() {
    context.beginPath();
    context.lineWidth = 5;
    context.moveTo(x3, y3_start);
    context.lineTo(x3, y3_end);
    context.strokeStyle = "green";
    context.stroke();
    y3_end += 0.25;
    if (y3_end <= 945) {
      d10 = setTimeout(draw2, time);
    } else {
      clearIntervals(d10);
    }
  }
  draw31();
  function draw31() {
    context.beginPath();
    context.lineWidth = lW;
    context.strokeStyle = "#FF8C00";
    context.moveTo(-z3_start, x3);
    context.lineTo(510, x3);

    context.stroke();
    z3_end += 1;
    if (z3_end <= -510) {
      d11 = setTimeout(draw31, time);
    } else {
      clearIntervals(d7);
    }
  }

  draw32();
  function draw32() {
    context.beginPath();
    context.lineWidth = lW;
    context.strokeStyle = "#87CEEB";
    context.moveTo(748, 751);
    context.lineTo(606, 679);
    context.stroke();
    z1_end += 1;
    if (z1_end <= -130) {
      d72 = setTimeout(draw32, time);
    } else {
      clearIntervals(d72);
    }
  }
  draw211();

  function draw211() {
    context.beginPath();
    context.lineWidth = 6;
    context.moveTo(606, 682);
    context.lineTo(606, y112_end);
    context.strokeStyle = "#87CEEB";
    context.stroke();
    y112_end += 1;
    if (y112_end <= 945) {
      d12 = setTimeout(draw211, time);
    } else {
      clearIntervals(d12);
    }
  }

  draw011();
  function draw011() {
    context.beginPath();
    context.lineWidth = 5;
    context.moveTo(x011, y011_start);
    context.lineTo(x011, y011_end);
    context.strokeStyle = "#FF8C00";
    context.stroke();
    y011_end += 1;
    if (y011_end <= 945) {
      d011 = setTimeout(draw011, time);
    } else {
      clearIntervals(d011);
    }
  }

  if (document.getElementById("radio3").checked) {
    document.getElementById("check1").style.visibility = "hidden";
    document.getElementById("check2").style.visibility = "hidden";
    document.getElementById("check3").style.visibility = "visible";
  } else {
    document.getElementById("check3").style.visibility = "hidden";
  }
  document.getElementById("p1").innerHTML =
    'Dry bulb temperature = <span style="color: green;">Green Line</span> ';
  document.getElementById("p2").innerHTML =
    'Humidity ratio = <span style="color: navy;">Navy Blue Line</span> ';
  document.getElementById("p3").innerHTML =
    'Relative Humidity = <span style="color: red;">Red Line</span> ';
  // document.getElementById("p22").innerHTML =
  //   "Wet bulb temperature = Light Blue Line";
  // document.getElementById("p4").innerHTML = "Enthalpy = Black Line";
  // document.getElementById("p11").innerHTML =
  //   "Dew point temperature = Orange Line";
  // document.getElementById("p33").innerHTML =
  //   "Wet bulb temp = 14.87 <sup>o</sup>C";

  document.getElementById("p22").innerHTML =
    'Wet bulb temperature = <span style="color: dodgerblue;">Light Blue Line</span> ';

  document.getElementById("p4").innerHTML =
    'Enthalpy = <span style="color: black;">Black Line</span> ';

  document.getElementById("p11").innerHTML =
    'Dew point temperature = <span style="color: orange;">Orange Line</span> ';

  document.getElementById("p33").innerHTML =
    "Wet bulb temp = 14.87 <sup>o</sup>C"; // No color change needed here
}

function clearIntervals(idd) {
  clearTimeout(idd);
}

function clearAllIntervals() {
  if (!context) {
    console.error("Context is not defined!");
    return;
  }

  if (!imageObj || !imageObj.complete || imageObj.naturalWidth === 0) {
    console.error("Image is not loaded or is broken:", imageObj?.src);
    return;
  }

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(imageObj, 90, 60);

  // Clear all timeouts
  [
    d0,
    d01,
    d011,
    d1,
    d2,
    d3,
    d32,
    d4,
    d5,
    d6,
    d7,
    d72,
    d8,
    d9,
    d10,
    d11,
    d112,
    d12,
  ].forEach(clearTimeout);

  graph1Reset();
  graph2Reset();
  graph3Reset();
}

function graph1Reset() {
  x = 700;
  y_start = 700;
  y_end = 701;
  z_start = -700;
  z_end = -700;
  x11 = 625;
  y11_start = 660;
  y11_end = 701;
  x0 = 580;
  y0_start = 700;
  y0_end = 701;
}

function graph2Reset() {
  x1 = 893;
  y1_start = 892;
  y1_end = 892;
  xg = 892;
  yg_start = 894.85;
  yg_end = 894.85;
  z1_start = -890;
  z1_end = -890;
  x12 = 550;
  y12_start = 720;
  y12_end = 725;
  x01 = 175;
  y01_start = 890;
  y01_end = 890;
}

function graph3Reset() {
  x3 = 750;
  y3_start = 750;
  y3_end = 751;
  z3_start = -750;
  z3_end = -750;
  x112 = 609;
  y112_start = 672;
  y112_end = 682;
  x011 = 512;
  y011_start = 750;
  y011_end = 750;
}

document.addEventListener("DOMContentLoaded", function () {
  const variableIcon = document.querySelector(".tool-link[href='#variables']");
  const variableSection = document.querySelector(".variables-sections");

  if (variableIcon && variableSection) {
    variableIcon.addEventListener("click", function (event) {
      event.preventDefault(); // Prevent default anchor behavior
      variableSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
});
