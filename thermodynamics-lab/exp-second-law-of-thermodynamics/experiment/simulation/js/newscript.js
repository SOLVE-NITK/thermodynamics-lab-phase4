// window.onload = function () {
//   canvas = document.getElementById("simscreen");
//   if (!canvas) {
//     console.error("Canvas element not found!");
//     return;
//   }
//   ctx = canvas.getContext("2d");
//   if (!ctx) {
//     console.error("Failed to get 2D context!");
//     return;
//   }
//   canvas.width = 600; // Set a default width
//   canvas.height = 400; // Set a default height
// };

var t1 = 0;
var t2 = 0;
var tf = 0;
var s1 = 0;
var s2 = 0;
var Suniv = 0;
var flagg = true;
var step = 0;
var T1 = 0;
var T2 = 0;
var r1 = false;
var r2 = false;
var r3 = false;
var r4 = false;
var r5 = false;
var r6 = false;
var c1 = 0;
var c2 = 0;

// balls start here
// var KE;
// var Na;
// var R;
var temp = 0;
var temp2 = 0;
var temps = 0;
var temps2 = 0;
var input1 = 0;
var input2 = 0;
var prev = temps;
var prev2 = temps2;
var flag = 0;
// R=8.314;
// Na=6.022*10^23;

var k = 1;
var ball = [];
var ballCount = 10;
var dx = 2 + temps;
var dy = -2 + temps;
for (var i = 0; i < ballCount; i++) {
  ball[i] = { x: 0, y: 0, dx: 2 + temps, dy: -2, color: "navy" };
}
var ballRadius = 10;

var temp2 = 0;
var temps2 = 0;
var input2 = 0;
var prev2 = temps2;

var k2 = 1;
var ball2 = [];
var ballCount2 = 10;
var dx2 = 2 + temps;
var dy2 = -2 + temps;
for (var i = 0; i < ballCount; i++) {
  ball2[i] = { x: 0, y: 0, dx: 2 + temps, dy: -2, color: "red" };
}
var ballRadius2 = 20;

var canvas;
var ctx;
var x;
var y;
var simstatus = 0;

// window.onload = function () {
//   canvas = document.getElementById("simscreen");
//   if (canvas) {
//     ctx = canvas.getContext("2d");
//   } else {
//     console.error("Canvas element not found!");
//   }
// };

// Track if Help button was clicked
var helpClicked = false;

// Track the last hidden button
var lastHiddenButton = null;

function simstateFirst() {
  if (!helpClicked) {
    return; // Exit early if help was clicked
  }
  helpClicked = false;
  let canvasContainer = document.getElementById("canvas-container");
  let canvas = document.getElementById("simscreen");
  let helpButtons = document.getElementById("helpbuttons");

  let content = document.getElementById("content");
  let subsystem1 = document.getElementById("subsystem1");
  let subsystem2 = document.getElementById("subsystem2");
  let commentContainer = document.getElementById("comment-container");

  if (canvasContainer) {
    canvasContainer.style.display = "flex";
    canvasContainer.style.height = "570px";
  }
  if (canvas) {
    canvas.style.display = "flex";
  }
  if (helpButtons) {
    helpButtons.style.display = "none";
  }
  if (content) {
    content.style.display = "none";
  }
  if (subsystem1) {
    subsystem1.style.display = "block";
  }
  if (subsystem2) {
    subsystem2.style.display = "block";
  }
  if (commentContainer) {
    commentContainer.style.display = "flex";
  }

  let playPauseButton = document.getElementById("playpausebutton");
  if (playPauseButton) {
    playPauseButton.style.pointerEvents = "auto";
    playPauseButton.style.opacity = "1";
  }

  // Ensure Addbutton is displayed as block
  let addButton = document.getElementById("Addbutton");
  if (addButton) {
    // addButton.style.display = "block"; // Ensure it's visible as a block
  }

  // Restore the last hidden button (toggle between rpbutton and Addbutton)
  console.log("Restoring last hidden button:", lastHiddenButton);
  let rpbutton = document.getElementById("rpbutton");

  // Check if Addbutton or rpbutton was last hidden and show the respective one
  if (lastHiddenButton === "Addbutton" && addButton) {
    addButton.style.display = "block"; // Show Addbutton if it was last hidden
  } else if (lastHiddenButton === "rpbutton" && rpbutton) {
    rpbutton.style.display = "block"; // Show rpbutton if it was last hidden
  } else {
    // If no last hidden button, ensure both buttons are visible
    if (addButton) addButton.style.display = "block";
    if (rpbutton) rpbutton.style.display = "block";
  }

  // Reset last hidden button tracking for future
  if (rpbutton && rpbutton.style.display !== "none") {
    lastHiddenButton = "rpbutton";
  } else if (addButton && addButton.style.display !== "none") {
    lastHiddenButton = "Addbutton";
  } else {
    lastHiddenButton = null; // Ensure it doesn't remain undefined
  }
}

