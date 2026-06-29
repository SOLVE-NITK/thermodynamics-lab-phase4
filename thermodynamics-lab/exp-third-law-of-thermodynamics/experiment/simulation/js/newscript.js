var KE;
var Na;
var R;
var temp = 0;
var temps = 0;
var input = 0;
var prev = temps;
var p = false;

R = 8.314;
Na = (6.022 * 10) ^ 23;

var k = 1;
var ball = [];
var ballCount = 70;
var dx = 2 + temps;
var dy = -2 + temps;
for (var i = 0; i < ballCount; i++) {
  ball[i] = {
    x: 0,
    y: 0,
    dx: 2 + temps,
    dy: -2,
    color:
      "rgba(" +
      Math.ceil(Math.random() * 256) +
      "," +
      Math.ceil(Math.random() * 256) +
      "," +
      Math.ceil(Math.random() * 256) +
      "," +
      Math.ceil(Math.random() * 256) +
      ")",
  };
}

var ballRadius = 20;
var canvas;
var ctx;
var x;
var y;
var simstatus = 0;

function start() {
  if (!$.fn.spinner || $("#r2spinner").length === 0) return;

  try {
    temp_val($("#r2spinner").spinner("value"));
  } catch (e) {
    return;
  }

  canvas = document.getElementById("simscreen");
  if (!canvas) return;

  ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.canvas.width = 550;
  ctx.canvas.height = 400;
  x = canvas.height - 20;
  y = canvas.width / 2;

  draw();
}

