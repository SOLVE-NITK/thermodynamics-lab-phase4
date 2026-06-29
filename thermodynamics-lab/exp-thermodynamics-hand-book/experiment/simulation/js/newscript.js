function help() {
  let canvas = document.getElementById("simscreen");
  let tempElement = document.getElementById("p1");
  let helpButtons = document.getElementById("helpbuttons");
  let helpButton = document.getElementById("helpbutton");
  let instructionsTab = document.getElementById("instructionsBtn");
  let commentContainer = document.querySelector(".comment-container");
  let variableSections = document.querySelector(".variables-sections");

  if (canvas && tempElement && helpButtons && helpButton) {
    // Hide elements
    canvas.style.display = "none";
    tempElement.style.display = "none";
    helpButtons.style.display = "grid";

    // Disable the Help button
    helpButton.style.pointerEvents = "none";
    helpButton.style.opacity = "0.5";
    helpButton.classList.add("disabled");

    // Hide comment container
    if (commentContainer) {
      commentContainer.style.display = "none";
    }

    // Disable variable sections
    if (variableSections) {
      variableSections.style.pointerEvents = "none";
      variableSections.style.opacity = "0.5"; // Make it appear disabled
    }

    // Show Instructions tab content by default
    if (instructionsTab) {
      showContent(instructionsTab);
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".btns");
  const displayText = document.getElementById("displayText");
  const contentDiv = document.getElementById("content");

  const contentMapping = {
    instructions: `If the highlighted area does not appear immediately on selecting the values, scroll up/down in order to view it.`,
    statement: `<strong>Saturated Water</strong><br>
              <b>T<sub>sat</sub></b> = Saturation Temperature (<sup>o</sup>C)<br>
              <b>P<sub>sat</sub></b> = Saturation Pressure (kPa)<br>
              <b>v<sub>f</sub></b> = Specific volume of saturated liquid (m<sup>3</sup>/kg)<br>
              <b>v<sub>g</sub></b> = Specific volume of saturated vapor (m<sup>3</sup>/kg)<br>
              <b>u<sub>f</sub></b> = Internal energy of saturated liquid (kJ/kg)<br>
              <b>u<sub>g</sub></b> = Internal energy of saturated vapor (kJ/kg)<br>
              <b>u<sub>fg</sub></b> = Change in Internal energy during evaporation (kJ/kg)<br>
              <b>h<sub>f</sub></b> = Enthalpy of saturated liquid (kJ/kg)<br>
              <b>h<sub>g</sub></b> = Enthalpy of saturated vapor (kJ/kg)<br>
              <b>h<sub>fg</sub></b> = Change in Enthalpy during evaporation (kJ/kg)<br>
              <b>s<sub>f</sub></b> = Entropy of saturated liquid (kJ/kg.K)<br>
              <b>s<sub>g</sub></b> = Entropy of saturated vapor (kJ/kg.K)<br>
              <b>s<sub>fg</sub></b> = Change in Entropy during evaporation (kJ/kg.K)<br><br>
              <strong>Superheated Water</strong><br>
              <b>v</b> = Specific volume (m<sup>3</sup>/kg)<br>
              <b>u</b> = Internal energy (kJ/kg)<br>
              <b>h</b> = Enthalpy (kJ/kg)<br>
              <b>s</b> = Entropy (kJ/kg.K)<br>`,
    formulae: `<div style="text-align:center;">
              <b>u<sub>fg</sub></b> = u<sub>g</sub> - u<sub>f</sub><br>
              <b>h<sub>fg</sub></b> = h<sub>g</sub> - h<sub>f</sub><br>
              <b>s<sub>fg</sub></b> = s<sub>g</sub> - s<sub>f</sub><br>
            </div>`,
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
      contentDiv.style.display = "block";

      if (tabId === "instructions") {
        contentDiv.style.top = "22%";
        contentDiv.style.height = "auto";
        contentDiv.classList.remove("scrollable");
      } else if (tabId === "statement") {
        contentDiv.style.top = "43%";
        contentDiv.style.height = "250px"; // Fixed height for lengthy content
        contentDiv.classList.add("scrollable"); // Add grey scrollbar
      } else if (tabId === "formulae") {
        contentDiv.style.top = "25.5%";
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
//==============***********************************=======================//

var canvas = document.getElementById("simscreen");
var context = canvas.getContext("2d");
var img = document.getElementById("image2");
img.onload = function () {
  context.drawImage(img, 0, 10);
};

//SATURATED WATER
//pressure
function clear() {
  document.getElementById("p1").innerHTML = "";
  document.getElementById("p2").innerHTML = "";
  document.getElementById("p3").innerHTML = "";
  document.getElementById("p4").innerHTML = "";
  document.getElementById("p5").innerHTML = "";
  document.getElementById("p11").innerHTML = "";
  document.getElementById("p22").innerHTML = "";
  document.getElementById("p33").innerHTML = "";
  document.getElementById("p44").innerHTML = "";
  document.getElementById("p55").innerHTML = "";
  document.getElementById("p71").innerHTML = "";
  document.getElementById("p72").innerHTML = "";
  document.getElementById("p73").innerHTML = "";
  document.getElementById("p74").innerHTML = "";
  document.getElementById("p75").innerHTML = "";
  document.getElementById("p76").innerHTML = "";
}
function check1(value) {
  document.querySelector(".grid-1").style.display = "flex";
  document.querySelector(".grid-2").style.display = "flex";
  document.querySelector(".grid-3").style.display = "flex";
  let commentContainer = document.querySelector(".comment-container");
  commentContainer.style.display = "flex";
  // commentContainer.style.gridTemplateColumns = "1fr 1fr 1fr";

  document.querySelector(".grid-4").style.display = "none";
  document.querySelector(".grid-5").style.display = "none";

  document.querySelector("th:nth-child(1)").innerHTML = "Pressure P (kPa)";
  document.querySelector("th:nth-child(2)").innerHTML =
    "Temperature T<sub>sat</sub> (<sup>o</sup>C)";

  if (value == 1) {
    // alert("hi 1");
    var canvas = document.getElementById("simscreen");
    var context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    var img = document.getElementById("image2");
    context.drawImage(img, 5, -250);
    document.getElementById("vsat").value = 1;
    draw();
    clear();
    document.getElementById("p1").innerHTML = "15";
    document.getElementById("p2").innerHTML = "53.97";
    document.getElementById("p3").innerHTML = "0.001014";
    document.getElementById("p4").innerHTML = "10.020";
    document.getElementById("p5").innerHTML = "225.93";

    document.getElementById("p11").innerHTML = "2448.0";
    document.getElementById("p22").innerHTML = "225.94";
    document.getElementById("p33").innerHTML = "2598.3";
    document.getElementById("p44").innerHTML = "0.7549";
    document.getElementById("p55").innerHTML = "8.0071";

    // Make grid-1 and grid-3 visible
  } else if (value == 2) {
    var canvas = document.getElementById("simscreen");
    var context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    var img = document.getElementById("image2");
    context.drawImage(img, 5, -842);
    document.getElementById("vsat").value = 2;
    draw1();
    clear();
    document.getElementById("p1").innerHTML = "375";
    document.getElementById("p2").innerHTML = "141.30";
    document.getElementById("p3").innerHTML = "0.001081";
    document.getElementById("p4").innerHTML = "0.49133";
    document.getElementById("p5").innerHTML = "594.32";

    document.getElementById("p11").innerHTML = "2550.9";
    document.getElementById("p22").innerHTML = "594.73";
    document.getElementById("p33").innerHTML = "2735.1";
    document.getElementById("p44").innerHTML = "1.7526";
    document.getElementById("p55").innerHTML = "6.9171";
  } else if (value == 3) {
    var canvas = document.getElementById("simscreen");
    var context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    var img = document.getElementById("image2");
    context.drawImage(img, 5, -1043);
    document.getElementById("vsat").value = 3;
    draw2();
    clear();
    document.getElementById("p1").innerHTML = "700";
    document.getElementById("p2").innerHTML = "164.95";
    document.getElementById("p3").innerHTML = "0.001108";
    document.getElementById("p4").innerHTML = "0.27278";
    document.getElementById("p5").innerHTML = "696.23";

    document.getElementById("p11").innerHTML = "2571.8";
    document.getElementById("p22").innerHTML = "697.00";
    document.getElementById("p33").innerHTML = "2762.8";
    document.getElementById("p44").innerHTML = "1.9918";
    document.getElementById("p55").innerHTML = "6.7071";

    // Show only the corresponding grid
  } else if (value == 4) {
    var canvas = document.getElementById("simscreen");
    var context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    var img = document.getElementById("image2");
    context.drawImage(img, 5, -1202);
    document.getElementById("vsat").value = 4;
    draw2();
    clear();
    document.getElementById("p1").innerHTML = "1000";
    document.getElementById("p2").innerHTML = "179.88";
    document.getElementById("p3").innerHTML = "0.001127";
    document.getElementById("p4").innerHTML = "0.19436";
    document.getElementById("p5").innerHTML = "761.39";

    document.getElementById("p11").innerHTML = "2582.8";
    document.getElementById("p22").innerHTML = "762.51";
    document.getElementById("p33").innerHTML = "2777.1";
    document.getElementById("p44").innerHTML = "2.1381";
    document.getElementById("p55").innerHTML = "6.5850";
  } else if (value == 5) {
    var canvas = document.getElementById("simscreen");
    var context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    var img = document.getElementById("image2");
    context.drawImage(img, 5, -1777);
    document.getElementById("vsat").value = 5;
    draw2();
    clear();
    document.getElementById("p1").innerHTML = "13000";
    document.getElementById("p2").innerHTML = "330.85";
    document.getElementById("p3").innerHTML = "0.001566";
    document.getElementById("p4").innerHTML = "0.012781";
    document.getElementById("p5").innerHTML = "1511.0";

    document.getElementById("p11").innerHTML = "2496.6";
    document.getElementById("p22").innerHTML = "1531.4";
    document.getElementById("p33").innerHTML = "2662.7";
    document.getElementById("p44").innerHTML = "3.5606";
    document.getElementById("p55").innerHTML = "5.4336";
  } else if (value == 6) {
    var canvas = document.getElementById("simscreen");
    var context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    var img = document.getElementById("image2");
    context.drawImage(img, 5, -2040);
    document.getElementById("vsat").value = 6;
    draw2();
    clear();
    document.getElementById("p1").innerHTML = "22064";
    document.getElementById("p2").innerHTML = "373.95";
    document.getElementById("p3").innerHTML = "0.003106";
    document.getElementById("p4").innerHTML = "0.003106";
    document.getElementById("p5").innerHTML = "2015.7";

    document.getElementById("p11").innerHTML = "2015.7";
    document.getElementById("p22").innerHTML = "2084.3";
    document.getElementById("p33").innerHTML = "2084.3";
    document.getElementById("p44").innerHTML = "4.4070";
    document.getElementById("p55").innerHTML = "4.4070";
  }
}
function draw() {
  // console.log("draw1");
  context.beginPath();
  context.lineWidth = 3;
  context.strokeStyle = "green";
  context.fillStyle = "yellow";
  // Turn transparency on
  context.rect(10, 245, 1230, 25);
  context.stroke();
  context.globalAlpha = 0.2;
  context.fill();
  context.globalAlpha = 1;
  displayTextAbove(225, 240);
}
//p:320 v:160
function draw1() {
  // console.log("draw2");
  context.beginPath();
  context.lineWidth = 3;
  context.strokeStyle = "green";
  context.fillStyle = "yellow";
  context.rect(10, 170, 1230, 25);
  context.stroke();
  context.globalAlpha = 0.2;
  context.fill();
  context.globalAlpha = 1;
  displayTextAbove(150, 165);
}
//p:500 v:200
function draw2() {
  // console.log("draw3");
  context.beginPath();
  context.lineWidth = 3;
  context.strokeStyle = "green";
  context.fillStyle = "yellow";
  context.rect(10, 165, 1230, 25);
  context.stroke();
  context.globalAlpha = 0.2;
  context.fill();
  context.globalAlpha = 1;
  displayTextAbove(145, 160);
}
function displayTextAbove(rectTop, textTop) {
  // console.log("draw4");
  context.beginPath();
  context.lineWidth = 3;
  context.strokeStyle = "black";
  context.fillStyle = "yellow";
  context.rect(10, rectTop, 1230, 20);
  context.fill();
  context.stroke();

  context.fillStyle = "black";
  // Turn transparency on
  context.font = "15px ariel";
  context.fillText("P(kPa)", 25, textTop);
  context.fillText("Tsat(°C)", 130, textTop);
  context.fillText("vf", 245, textTop);
  context.fillText("vg", 355, textTop);
  context.fillText("uf", 450, textTop);
  context.fillText("ufg", 550, textTop);
  context.fillText("ug", 650, textTop);
  context.fillText("hf", 750, textTop);
  context.fillText("hfg", 850, textTop);
  context.fillText("hg", 940, textTop);
  context.fillText("sf", 1025, textTop);
  context.fillText("sfg", 1110, textTop);
  context.fillText("sg", 1200, textTop);
  context.stroke();
}

//TEMPERATURE
function check2(value) {
  document.querySelector(".grid-1").style.display = "flex";
  document.querySelector(".grid-2").style.display = "flex";
  document.querySelector(".grid-3").style.display = "flex";
  let commentContainer = document.querySelector(".comment-container");
  commentContainer.style.display = "flex";
  // commentContainer.style.gridTemplateColumns = "1fr 1fr 1fr";

  document.querySelector(".grid-4").style.display = "none";
  document.querySelector(".grid-5").style.display = "none";
  document.querySelector("th:nth-child(1)").innerHTML =
    "Temperature T (<sup>o</sup>C)";
  document.querySelector("th:nth-child(2)").innerHTML =
    "Pressure P<sub>sat</sub> (kPa)";

  if (value == 1) {
    // alert("hi 1");
    var canvas = document.getElementById("simscreen");
    var context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    var img = document.getElementById("image3");
    context.drawImage(img, 5, 30);
    document.getElementById("vsat").value = 1;
    draw111();
    clear();

    document.getElementById("p1").innerHTML = "0.01";
    document.getElementById("p2").innerHTML = "0.6117 ";
    document.getElementById("p3").innerHTML = "0.001000";
    document.getElementById("p4").innerHTML = "206.00";
    document.getElementById("p5").innerHTML = "0.000";

    document.getElementById("p11").innerHTML = "2374.9";
    document.getElementById("p22").innerHTML = "0.001";
    document.getElementById("p33").innerHTML = "2500.9";
    document.getElementById("p44").innerHTML = "0.0000";
    document.getElementById("p55").innerHTML = "9.1556";
  } else if (value == 2) {
    var canvas = document.getElementById("simscreen");
    var context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    var img = document.getElementById("image3");
    context.drawImage(img, 5, -303);
    document.getElementById("vsat").value = 2;
    draw112();
    clear();
    document.getElementById("p1").innerHTML = "50";
    document.getElementById("p2").innerHTML = "12.352";
    document.getElementById("p3").innerHTML = "0.001012";
    document.getElementById("p4").innerHTML = "12.026";
    document.getElementById("p5").innerHTML = "209.33";

    document.getElementById("p11").innerHTML = "2442.7";
    document.getElementById("p22").innerHTML = "209.34";
    document.getElementById("p33").innerHTML = "2591.3";
    document.getElementById("p44").innerHTML = "0.7038";
    document.getElementById("p55").innerHTML = "8.0748";
  } else if (value == 3) {
    var canvas = document.getElementById("simscreen");
    var context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    var img = document.getElementById("image3");
    context.drawImage(img, 5, -665);
    document.getElementById("vsat").value = 3;
    draw113();
    clear();
    document.getElementById("p1").innerHTML = "120";
    document.getElementById("p2").innerHTML = "198.67";
    document.getElementById("p3").innerHTML = "0.001060";
    document.getElementById("p4").innerHTML = "0.89133";
    document.getElementById("p5").innerHTML = "503.60";

    document.getElementById("p11").innerHTML = "2528.9";
    document.getElementById("p22").innerHTML = "503.81";
    document.getElementById("p33").innerHTML = "2706.0";
    document.getElementById("p44").innerHTML = "1.5279";
    document.getElementById("p55").innerHTML = "7.1292";
  } else if (value == 4) {
    var canvas = document.getElementById("simscreen");
    var context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    var img = document.getElementById("image3");
    context.drawImage(img, 5, -1078);
    document.getElementById("vsat").value = 4;
    draw113();
    clear();
    document.getElementById("p1").innerHTML = "200";
    document.getElementById("p2").innerHTML = "1554.9";
    document.getElementById("p3").innerHTML = "0.001157";
    document.getElementById("p4").innerHTML = "0.12721";
    document.getElementById("p5").innerHTML = "850.46";

    document.getElementById("p11").innerHTML = "2594.2";
    document.getElementById("p22").innerHTML = "852.26";
    document.getElementById("p33").innerHTML = "2792.0";
    document.getElementById("p44").innerHTML = "2.3305";
    document.getElementById("p55").innerHTML = "6.4302";
  } else if (value == 5) {
    var canvas = document.getElementById("simscreen");
    var context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    var img = document.getElementById("image3");
    context.drawImage(img, 5, -1466);
    document.getElementById("vsat").value = 5;
    draw113();
    clear();
    document.getElementById("p1").innerHTML = "275";
    document.getElementById("p2").innerHTML = "5946.4";
    document.getElementById("p3").innerHTML = "0.001317";
    document.getElementById("p4").innerHTML = "0.032767";
    document.getElementById("p5").innerHTML = "1202.9";

    document.getElementById("p11").innerHTML = "2590.3";
    document.getElementById("p22").innerHTML = "1210.7";
    document.getElementById("p33").innerHTML = "2785.2";
    document.getElementById("p44").innerHTML = "3.0221";
    document.getElementById("p55").innerHTML = "5.8944";
  } else if (value == 6) {
    var canvas = document.getElementById("simscreen");
    var context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    var img = document.getElementById("image3");
    context.drawImage(img, 5, -1983);
    document.getElementById("vsat").value = 6;
    draw113();
    clear();
    document.getElementById("p1").innerHTML = "373.95";
    document.getElementById("p2").innerHTML = "22064";
    document.getElementById("p3").innerHTML = "0.003106";
    document.getElementById("p4").innerHTML = "0.003106";
    document.getElementById("p5").innerHTML = "2015.7";

    document.getElementById("p11").innerHTML = "2015.7";
    document.getElementById("p22").innerHTML = "2084.3";
    document.getElementById("p33").innerHTML = "2084.3";
    document.getElementById("p44").innerHTML = "4.4070";
    document.getElementById("p55").innerHTML = "4.4070";
  }
}

function draw111() {
  context.beginPath();
  context.lineWidth = 3;
  context.strokeStyle = "green";
  context.fillStyle = "yellow";
  // Turn transparency on
  context.rect(10, 240, 1220, 32);
  context.stroke();
  context.globalAlpha = 0.2;
  context.fill();
  context.globalAlpha = 1;
  displayTextAbove1(223, 240);
}
//p:320 v:160
function draw112() {
  context.beginPath();
  context.lineWidth = 3;
  context.strokeStyle = "green";
  context.fillStyle = "yellow";
  context.rect(10, 170, 1220, 32);
  context.stroke();
  context.globalAlpha = 0.2;
  context.fill();
  context.globalAlpha = 1;
  displayTextAbove1(147, 165);
}
//p:500 v:200
function draw113() {
  context.beginPath();
  context.lineWidth = 3;
  context.strokeStyle = "green";
  context.fillStyle = "yellow";
  context.rect(10, 167, 1220, 28);
  context.stroke();
  context.globalAlpha = 0.2;
  context.fill();
  context.globalAlpha = 1;
  displayTextAbove1(140, 157);
}
function displayTextAbove1(rectTop, textTop) {
  context.beginPath();
  context.lineWidth = 3;
  context.strokeStyle = "black";
  context.fillStyle = "yellow";
  context.rect(10, rectTop, 1220, 25);
  context.fill();
  context.stroke();

  context.fillStyle = "black";
  // Turn transparency on
  context.font = "15px ariel";
  context.fillText("T(°C)", 25, textTop);
  context.fillText("Psat(kPa)", 130, textTop);
  context.fillText("vf", 245, textTop);
  context.fillText("vg", 355, textTop);
  context.fillText("uf", 483, textTop);
  context.fillText("ufg", 570, textTop);
  context.fillText("ug", 650, textTop);
  context.fillText("hf", 770, textTop);
  context.fillText("hfg", 850, textTop);
  context.fillText("hg", 940, textTop);
  context.fillText("sf", 1025, textTop);
  context.fillText("sfg", 1110, textTop);
  context.fillText("sg", 1200, textTop);
  context.stroke();
}

//superheated water
// Pressure
var dataSet = [
  {
    id: 1,
    //temp:'100',
    pressure: "0.3MPa",
    color: "green",
    temperatures: [
      // { val:0},
      {
        id: 1,
        val: 400,
        xcord: 110,
        ycord: 270,
        v1: 0.3,
        v2: 400,
        v3: 1.03155,
        v4: 2966.0,
        v5: 3275.5,
        v6: 8.0347,
      },
      {
        id: 2,
        val: 600,
        xcord: 110,
        ycord: 323,
        v1: 0.3,
        v2: 600,
        v3: 1.34139,
        v4: 3301.6,
        v5: 3704.0,
        v6: 8.5915,
      },
      {
        id: 3,
        val: 800,
        xcord: 110,
        ycord: 373,
        v1: 0.3,
        v2: 800,
        v3: 1.65004,
        v4: 3664.3,
        v5: 4159.3,
        v6: 9.0605,
      },
      {
        id: 4,
        val: 1100,
        xcord: 110,
        ycord: 450,
        v1: 0.3,
        v2: 1100,
        v3: 2.11226,
        v4: 4259.4,
        v5: 4893.1,
        v6: 9.6624,
      },
    ],
  },
  {
    id: 2,
    pressure: "1.8MPa",
    color: "green",
    temperatures: [
      // { val:0},
      {
        id: 1,
        val: 400,
        xcord: 100,
        ycord: 716,
        v1: 1.8,
        v2: 400,
        v3: 0.16849,
        v4: 2948.3,
        v5: 3251.6,
        v6: 7.1814,
      },
      {
        id: 2,
        val: 600,
        xcord: 100,
        ycord: 765,
        v1: 1.8,
        v2: 600,
        v3: 0.222,
        v4: 3292.7,
        v5: 3692.3,
        v6: 7.7543,
      },
      {
        id: 3,
        val: 800,
        xcord: 100,
        ycord: 818,
        v1: 1.8,
        v2: 800,
        v3: 0.27426,
        v4: 3658.8,
        v5: 4152.4,
        v6: 8.2284,
      },
      {
        id: 4,
        val: 1100,
        xcord: 100,
        ycord: 890,
        v1: 1.8,
        v2: 1100,
        v3: 0.35188,
        v4: 4256.2,
        v5: 4889.6,
        v6: 8.8331,
      },
    ],
  },
  {
    id: 3,
    pressure: "7MPa",
    color: "green",
    temperatures: [
      // {val:0},
      {
        id: 1,
        val: 400,
        xcord: 100,
        ycord: 1100,
        v1: 7,
        v2: 400,
        v3: 0.039958,
        v4: 2879.5,
        v5: 3159.2,
        v6: 6.4502,
      },
      {
        id: 2,
        val: 600,
        xcord: 100,
        ycord: 1200,
        v1: 7,
        v2: 600,
        v3: 0.055665,
        v4: 3261.0,
        v5: 3650.6,
        v6: 7.091,
      },
      {
        id: 3,
        val: 800,
        xcord: 100,
        ycord: 1250,
        v1: 7,
        v2: 800,
        v3: 0.069856,
        v4: 3639.5,
        v5: 4128.5,
        v6: 7.5836,
      },
      {
        id: 4,
        val: 1100,
        xcord: 100,
        ycord: 1334,
        v1: 7,
        v2: 1100,
        v3: 0.090341,
        v4: 4245.0,
        v5: 4877.4,
        v6: 8.1982,
      },
    ],
  },
  {
    id: 4,
    pressure: "30MPa",
    color: "green",
    temperatures: [
      // { id:0,val:0},
      {
        id: 1,
        val: 400,
        xcord: 100,
        ycord: 1490,
        v1: 30,
        v2: 400,
        v3: 0.002798,
        v4: 2068.9,
        v5: 2152.8,
        v6: 4.4758,
      },
      {
        id: 2,
        val: 600,
        xcord: 100,
        ycord: 1613,
        v1: 30,
        v2: 600,
        v3: 0.011445,
        v4: 3103.4,
        v5: 3446.8,
        v6: 6.2373,
      },
      {
        id: 3,
        val: 800,
        xcord: 100,
        ycord: 1690,
        v1: 30,
        v2: 800,
        v3: 0.015628,
        v4: 3551.2,
        v5: 4020.0,
        v6: 6.8301,
      },
      {
        id: 4,
        val: 1100,
        xcord: 100,
        ycord: 1765,
        v1: 30,
        v2: 1100,
        v3: 0.020954,
        v4: 4195.2,
        v5: 4823.9,
        v6: 7.4906,
      },
    ],
  },
];
var pressureIndexSet = 0;
var pressures = `<option value="">Select</option>`;

var canvas = document.getElementById("simscreen");
var context = canvas.getContext("2d");
var img = document.getElementById("image1");
context.drawImage(img, -10, 0);
context.beginPath();

dataSet.forEach(function (ele, index) {
  pressures += `<option value=${ele.id}>${ele.pressure}</option>`;
});
document.getElementById("pressure").innerHTML = pressures;

function displayTemperature(index) {
  var temperatures = "`<option value=${ele.id}>Select</option>`;";
  dataSet[index - 1].temperatures.forEach(function (ele, index) {
    temperatures += `<option value=${ele.id}>${ele.val}</option>`;
  });
  document.getElementById("temperature").innerHTML = temperatures;
  pressureIndexSet = index - 1;
}

function clear() {
  document.getElementById("p1").innerHTML = "";
  document.getElementById("p2").innerHTML = "";
  document.getElementById("p3").innerHTML = "";
  document.getElementById("p4").innerHTML = "";
  document.getElementById("p5").innerHTML = "";
  document.getElementById("p11").innerHTML = "";
  document.getElementById("p22").innerHTML = "";
  document.getElementById("p33").innerHTML = "";
  document.getElementById("p44").innerHTML = "";
  document.getElementById("p55").innerHTML = "";
  document.getElementById("p71").innerHTML = "";
  document.getElementById("p72").innerHTML = "";
  document.getElementById("p73").innerHTML = "";
  document.getElementById("p74").innerHTML = "";
  document.getElementById("p75").innerHTML = "";
  document.getElementById("p76").innerHTML = "";
}
function drawBox(index) {
  var x = dataSet[pressureIndexSet].temperatures[index - 1].xcord;
  var y = dataSet[pressureIndexSet].temperatures[index - 1].ycord;
  // var canvas = document.getElementById("canvas");
  // var ctx = canvas.getContext("2d");
  var canvas = document.getElementById("simscreen");
  var context = canvas.getContext("2d");
  // context.clearRect(0,0,500,500);
  context.clearRect(0, 0, canvas.width, canvas.height);
  var img = document.getElementById("image1");
  context.drawImage(img, -380, -80);
  clear();
  document.getElementById("p71").innerHTML = `${
    dataSet[pressureIndexSet].temperatures[index - 1].v1
  }`;
  document.getElementById("p72").innerHTML = `${
    dataSet[pressureIndexSet].temperatures[index - 1].v2
  } `;
  document.getElementById("p73").innerHTML = `${
    dataSet[pressureIndexSet].temperatures[index - 1].v3
  } `;
  document.getElementById("p74").innerHTML = `${
    dataSet[pressureIndexSet].temperatures[index - 1].v4
  } `;
  document.getElementById("p75").innerHTML = `${
    dataSet[pressureIndexSet].temperatures[index - 1].v5
  }`;
  document.getElementById("p76").innerHTML = `${
    dataSet[pressureIndexSet].temperatures[index - 1].v6
  } `;

  //rect 1
  context.beginPath();
  context.lineWidth = 3;
  // ctx.strokeStyle = dataSet[pressureIndexSet].color;
  context.strokeStyle = "green";
  context.fillStyle = "yellow";
  context.rect(x, y, 375, -30);
  context.globalAlpha = 0.2;
  context.fill();
  context.globalAlpha = 1;
  // ctx.fill();
  // ctx.fillText('Pressure: '+dataSet[pressureIndexSet].pressure+', Temperature: '+dataSet[pressureIndexSet].temperatures[index-1].val+', x: '+x+', y: '+y, x,y-10);
  context.stroke();
  context.closePath();
  // console.log(id);

  //rect2
  context.beginPath();
  context.lineWidth = 2;
  // ctx.strokeStyle = dataSet[pressureIndexSet].color;
  context.strokeStyle = "black";
  context.fillStyle = "yellow";
  context.rect(x, y - 29, 375, -20);
  // context.globalAlpha = 0.2;
  context.fill();
  context.globalAlpha = 1;
  context.fill();
  // context.fillText('Pressure: '+dataSet[pressureIndexSet].pressure+', Temperature: '+dataSet[pressureIndexSet].temperatures[index-1].val+', x: '+x+', y: '+y, x,y-20);
  context.stroke();
  context.closePath();
  //rect3
  context.beginPath();
  context.lineWidth = 2;
  // ctx.strokeStyle = dataSet[pressureIndexSet].color;
  context.strokeStyle = "black";
  context.fillStyle = "yellow";
  context.rect(x, y - 54, 375, -20);
  // context.globalAlpha = 0.2;
  context.fill();
  context.globalAlpha = 1;
  context.fill();
  context.fillText(
    "Pressure: " +
      dataSet[pressureIndexSet].pressure +
      ", Temperature: " +
      dataSet[pressureIndexSet].temperatures[index - 1].val +
      ", x: " +
      x +
      ", y: " +
      y,
    x,
    y - 65
  );
  context.stroke();
  context.closePath();

  displayTextAbove00(x, y - 33);
  displayTextAbove01(
    dataSet[pressureIndexSet].temperatures[index - 1].val,
    x,
    y - 60
  );

  document.querySelector(".grid-1").style.display = "none";
  document.querySelector(".grid-2").style.display = "none";
  document.querySelector(".grid-3").style.display = "none";
  let commentContainer = document.querySelector(".comment-container");
  commentContainer.style.display = "flex"; // Add this line
  // commentContainer.style.gridTemplateColumns = "1fr 1fr";

  document.querySelector(".grid-4").style.display = "flex";
  document.querySelector(".grid-5").style.display = "flex";
}

function displayTextAbove00(rectTop, textTop) {
  context.fillStyle = "black";
  context.font = "15px ariel";
  // Turn transparency on
  context.fillText("v (m3/kg)", 115, textTop);
  context.fillText("u (kJ/kg)", 215, textTop);
  context.fillText("h (kJ/kg)", 310, textTop);
  context.fillText("s (kJ/kg.K)", 405, textTop);
  context.stroke();
}
function displayTextAbove01(temp, rectTop, textTop) {
  context.fillStyle = "black";
  context.font = "15px ariel";
  // Turn transparency on
  context.fillText("T = " + temp + "°C", 270, textTop);
  context.stroke();
}

$(document).ready(function () {
  $('input[type="radio"]').click(function () {
    var inputValue = $(this).attr("value");
    var targetBox = $("." + inputValue);
    $(".box").not(targetBox).hide();
    $(targetBox).show();
  });
});

$(document).ready(function () {
  $('input[type="checkbox"]').click(function () {
    var inputValue = $(this).attr("value");
    var targetBox = $("." + inputValue);
    $(".box").not(targetBox).hide();
    $(targetBox).show();
  });
});
function resetradio(checkbox) {
  let commentContainer = document.querySelector(".comment-container");
  commentContainer.style.display = "none";
  clear();
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
  var img = document.getElementById("image2");
  context.drawImage(img, 0, 10);
  document.getElementById("yes").checked = false;
  document.getElementById("yes2").checked = false;
  document.getElementById("ok").hidden = true;
  document.getElementById("ok1").hidden = true;
  document.getElementById("ok2").hidden = true;
  document.getElementById("pressure").hidden = true;
  document.getElementById("temperature").hidden = true;
  document.getElementById("yes6").hidden = false;
  document.getElementById("yes5").hidden = false;
  document.getElementById("p71").hidden = true;
  document.getElementById("p72").hidden = true;
  document.getElementById("p73").hidden = true;
  document.getElementById("p74").hidden = true;
  document.getElementById("p75").hidden = true;
  document.getElementById("p76").hidden = true;
  document.getElementById("p1").hidden = false;
  document.getElementById("p2").hidden = false;
  document.getElementById("p3").hidden = false;
  document.getElementById("p4").hidden = false;
  document.getElementById("p5").hidden = false;
  document.getElementById("p11").hidden = false;
  document.getElementById("p22").hidden = false;
  document.getElementById("p33").hidden = false;
  document.getElementById("p44").hidden = false;
  document.getElementById("p55").hidden = false;
  var buttons = document.querySelector(".buttons");
  var radios = document.getElementsByName("ad_pack_id");
  radios[0] = true;
  if (checkbox.checked == true) {
    buttons.style.display = "block";
  } else {
    buttons.style.display = "none";
  }
}

function setcheckbox() {
  let commentContainer = document.querySelector(".comment-container");
  commentContainer.style.display = "none";
  clear();
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
  var img = document.getElementById("image2");
  context.drawImage(img, 0, 10);
  document.getElementById("select1").hidden = false;
  document.getElementById("psat").hidden = false;
  var checkbox = document.getElementsByName("featured_ad")[0];
  if (checkbox.checked == false) {
    checkbox.checked = true;
  }
  document.getElementById("psat").selectedIndex = 0;
  document.getElementById("vsat").selectedIndex = 0;
}

function setcheckboxs() {
  let commentContainer = document.querySelector(".comment-container");
  commentContainer.style.display = "none";
  clear();
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
  var img = document.getElementById("image3");
  context.drawImage(img, 0, 10);
  document.getElementById("select1").hidden = false;
  document.getElementById("psat").hidden = false;
  var checkbox = document.getElementsByName("featured_ad")[0];
  if (checkbox.checked == false) {
    checkbox.checked = true;
  }
  document.getElementById("psat").selectedIndex = 0;
  document.getElementById("vsat").selectedIndex = 0;
}

function resetradio1(checkbox1) {
  let commentContainer = document.querySelector(".comment-container");
  commentContainer.style.display = "none";
  clear();
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
  var img = document.getElementById("image1");
  context.drawImage(img, 0, 10);
  //document.getElementById("yes").hidden=true;
  document.getElementById("yes6").hidden = true;
  document.getElementById("yes5").hidden = true;
  document.getElementById("ok").hidden = false;
  document.getElementById("ok1").hidden = false;
  document.getElementById("ok2").hidden = false;
  document.getElementById("pressure").hidden = false;
  document.getElementById("temperature").hidden = false;
  document.getElementById("p71").hidden = false;
  document.getElementById("p72").hidden = false;
  document.getElementById("p73").hidden = false;
  document.getElementById("p74").hidden = false;
  document.getElementById("p75").hidden = false;
  document.getElementById("p76").hidden = false;
  document.getElementById("p1").hidden = true;
  document.getElementById("p2").hidden = true;
  document.getElementById("p3").hidden = true;
  document.getElementById("p4").hidden = true;
  document.getElementById("p5").hidden = true;
  document.getElementById("p11").hidden = true;
  document.getElementById("p22").hidden = true;
  document.getElementById("p33").hidden = true;
  document.getElementById("p44").hidden = true;
  document.getElementById("p55").hidden = true;
  var buttons1 = document.querySelector(".buttons1");
  var radios = document.getElementsByName("ad_pack_id1");
  radios[0] = true;
  if (checkbox1.checked == true) {
    buttons1.style.display = "block";
  } else {
    buttons1.style.display = "none";
  }
  pressureIndexSet = 0;
  pressures = `<option value="">Select</option>`;

  dataSet.forEach(function (ele, index) {
    pressures += `<option value=${ele.id}>${ele.pressure}</option>`;
  });
  document.getElementById("pressure").innerHTML = pressures;

  document.getElementById(
    "temperature"
  ).innerHTML = `<option value="">Select</option>`;
}

function setcheckbox1() {
  var checkbox1 = document.getElementsByName("featured_ad1")[0];
  if (checkbox1.checked == false) {
    checkbox1.checked = true;
  }
}

var simstatus = 0;

function simstate() {
  document.getElementById("content").style.display = "none";
  const helpButton = document.getElementById("helpbutton");
  let commentContainer = document.querySelector(".comment-container");
  let variableSections = document.querySelector(".variables-sections");

  if (simstatus == 0) {
    simstatus = 1;
  } else if (simstatus == 1) {
    simstatus = 0;
  }

  // Ensure the canvas and temperature display remain visible
  document.getElementById("simscreen").style.display = "block";
  document.getElementById("p1").style.display = "block";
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
  }

  // Enable variable sections again
  if (variableSections) {
    variableSections.style.pointerEvents = "auto";
    variableSections.style.opacity = "1"; // Restore visibility
  }
}

document.addEventListener("DOMContentLoaded", function () {
  // Ensure content is hidden initially
  document.getElementById("content").style.display = "none";
});