function help() {
  helpClicked = true;

  let rpbutton = document.getElementById("rpbutton");
  let addButton = document.getElementById("Addbutton");

  // Store the last visible button before hiding them
  if (rpbutton && rpbutton.style.display !== "none") {
    lastHiddenButton = "rpbutton";
  } else if (addButton && addButton.style.display !== "none") {
    lastHiddenButton = "Addbutton";
  }

  addButton.style.display = "none"; // Hide Addbutton when help is clicked
  rpbutton.style.display = "none"; // Hide rpbutton when help is clicked

  console.log("Help clicked. Last hidden button:", lastHiddenButton);

  let canvasContainer = document.getElementById("canvas-container");
  let canvas = document.getElementById("simscreen");
  let canvas1 = document.getElementById("simscreen1");

  let helpButtons = document.getElementById("helpbuttons");
  let helpButton = document.getElementById("helpbutton");
  let instructionsTab0 = document.getElementById("instructionsBtn0");
  let commentContainer = document.getElementById("comment-container");
  let subsystem1 = document.getElementById("subsystem1");
  let subsystem2 = document.getElementById("subsystem2");
  let variableSections = document.querySelector(".variables-sections");
  let variableIcon = document.getElementById("variablesIcon");

  if (canvasContainer) {
    canvasContainer.style.height = "420px";
  }

  if (canvas && helpButtons && helpButton) {
    canvas.style.display = "none";
    canvas1.style.display = "none";
    helpButtons.style.display = "grid";

    helpButton.style.pointerEvents = "none";
    helpButton.style.opacity = "0.5";
    helpButton.classList.add("disabled");

    if (commentContainer) commentContainer.style.display = "none";
    if (subsystem1) subsystem1.style.display = "none";
    if (subsystem2) subsystem2.style.display = "none";

    if (variableSections) {
      variableSections.style.pointerEvents = "none";
      variableSections.style.opacity = "0.5";
    }

    if (variableIcon) {
      variableIcon.style.opacity = "0.5";
    }

    if (instructionsTab0) {
      showContent(instructionsTab0);
    }
  }

  let playPauseButton = document.getElementById("playpausebutton");
  if (playPauseButton) {
    playPauseButton.style.pointerEvents = "none";
    playPauseButton.style.opacity = "0.5";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".btns");
  const displayText = document.getElementById("displayText");
  const contentDiv = document.getElementById("content");

  const contentMapping = {
    instructions0: `Aim of the experiment:<br>To show that ▲S<sub>universe</sub> is always >= 0.`,
    instructions: `Subsystem 1 and 2 comprise a composite system in an adiabatic enclosure. When the partition is
removed, the two fluids mix.<br><br>
			▲S<sub>1</sub> = Entropy change of Fluid_1 (fluid in subsystem 1) after mixing<br><br>
			▲S<sub>2</sub> = Entropy change of Fluid_2 (fluid in subsystem 2) after mixing<br><br>
                ▲S<sub>universe</sub> = Entropy change of universe/isolated system after mixing<br><br>
                c<sub>1</sub> = Specific heat of fluid in subsystem 1<br><br>
                c<sub>2</sub> = Specific heat of fluid in subsystem 2<br><br>
                m<sub>1</sub> = Mass of fluid in subsystem 1 = 1 kg<br><br>
                m<sub>2</sub> = Mass of fluid in subsystem 2 = 1 kg<br><br>
                T<sub>1</sub> = Temperature of fluid in subsystem 1<br><br>
                T<sub>2</sub> = Temperature of fluid in subsystem 2<br><br>
                t<sub>f</sub> = After mixing, final temperature of fluids at equilibrium<br><br>`,
    formulae: `t<sub>f</sub> = (m<sub>1</sub>c<sub>1</sub>T<sub>1</sub>+m<sub>2</sub>c<sub>2</sub>T<sub>2</sub>)/(m<sub>1</sub>c<sub>1</sub>+m<sub>2</sub>c<sub>2</sub>)<br><br>
                ▲S<sub>1</sub> = m<sub>1</sub>c<sub>1</sub> ln((t<sub>f</sub>+273)/(T<sub>1</sub>+273))<br><br>
                ▲S<sub>2</sub> = m<sub>2</sub>c<sub>2</sub> ln((t<sub>f</sub>+273)/(T<sub>2</sub>+273))<br><br>
			▲S<sub>universe</sub> = ▲S<sub>1</sub> + ▲S<sub>2</sub><br>`,
  };

  window.showContent = function (tab) {
    tabs.forEach((t) => {
      t.classList.remove("active");
      t.style.borderColor = "";
      t.style.backgroundColor = "";
    });

    tab.classList.add("active");
    tab.style.borderColor = "#1c8a8a";
    tab.style.backgroundColor = "#1c8a8a";

    const tabId = tab.id.replace("Btn", "").toLowerCase();

    if (contentMapping[tabId]) {
      displayText.innerHTML = contentMapping[tabId];
      contentDiv.style.display = "grid";

      if (tabId === "instructions0") {
        contentDiv.style.top = "25%";
        contentDiv.style.height = "auto";
        contentDiv.classList.remove("scrollable");
      }

      if (tabId === "instructions") {
        contentDiv.style.top = "57%";
        contentDiv.style.height = "330px"; // Fixed height for lengthy content
        contentDiv.classList.add("scrollable"); // Add grey scrollbar
      }
      // else if (tabId === "statement") {
      //   contentDiv.style.top = "43%";
      //   contentDiv.style.height = "250px"; // Fixed height for lengthy content
      //   contentDiv.classList.add("scrollable"); // Add grey scrollbar
      // }
      else if (tabId === "formulae") {
        contentDiv.style.top = "40%";
        contentDiv.style.height = "auto";
        contentDiv.classList.remove("scrollable");
      }
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      showContent(this);
    });
  });

  // Show "Instructions" by default
  showContent(document.getElementById("instructionsBtn"));
});