function draw() {
  if (!ctx || !ball || !Array.isArray(ball)) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (var i = 0; i < ballCount; i++) {
    if (!ball[i]) continue;

    if (k === 1) {
      ball[i].x = 400;
      ball[i].y = 50;
    }

    ctx.beginPath();
    ctx.arc(ball[i].x, ball[i].y, ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = ball[i].color || "black"; // Default color if undefined
    ctx.fill();
    ctx.closePath();
  }

  speed(temp);
  move();
}

function move() {
  if (temp == 0 || simstatus == 0) {
    for (var i = 0; i < ballCount; i++) {
      ball[i].x = ball[i].x;
      ball[i].y = ball[i].y;
    }
  } else {
    for (var i = 0; i < ballCount; i++) {
      if (ball[i].x + ball[i].dx > 530 || ball[i].x + ball[i].dx < 20) {
        ball[i].dx = -ball[i].dx + Math.random();
      } else {
        ball[i].x = ball[i].x + ball[i].dx + Math.random();
      }
      if (ball[i].y + ball[i].dy > 380 || ball[i].y + ball[i].dy < 20) {
        ball[i].dy = -ball[i].dy + Math.random();
      } else {
        ball[i].y = ball[i].y + ball[i].dy + Math.random();
      }
      k = 0;
    }
  }
}

function speed(input) {
  temps = -2 - input / 65; //*500;
  // console.log("temps="+temps);
  if (temps != prev) {
    for (var i = 0; i < ballCount; i++) {
      ball[i].dx = temps; //ball[i].x+ball[i].dx;
      ball[i].dy = temps; //ball[i].y+ball[i].dy;
      //k=0;
    }
  }
  prev = temps;
}

function rebound() {
  // console.log("hi??"+ball[0].dy);
  for (var i = 0; i < ballCount; i++) {
    if (ball[i].x + ball[i].dx > 530 || ball[i].x + ball[i].dx < 20) {
      // console.log("hi");
      ball[i].dx = -ball[i].dx + Math.random();
      //ball[i].x=-ball[i].x;
    }
    if (ball[i].y + ball[i].dy > 380 || ball[i].y + ball[i].dy < 20) {
      // console.log("hi");
      ball[i].dy = -ball[i].dy + Math.random();
      //ball[i].y=-ball[i].y;
    }
  }
}

drawInterval = setInterval(draw, 10);
draw();

function simstate() {
  const helpButton = document.getElementById("helpbutton"); // Select the Help button
  if (simstatus == 0) {
    simstatus = 1;
    document.getElementById("playpausebutton").src = "images/bluepausedull.svg";
    document.querySelector(".playPause").textContent = "Pause";
    // k=0;
    $("#r2spinner").spinner("disable");
    $("#r2slider").slider("disable");
    if (temp === 0 && p === true) {
      document.getElementById("p6").innerHTML =
        "Entropy of the system, S=0<br>";
      document.getElementById("p7").innerHTML =
        "(The substance is a perfect crystal.)";
    }
  } else if (simstatus == 1) {
    simstatus = 0;
    document.getElementById("playpausebutton").src = "images/blueplaydull.svg";
    document.querySelector(".playPause").textContent = "Play";
    $("#r2spinner").spinner("enable");
    $("#r2slider").slider("enable");
    document.getElementById("p6").innerHTML = "";
    document.getElementById("p7").innerHTML = "";
    p = true;
  }
  // Ensure the canvas and temperature display remain visible
  document.getElementById("simscreen").style.display = "block";
  document.getElementById("p1").style.display = "block";
  document.getElementById("helpbuttons").style.display = "none";
  document.getElementById("content").style.display = "none";

  // Enable the Help button when simstate is triggered
  if (helpButton) {
    helpButton.style.pointerEvents = "auto"; // Allow clicking again
    helpButton.style.opacity = "1"; // Restore full opacity
    helpButton.classList.remove("disabled"); // Remove the disabled class
  }
}

function temp_val(input) {
  temp = input;
  //console.log(temp)
  document.getElementById("p1").innerHTML = "Temperature : " + temp + " K";
}

function kinetic_val(input) {
  KE = (3 * R * input) / (2 * Na);
  //document.getElementById("p2").innerHTML="Kinetic Energy : "+KE+" J";
}

function tf_val() {
  document.getElementById("p6").innerHTML = "";
}

function varinit() {
  varchange();
  //Variable r2 slider and number input types
  $("#r2slider").slider("value", 0);
  $("#r2spinner").spinner("value", 0);

  tf_val();
}

function varchange() {
  // Variable r1 slider and number input types

  $("#r2slider").slider({ max: 273, min: 0, step: 1 }); // slider initialisation : jQuery widget
  $("#r2spinner").spinner({ max: 273, min: 0, step: 1 }); // number initialisation : jQuery widget

  $("#r2slider").on("slide", function (e, ui) {
    $("#r2spinner").spinner("value", ui.value);
    temp_val(ui.value);
    kinetic_val(ui.value);
    speed(ui.value);
  });

  $("#r2spinner").on("spin", function (e, ui) {
    $("#r2slider").slider("value", ui.value);
    temp_val(ui.value);
    kinetic_val(ui.value);
    speed(ui.value);
  });

  $("#r2spinner").on("change", function () {
    varchange();
  });

  temp_val($("#r2spinner").spinner("value"));
  kinetic_val($("#r2spinner").spinner("value"));
  speed($("#r2spinner").spinner("value"));

  varupdate();
}
function varupdate() {
  $("#r2slider").slider("value", $("#r2spinner").spinner("value")); //updating slider location with change in spinner(debug)
}

window.onload = function () {
  // Ensure #content remains hidden on refresh
  document.getElementById("content").style.display = "none";
  setTimeout(function () {
    canvas = document.getElementById("simscreen");
    if (!canvas) return;

    ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (typeof varinit === "function") varinit();
    if (typeof start === "function") start();
    if (typeof simstate === "function") simstate();

    drawInterval = setInterval(draw, 10);
  }, 100);
};

// Update the help function to call showContent
function help() {
  let canvas = document.getElementById("simscreen");
  let tempElement = document.getElementById("p1");
  let helpButtons = document.getElementById("helpbuttons");
  let helpButton = document.getElementById("helpbutton");
  let instructionsTab = document.getElementById("instructionsBtn");

  if (canvas && tempElement && helpButtons && helpButton) {
    // Hide elements
    canvas.style.display = "none";
    tempElement.style.display = "none";
    helpButtons.style.display = "grid";

    document.getElementById("p6").innerHTML = "";
    document.getElementById("p7").innerHTML = "";

    // Disable the Help button
    // helpButton.style.pointerEvents = "none";
    // helpButton.style.opacity = "0.5";
    // helpButton.classList.add("disabled");

    // Show Instructions tab content by default
    if (instructionsTab) {
      showContent(instructionsTab);
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".btns");
  const displayText = document.getElementById("displayText");

  const contentMapping = {
    instructions: `After the screen loads, click on the "Pause" button. The
      temperature slider will be enabled. Change the temperature to the
      desired value. Press "Play". The velocity of the spheres, which
      represent atoms, changes with the temperature. To understand the
      effects of the Third Law Of Thermodynamics, change the temperature
      to 0 K and press "Play".`,
    statement: `The third law of thermodynamics states that the entropy of a
      perfect crystal at a temperature of zero Kelvin (absolute zero) is
      equal to zero.`,
    formulae: `The entropy of a system can be expressed by the following
      equation:<br />
      S – S<sub>0</sub> = 𝑘<sub>B</sub> ln𝛀<br />
      Where,<br />
      S is the entropy of the system.<br />
      S<sub>0</sub> is the initial entropy.<br />
      𝑘<sub>B</sub> is the Boltzmann constant (𝑘<sub>B</sub> =
      1.38×10<sup>−23</sup> JK<sup>−1</sup>).<br />
      𝛀 is the number of microstates consistent with the macroscopic
      configuration.<br /><br />
      For a perfect crystal that has exactly one unique ground state, 𝛀
      = 1.<br />
      Therefore,<br />
      S – S<sub>0</sub> = 𝑘<sub>B</sub> ln(1) = 0 <br />
      If the initial entropy of the system is selected as zero, <br />
      S – 0 = 0 ⇒ S = 0<br />
      Thus, the entropy of a perfect crystal at absolute zero
      temperature is zero.`,
  };

  // Define the function globally so help() can access it
  window.showContent = function (tab) {
    tabs.forEach((t) => {
      t.classList.remove("active");
      t.style.borderColor = ""; // Reset border color
      t.style.backgroundColor = ""; // Reset background color
    });

    tab.classList.add("active");
    tab.style.borderColor = "#1c8a8a"; // Change border color
    tab.style.backgroundColor = "#1c8a8a"; // Change background color

    const tabId = tab.id.replace("Btn", "").toLowerCase();

    if (contentMapping[tabId]) {
      displayText.innerHTML = contentMapping[tabId];
      const contentDiv = document.getElementById("content");
      contentDiv.style.display = "block"; // Show content

      // Adjust position based on the selected tab
      if (tabId === "formulae") {
        contentDiv.style.top = "57%";
      } else {
        contentDiv.style.top = "30%";
      }
    }
  };

  // Add click event to each tab
  tabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      showContent(this);
    });
  });

  // Show "Instructions" by default
  showContent(document.getElementById("instructionsBtn"));
});