document.addEventListener("DOMContentLoaded", function () {
  // Ensure content is hidden initially
  document.getElementById("content").style.display = "none";
});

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

function start() {
  //var temp=0;
  //var temps=0;
  // document.getElementById("ps1").innerHTML = " SUBSYSTEM 1  ";
  // document.getElementById("ps2").innerHTML = " SUBSYSTEM 2  ";
  document.getElementById("radio1").checked = true;
  document.getElementById("radio4").checked = true;
  temp_val($("#l1spinner").spinner("value"));
  temp2_val($("#l2spinner").spinner("value"));
  canvas = document.getElementById("simscreen");
  ctx = canvas.getContext("2d");
  ctx.canvas.width = 550;
  ctx.canvas.height = 400;
  x = canvas.height - 20;
  y = canvas.width / 2;
  draw();
}

function draw() {
  if (!ctx) {
    // console.error("Canvas context (ctx) is not initialized.");
    return;
  }

  //console.log(canvas.width,canvas.height);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (flag == 0) {
    ctx.lineWidth = 20;
    ctx.strokeRect(80, 100, 200, 200);
    ctx.strokeRect(280, 100, 200, 200);
  } else {
    ctx.strokeRect(80, 100, 400, 200);
  }

  for (var i = 0; i < ballCount; i++) {
    if (k === 1) {
      ball[i].x = 280;
      ball[i].y = 100;
      ball2[i].x = 480;
      ball2[i].y = 100;
    }
    ctx.beginPath();
    ctx.arc(ball[i].x, ball[i].y, ballRadius, 0, Math.PI * 2);
    // ctx.arc(ball2[i].x,ball2[i].y,ballRadius,0,Math.PI*2);
    ctx.fillStyle = ball[i].color;
    // ctx.fillStyle=ball2[i].color;
    ctx.fill();
    ctx.closePath();

    ctx.beginPath();
    // ctx.arc(ball[i].x,ball[i].y,ballRadius,0,Math.PI*2);
    ctx.arc(ball2[i].x, ball2[i].y, ballRadius, 0, Math.PI * 2);
    // ctx.fillStyle=ball[i].color;
    ctx.fillStyle = ball2[i].color;
    ctx.fill();
    ctx.closePath();

    if (simstatus === 1) {
      T1 = temp + 273;
      T2 = temp2 + 273;

      if (document.getElementById("radio1").checked == true) {
        r1 = true;
      } else {
        r1 = false;
      }
      if (document.getElementById("radio2").checked == true) {
        r2 = true;
      } else {
        r2 = false;
      }
      if (document.getElementById("radio3").checked == true) {
        r3 = true;
      } else {
        r3 = false;
      }
      if (document.getElementById("radio4").checked == true) {
        r4 = true;
      } else {
        r4 = false;
      }
      if (document.getElementById("radio5").checked == true) {
        r5 = true;
      } else {
        r5 = false;
      }
      if (document.getElementById("radio6").checked == true) {
        r6 = true;
      } else {
        r6 = false;
      }

      if (r1 == true) {
        if (temp == 200) {
          c1 = 4.5;
        } else if (temp == 205) {
          c1 = 4.53;
        } else {
          c1 = 4.56;
        }
      }

      if (r2 == true) {
        if (temp == 200) {
          c1 = 1.026;
        } else if (temp == 205) {
          c1 = 1.027;
        } else {
          c1 = 1.028;
        }
      }

      if (r3 == true) {
        if (temp == 200) {
          c1 = 2.459;
        } else if (temp == 205) {
          c1 = 2.479;
        } else {
          c1 = 2.498;
        }
      }

      if (r4 == true) {
        if (temp == 200) {
          c2 = 4.5;
        } else if (temp == 205) {
          c2 = 4.53;
        } else {
          c2 = 4.56;
        }
      }

      if (r5 == true) {
        if (temp == 200) {
          c2 = 1.026;
        } else if (temp == 205) {
          c2 = 1.027;
        } else {
          c2 = 1.028;
        }
      }

      if (r6 == true) {
        if (temp == 200) {
          c2 = 2.459;
        } else if (temp == 205) {
          c2 = 2.479;
        } else {
          c2 = 2.498;
        }
      }

      tf = (c1 * T1 + c2 * T2) / (c1 + c2) - 273;

      if (document.getElementById("radio1").checked == true && temp == 200) {
        s1 = 4.5 * Math.log((tf + 273) / (temp + 273));
      }
      if (document.getElementById("radio1").checked == true && temp == 205) {
        s1 = 4.53 * Math.log((tf + 273) / (temp + 273));
      }
      if (document.getElementById("radio1").checked == true && temp == 210) {
        s1 = 4.56 * Math.log((tf + 273) / (temp + 273));
      }

      if (document.getElementById("radio2").checked == true && temp == 200) {
        s1 = 1.026 * Math.log((tf + 273) / (temp + 273));
      }
      if (document.getElementById("radio2").checked == true && temp == 205) {
        s1 = 1.027 * Math.log((tf + 273) / (temp + 273));
      }
      if (document.getElementById("radio2").checked == true && temp == 210) {
        s1 = 1.028 * Math.log((tf + 273) / (temp + 273));
      }

      if (document.getElementById("radio3").checked == true && temp == 200) {
        s1 = 2.459 * Math.log((tf + 273) / (temp + 273));
      }
      if (document.getElementById("radio3").checked == true && temp == 205) {
        s1 = 2.479 * Math.log((tf + 273) / (temp + 273));
      }
      if (document.getElementById("radio3").checked == true && temp == 210) {
        s1 = 2.498 * Math.log((tf + 273) / (temp + 273));
      }

      if (document.getElementById("radio4").checked == true && temp == 200) {
        s2 = 4.5 * Math.log((tf + 273) / (temp2 + 273));
      }
      if (document.getElementById("radio4").checked == true && temp == 205) {
        s2 = 4.53 * Math.log((tf + 273) / (temp2 + 273));
      }
      if (document.getElementById("radio4").checked == true && temp == 210) {
        s2 = 4.56 * Math.log((tf + 273) / (temp2 + 273));
      }

      if (document.getElementById("radio5").checked == true && temp == 200) {
        s2 = 1.026 * Math.log((tf + 273) / (temp2 + 273));
      }
      if (document.getElementById("radio5").checked == true && temp == 205) {
        s2 = 1.027 * Math.log((tf + 273) / (temp2 + 273));
      }
      if (document.getElementById("radio5").checked == true && temp == 210) {
        s2 = 1.028 * Math.log((tf + 273) / (temp2 + 273));
      }

      if (document.getElementById("radio6").checked == true && temp == 200) {
        s2 = 2.459 * Math.log((tf + 273) / (temp2 + 273));
      }
      if (document.getElementById("radio6").checked == true && temp == 205) {
        s2 = 2.479 * Math.log((tf + 273) / (temp2 + 273));
      }
      if (document.getElementById("radio6").checked == true && temp == 210) {
        s2 = 2.498 * Math.log((tf + 273) / (temp2 + 273));
      }

      Suniv = s1 + s2;

      document.getElementById("p1").innerHTML =
        "Initial temp of subsystem 1 (T<sub>1</sub>) : " + temp + " °C";
      document.getElementById("p2").innerHTML =
        "Initial temp of subsystem 2 (T<sub>2</sub>) : " + temp2 + " °C";
      document.getElementById("p3").innerHTML = "   ";
      document.getElementById("p4").innerHTML = "   ";
      document.getElementById("p5").innerHTML = "   ";
      document.getElementById("p6").innerHTML = "   ";
    } else {
      step = 0;
    }
  }
  // console.log(ball[0].x,ball[0].y)
  // console.log(temp);
  speed(temp, temp2);
  // console.log(ball[0].dx,ball[0].dy)
  //rebound();
  if (flag == 0) {
    move();
  } else {
    move2();
  }
  // rebound();
}

function move() {
  if (temp == 0 || simstatus == 0) {
    for (var i = 0; i < ballCount; i++) {
      ball[i].x = ball[i].x;
      ball[i].y = ball[i].y;
      // ball2[i].x=ball2[i].x;
      // ball2[i].y=ball2[i].y;
    }
  } else {
    for (var i = 0; i < ballCount; i++) {
      if (ball[i].x + ball[i].dx >= 280 || ball[i].x + ball[i].dx <= 80) {
        ball[i].dx = -ball[i].dx + Math.random();
      } else {
        ball[i].x = ball[i].x + ball[i].dx + Math.random();
      }
      if (ball[i].y + ball[i].dy >= 300 || ball[i].y + ball[i].dy <= 100) {
        ball[i].dy = -ball[i].dy + Math.random();
      } else {
        ball[i].y = ball[i].y + ball[i].dy + Math.random();
      }

      k = 0;
    }
  }

  if (temp2 == 0 || simstatus == 0) {
    for (var i = 0; i < ballCount; i++) {
      ball2[i].x = ball2[i].x;
      ball2[i].y = ball2[i].y;
    }
  } else {
    for (var i = 0; i < ballCount; i++) {
      if (ball2[i].x + ball2[i].dx <= 280 || ball2[i].x + ball2[i].dx >= 480) {
        ball2[i].dx = -ball2[i].dx + Math.random();
      } else {
        ball2[i].x = ball2[i].x + ball2[i].dx + Math.random();
      }
      if (ball2[i].y + ball2[i].dy >= 300 || ball2[i].y + ball2[i].dy <= 100) {
        ball2[i].dy = -ball2[i].dy + Math.random();
      } else {
        ball2[i].y = ball2[i].y + ball2[i].dy + Math.random();
      }
      k2 = 0;
    }
  }
}

function move2() {
  document.getElementById("p3").innerHTML =
    "Final temp of mixed fluid (t<sub>f</sub>) : " + tf.toFixed(1) + " °C";
  document.getElementById("p4").innerHTML =
    "▲S<sub>1</sub> : " + s1.toFixed(5) + " kJ/kgK";
  document.getElementById("p5").innerHTML =
    "▲S<sub>2</sub> : " + s2.toFixed(5) + " kJ/kgK";
  document.getElementById("p6").innerHTML =
    "▲S<sub>universe</sub> : " + Suniv.toFixed(5) + " kJ/kgK";
  document.getElementById("ps1").innerHTML = "  ";
  document.getElementById("ps2").innerHTML = "  ";
  flag = 1;

  if (temp == 0 || simstatus == 0) {
    for (var i = 0; i < ballCount; i++) {
      ball[i].x = ball[i].x;
      ball[i].y = ball[i].y;
    }
  } else {
    for (var i = 0; i < ballCount; i++) {
      if (ball[i].x + ball[i].dx <= 80 || ball[i].x + ball[i].dx >= 480) {
        ball[i].dx = -ball[i].dx + Math.random();
      } else {
        ball[i].x = ball[i].x + ball[i].dx + Math.random();
      }
      if (ball[i].y + ball[i].dy >= 300 || ball[i].y + ball[i].dy <= 100) {
        ball[i].dy = -ball[i].dy + Math.random();
      } else {
        ball[i].y = ball[i].y + ball[i].dy + Math.random();
      }
      k = 0;
    }
  }

  if (temp2 == 0 || simstatus == 0) {
    for (var i = 0; i < ballCount; i++) {
      ball2[i].x = ball2[i].x;
      ball2[i].y = ball2[i].y;
    }
  } else {
    for (var i = 0; i < ballCount; i++) {
      if (ball2[i].x + ball2[i].dx <= 80 || ball2[i].x + ball2[i].dx >= 480) {
        ball2[i].dx = -ball2[i].dx + Math.random();
      } else {
        ball2[i].x = ball2[i].x + ball2[i].dx + Math.random();
      }
      if (ball2[i].y + ball2[i].dy >= 300 || ball2[i].y + ball2[i].dy <= 100) {
        ball2[i].dy = -ball2[i].dy + Math.random();
      } else {
        ball2[i].y = ball2[i].y + ball2[i].dy + Math.random();
      }
      k2 = 0;
    }
  }

  // Hide "Remove Partition" and show "Add Partition"
  document.getElementById("rpbutton").style.display = "none";

  let addButton = document.getElementById("Addbutton");

  // Only show "Add Partition" if help has NOT been clicked
  if (!helpClicked && addButton) {
    addButton.style.display = "block"; // Ensure it's displayed as block
  } else {
    // addButton.style.display = "none";
  }
}

function speed(input1, input2) {
  if (input1 == 205) {
    input1 = 280;
  } else if (input1 == 210) {
    input1 = 600;
  } else {
    input1 = 0.5;
  }
  if (input2 == 205) {
    input2 = 280;
  } else if (input2 == 210) {
    input2 = 600;
  } else {
    input2 = 0.5;
  }
  temps = -2 - input1 / 125; //*125;
  temps2 = -2 - input2 / 125;
  // console.log("temps="+temps);
  if (temps != prev) {
    for (var i = 0; i < ballCount; i++) {
      ball[i].dx = temps; //ball[i].x+ball[i].dx;
      ball[i].dy = temps; //ball[i].y+ball[i].dy;
      //k=0;
      // ball2[i].dx=temps2;//ball[i].x+ball[i].dx;
      // ball2[i].dy=temps2
    }
  }
  prev = temps;

  if (temps2 != prev2) {
    for (var i = 0; i < ballCount; i++) {
      // ball[i].dx=temps;//ball[i].x+ball[i].dx;
      // ball[i].dy=temps;//ball[i].y+ball[i].dy;
      //k=0;
      ball2[i].dx = temps2; //ball[i].x+ball[i].dx;
      ball2[i].dy = temps2;
    }
  }
  prev2 = temps2;
  //dx=2+temps;
  //dy=-2+temps;
  // return new_value;
}

function rebound() {
  // console.log("hi??"+ball[0].dy);
  // Math.random() * (max - min) + min;
  var ran = Math.random();
  for (var i = 0; i < ballCount; i++) {
    if (ball[i].x + ball[i].dx >= 280 || ball[i].x + ball[i].dx <= 80) {
      // console.log("hi");
      console.log(Math.random());

      ball[i].dx = -ball[i].dx + ran;
      //ball[i].x=-ball[i].x;
    }
    if (ball[i].y + ball[i].dy >= 300 || ball[i].y + ball[i].dy <= 100) {
      // console.log("hi");
      ball[i].dy = -ball[i].dy + ran;
      //ball[i].y=-ball[i].y;
    }
    if (ball2[i].x + ball2[i].dx >= 280 || ball2[i].x + ball2[i].dx <= 480) {
      // console.log("hi");
      ball2[i].dx = -ball2[i].dx + ran;
      //ball[i].x=-ball[i].x;
    }
    if (ball2[i].y + ball2[i].dy >= 300 || ball2[i].y + ball2[i].dy <= 100) {
      // console.log("hi");
      ball2[i].dy = -ball2[i].dy + ran;
      //ball[i].y=-ball[i].y;
    }
  }
}

setInterval(draw, 10);
draw();

function move3() {
  flag = 0; // Ensure the partition is added
  document.getElementById("rpbutton").style.display = "flex";
  document.getElementById("Addbutton").style.display = "none";
  draw();
}

// function simstateFirst() {
//   let canvasContainer = document.getElementById("canvas-container");
//   let canvas = document.getElementById("simscreen");
//   let helpButtons = document.getElementById("helpbuttons");

//   let content = document.getElementById("content");
//   let subsystem1 = document.getElementById("subsystem1");
//   let subsystem2 = document.getElementById("subsystem2");
//   let rpbutton = document.getElementById("rpbutton");
//   let addButton = document.getElementById("Addbutton");
//   let commentContainer = document.getElementById("comment-container");

//   // Show the simulation screen
//   if (canvasContainer) {
//     canvasContainer.style.display = "flex";
//     canvasContainer.style.height = "570px";
//   }
//   if (canvas) {
//     canvas.style.display = "flex";
//   }

//   // Hide buttons and their content
//   if (helpButtons) {
//     helpButtons.style.display = "none";
//   }

//   if (content) {
//     content.style.display = "none";
//   }

//   if (subsystem1) {
//     subsystem1.style.display = "block";
//   }
//   if (subsystem2) {
//     subsystem2.style.display = "block";
//   }
//   if (rpbutton) {
//     rpbutton.style.display = "block";
//   }

//   if (addButton) {
//     addButton.style.display = "block";
//   }

//   if (commentContainer) {
//     commentContainer.style.display = "flex";
//   }

//   let playPauseButton = document.getElementById("playpausebutton");
//   if (playPauseButton) {
//     playPauseButton.style.pointerEvents = "auto"; // Re-enable clicking
//     playPauseButton.style.opacity = "1"; // Restore opacity
//   }
// }

// function simstateFirst() {
//   let canvasContainer = document.getElementById("canvas-container");
//   let canvas = document.getElementById("simscreen");
//   let helpButtons = document.getElementById("helpbuttons");

//   let content = document.getElementById("content");
//   let subsystem1 = document.getElementById("subsystem1");
//   let subsystem2 = document.getElementById("subsystem2");
//   let commentContainer = document.getElementById("comment-container");

//   if (canvasContainer) {
//     canvasContainer.style.display = "flex";
//     canvasContainer.style.height = "570px";
//   }
//   if (canvas) {
//     canvas.style.display = "flex";
//   }
//   if (helpButtons) {
//     helpButtons.style.display = "none";
//   }
//   if (content) {
//     content.style.display = "none";
//   }
//   if (subsystem1) {
//     subsystem1.style.display = "block";
//   }
//   if (subsystem2) {
//     subsystem2.style.display = "block";
//   }
//   if (commentContainer) {
//     commentContainer.style.display = "flex";
//   }

//   let playPauseButton = document.getElementById("playpausebutton");
//   if (playPauseButton) {
//     playPauseButton.style.pointerEvents = "auto";
//     playPauseButton.style.opacity = "1";
//   }

//   // Ensure Addbutton is displayed as block
//   let addButton = document.getElementById("Addbutton");
//   if (addButton) {
//     addButton.style.display = "block"; // Ensure it's visible as a block
//   }

//   // Restore the last hidden button (logic for rpbutton can be added as needed)
//   console.log("Restoring last hidden button:", lastHiddenButton);
//   let rpbutton = document.getElementById("rpbutton");

//   // Reset last hidden button tracking for future
//   if (rpbutton && rpbutton.style.display !== "none") {
//     lastHiddenButton = "rpbutton";
//   } else if (addButton && addButton.style.display !== "none") {
//     lastHiddenButton = "Addbutton";
//   } else {
//     lastHiddenButton = null; // Ensure it doesn't remain undefined
//   }
// }

var simstatus = 0;

function simstate() {
  // let canvasContainer = document.getElementById("canvas-container");
  let helpButton = document.getElementById("helpbutton");
  let commentContainer = document.querySelector(".comment-container");
  let variableSections = document.querySelector(".variables-sections");
  let variableIcon = document.getElementById("variablesIcon");
  let playPauseButton = document.getElementById("playpausebutton");
  let rpButton = document.getElementById("rpbutton"); // Get the Remove Partition button
  let addButton = document.getElementById("Addbutton");

  // Hide the content when simstate is triggered
  document.getElementById("content").style.display = "none";

  // if (canvasContainer) {
  //   if (window.matchMedia("(max-width: 44em)").matches) {
  //     canvasContainer.style.height = "530px"; // Below 44em
  //   } else {
  //     canvasContainer.style.height = "440px"; // 44em and above
  //   }
  // }

  if (simstatus == 0) {
    simstatus = 1;
    playPauseButton.src = "images/bluepausedull.svg"; // Set to pause image
    document.querySelector(".playPause").textContent = "Pause";

    $("#l1spinner").spinner("disable");
    $("#l2spinner").spinner("disable");
    $("#l1slider").slider("disable");
    $("#l2slider").slider("disable");

    // Enable rpButton when the simulation is running (play mode)
    rpButton.disabled = false;
    rpButton.style.opacity = "1"; // Make it fully visible

    addButton.disabled = false;
    addButton.style.opacity = "1"; // Make it fully visible

    document.getElementById("radio1").disabled = true;
    document.getElementById("radio2").disabled = true;
    document.getElementById("radio3").disabled = true;
    document.getElementById("radio4").disabled = true;
    document.getElementById("radio5").disabled = true;
    document.getElementById("radio6").disabled = true;
  } else {
    simstatus = 0;
    playPauseButton.src = "images/blueplaydull.svg"; // Set to play image
    document.querySelector(".playPause").textContent = "Play";

    $("#l1spinner").spinner("enable");
    $("#l2spinner").spinner("enable");
    $("#l1slider").slider("enable");
    $("#l2slider").slider("enable");

    // Disable rpButton when the simulation is paused
    rpButton.disabled = true;
    rpButton.style.opacity = "0.5"; // Make it dull

    addButton.disabled = true;
    addButton.style.opacity = "0.5"; // Make it fully visible

    document.getElementById("radio1").disabled = false;
    document.getElementById("radio2").disabled = false;
    document.getElementById("radio3").disabled = false;
    document.getElementById("radio4").disabled = false;
    document.getElementById("radio5").disabled = false;
    document.getElementById("radio6").disabled = false;
  }

  // Ensure the canvas and temperature display remain visible
  document.getElementById("simscreen1").style.display = "block";
  document.getElementById("helpbuttons").style.display = "none";
  document.getElementById("content").style.display = "none";

  // Enable the Help button when simstate is triggered
  if (helpButton) {
    helpButton.style.pointerEvents = "auto";
    helpButton.style.opacity = "1";
    helpButton.classList.remove("disabled");
  }

  // Show the comment container
  if (commentContainer) {
    commentContainer.style.display = "flex";
    if (helpClicked) {
      commentContainer.style.marginTop = "135px";
    }
  }

  // Enable variable sections again
  if (variableSections) {
    variableSections.style.pointerEvents = "auto";
    variableSections.style.opacity = "1";
  }

  if (variableIcon) {
    variableIcon.style.pointerEvents = "auto";
    variableIcon.style.opacity = "1";
  }
}

function temp_val(input) {
  temp = input;
  //console.log(temp)
  document.getElementById("p1").innerHTML =
    "Initial temp of subsystem 1 (T<sub>1</sub>) : " + temp + " °C";
  // if(temp===0){
  //     document.getElementById("p6").innerHTML="Entropy of the system, S=0"
  // }
}
function temp2_val(input) {
  temp2 = input;
  //console.log(temp)
  document.getElementById("p2").innerHTML =
    "Initial temp of subsystem 2 (T<sub>2</sub>) : " + temp2 + " °C";
  // if(temp2===0){
  //     document.getElementById("p6").innerHTML="Entropy of the system, S=0"
  // }
}

function tf_val() {
  document.getElementById("p3").innerHTML = "   ";
}

function s1_val() {
  document.getElementById("p4").innerHTML = "    ";
}
function s2_val() {
  document.getElementById("p5").innerHTML = "   ";
}

function Suniv_val() {
  document.getElementById("p6").innerHTML = "   ";
}

function varinit() {
  varchange();

  //Variable r1 slider and number input types

  $("#l1slider").slider("value", 200);
  $("#l1spinner").spinner("value", 200);
  $("#l2slider").slider("value", 200);
  $("#l2spinner").spinner("value", 200);
  //console.log(temps)
  temp_val(200);
  temp2_val(200);
  tf_val();
  s1_val();
  s2_val();
  Suniv_val();
}

function varchange() {
  // Variable r1 slider and number input types

  $("#l1slider").slider({ max: 210, min: 200, step: 5 }); // slider initialisation : jQuery widget
  $("#l1spinner").spinner({ max: 210, min: 200, step: 5 });
  $("#l2slider").slider({ max: 210, min: 200, step: 5 }); // slider initialisation : jQuery widget
  $("#l2spinner").spinner({ max: 210, min: 200, step: 5 }); // number initialisation : jQuery widget

  // monitoring change in value and connecting slider and number
  // monitoring change in value and connecting slider and number
  // setting trace point coordinate arrays to empty on change of link length

  // temperature

  $("#l1slider").on("slide", function (e, ui) {
    $("#l1spinner").spinner("value", ui.value);
    temp_val(ui.value);
    //temp2_val(ui.value);
    // kinetic_val(ui.value);
    // speed(ui.value);
    tf_val();
    s2_val(); //$('#l3spinner').spinner("value")
    s1_val();
    Suniv_val();
  });

  $("#l1spinner").on("spin", function (e, ui) {
    $("#l1slider").slider("value", ui.value);
    temp_val(ui.value);
    //temp2_val(ui.value);
    // kinetic_val(ui.value);
    // speed(ui.value);
    tf_val();
    s2_val(); //$('#l3spinner').spinner("value")
    s1_val();
    Suniv_val();
  });

  $("#l1spinner").on("change", function () {
    varchange();
  });

  $("#l2slider").on("slide", function (e, ui) {
    $("#l2spinner").spinner("value", ui.value);
    //temp_val(ui.value);
    temp2_val(ui.value);
    // kinetic_val(ui.value);
    // speed(ui.value);
    tf_val();
    s2_val(); //$('#l3spinner').spinner("value")
    s1_val();
    Suniv_val();
  });

  $("#l2spinner").on("spin", function (e, ui) {
    $("#l2slider").slider("value", ui.value);
    //temp_val(ui.value);
    temp2_val(ui.value);
    // kinetic_val(ui.value);
    // speed(ui.value);
    tf_val();
    s2_val(); //$('#l3spinner').spinner("value")
    s1_val();
    Suniv_val();
  });

  $("#l2spinner").on("change", function () {
    varchange();
  });

  temp_val($("#l1spinner").spinner("value"));
  //temp2_val($('#l1spinner').spinner("value"));
  // kinetic_val($('#l1spinner').spinner("value"));
  // speed($('#l1spinner').spinner("value"));
  //temp_val($('#l2spinner').spinner("value"));
  temp2_val($("#l2spinner").spinner("value"));
  // kinetic_val($('#l2spinner').spinner("value"));
  // speed($('#l2spinner').spinner("value"));

  tf_val();
  s2_val(); //$('#l3spinner').spinner("value")
  s1_val();
  Suniv_val();

  varupdate();
}

function varupdate() {
  $("#l1slider").slider("value", $("#l1spinner").spinner("value"));
  $("#l2slider").slider("value", $("#l2spinner").spinner("value")); //updating slider location with change in spinner(debug)
}

function check1() {
  document.getElementById("radio1").checked = true;
  document.getElementById("radio2").checked = false;
  document.getElementById("radio3").checked = false;
}
function check2() {
  document.getElementById("radio1").checked = false;
  document.getElementById("radio2").checked = true;
  document.getElementById("radio3").checked = false;
}
function check3() {
  document.getElementById("radio1").checked = false;
  document.getElementById("radio2").checked = false;
  document.getElementById("radio3").checked = true;
}
function check4() {
  document.getElementById("radio4").checked = true;
  document.getElementById("radio5").checked = false;
  document.getElementById("radio6").checked = false;
}
function check5() {
  document.getElementById("radio4").checked = false;
  document.getElementById("radio5").checked = true;
  document.getElementById("radio6").checked = false;
}
function check6() {
  document.getElementById("radio4").checked = false;
  document.getElementById("radio5").checked = false;
  document.getElementById("radio6").checked = true;
}
