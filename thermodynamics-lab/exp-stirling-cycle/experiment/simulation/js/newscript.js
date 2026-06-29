var flag = true;
var step = 0;

let v1 = 5;
let v3 = 15;
let R = 0.287;
let Cp = 1.005;
let Cv = 0.718;
let P1 = 50;
let P3 = 4;
//let gamma = 1.5;

function dummy() {
  //ab 1st
  var datapoints1 = [];
  var datapoints2 = [];
  var datapoints3 = [];
  var datapoints4 = [];
  v2 = v3;
  v4 = v1;
  P2 = (P1 * v1) / v3;
  P4 = (P3 * v3) / v1;
  T1 = (P1 * v1) / R;
  T2 = (P2 * v2) / R;
  T3 = (P3 * v3) / R;
  T4 = (P4 * v4) / R;
  Qout = R * T1 * Math.log(v1 / v2);
  Qin = R * T3 * Math.log(v4 / v3);
  W34 = R * T3 * Math.log(v4 / v3);
  W23 = 0;
  W12 = R * T1 * Math.log(v2 / v1);
  W41 = 0;
  Wnet = W12 + W23 + W34 + W41;
  ef = 1 - T1 / T3;

  //ab 1st
  for (i = v3; i <= v1; i = i + 0.01) {
    if (i == v3) {
      datapoints1.push({
        x: i,
        y: (P3 * v3) / i,
        indexLabel: "3",
        indexLabelBackgroundColor: "yellow",
      });
    } else {
      datapoints1.push({ x: i, y: (P3 * v3) / i });
    }
  }

  //bc 2nd
  //for(j = Math.pow(T2/T1, 1/(gamma-1))*v2; j<=v2; j++) {
  for (j = (P1 * v1) / v3; j <= P3; j = j + 0.01) {
    if (j == (P1 * v1) / v3) {
      datapoints2.push({
        x: v3,
        y: j,
        indexLabel: "2",
        indexLabelBackgroundColor: "yellow",
      });
    } else {
      datapoints2.push({ x: v3, y: j });
    }
  }

  //cd 3rd
  for (k = v3; k <= v1; k = k + 0.01) {
    if (k == v3) {
      datapoints1.push({
        x: i,
        y: (P3 * v3) / i,
        indexLabel: "4",
        indexLabelBackgroundColor: "yellow",
      });
    } else {
      datapoints3.push({ x: k, y: (P1 * v1) / k });
    }
  }

  //da 4th
  //for(m=2; m<=Math.pow(T1/T2, 1/(gamma-1))*v1; m++){
  for (m = P1; m <= (P3 * v3) / v1; m = m + 0.01) {
    if (m == P1) {
      datapoints3.push({
        x: k,
        y: (P1 * v1) / k,
        indexLabel: "1",
        indexLabelBackgroundColor: "yellow",
      });
    } else {
      datapoints4.push({ x: v1, y: m });
    }
  }

  var data = [];
  data.push({
    type: "spline",
    xValueType: "Float",
    showInLegend: true,
    name: "Isothermal Expansion",
    markerSize: 1,
    dataPoints: datapoints1,
  });

  data.push({
    type: "line",
    xValueType: "Float",
    showInLegend: true,
    name: "Constant Volume Regeneration",
    markerSize: 1,
    dataPoints: datapoints2,
  });
  data.push({
    type: "spline",
    xValueType: "Float",
    showInLegend: true,
    name: "Isothermal Compression",
    markerSize: 1,
    dataPoints: datapoints3,
  });
  data.push({
    type: "line",
    xValueType: "Float",
    showInLegend: true,
    name: "Constant Volume Regeneration",
    markerSize: 1,
    dataPoints: datapoints4,
  });

  graphline("simscreen1", data, "Volume(m³/kg)", "Pressure(kPa)");
}

function graphline(canvasId, data, xAxisTitle, yAxisTitle) {
  var chart = new CanvasJS.Chart(canvasId, {
    zoomEnabled: true, // Enable zooming
    panEnabled: true, // Enable panning
    legend: {
      verticalAlign: "top",
      horizontalAlign: "center",
      fontSize: 14,
    },
    axisX: {
      title: xAxisTitle,
      titleFontSize: 18,
    },
    axisY: {
      title: yAxisTitle,
      titleFontSize: 18,
    },
    data: data,
  });

  chart.render();
}

function draw0() {
  var canvas = document.getElementById("simscreen");
  ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 800, 500);

  document.getElementById("p1").innerHTML =
    "P<sub>1</sub> = " + $("#l1spinner").spinner("value") + " kPa";
  document.getElementById("p2").innerHTML =
    "P<sub>2</sub> = " + P2.toFixed(2) + " kPa";
  document.getElementById("p3").innerHTML =
    "P<sub>3</sub> = " + $("#l2spinner").spinner("value") + " kPa";
  document.getElementById("p4").innerHTML =
    "P<sub>4</sub> = " + P4.toFixed(2) + " kPa";
  document.getElementById("p5").innerHTML =
    "v<sub>1</sub> = " + $("#l3spinner").spinner("value") + " m<sup>3</sup>/kg";
  document.getElementById("p6").innerHTML =
    "v<sub>2</sub> = " + v2 + " m<sup>3</sup>/kg";
  document.getElementById("p7").innerHTML =
    "v<sub>3</sub> = " + $("#l4spinner").spinner("value") + " m<sup>3</sup>/kg";
  document.getElementById("p8").innerHTML =
    "v<sub>4</sub> = " + v4 + " m<sup>3</sup>/kg";
  document.getElementById("p9").innerHTML =
    "Q<sub>in</sub> =" + Qin.toFixed(2) + "kJ/kg";
  document.getElementById("p10").innerHTML =
    "Q<sub>out</sub> =" + Qout.toFixed(2) + "kJ/kg";
  document.getElementById("p11").innerHTML =
    "W<sub>net</sub>=" + Wnet.toFixed(2) + "kJ/kg";
  document.getElementById("p12").innerHTML = "Efficiency = " + ef.toFixed(2);
}

function varinit() {
  varchange();
  //Variable r1 slider and number input types
  $("#l1slider").slider("value", 0);
  $("#l1spinner").spinner("value", 0);
  $("#l2slider").slider("value", 0);
  $("#l2spinner").spinner("value", 0);
  $("#l3slider").slider("value", 0);
  $("#l3spinner").spinner("value", 0);
  $("#l4slider").slider("value", 0);
  $("#l4spinner").spinner("value", 0);
  // $('#l5slider').slider("value", 0);
  // $('#l5spinner').spinner("value", 0);

  v1 = 15;
  v3 = 5;
  //let R = 8.314;
  P1 = 4;
  P3 = 50;
  //gamma = 1.5;
  dummy();
  draw0();

  //document.
}

function varchange() {
  // Variable r1 slider and number input types
  $("#l1slider").slider({ max: 6, min: 4, step: 0.01 }); // slider initialisation : jQuery widget
  $("#l1spinner").spinner({ max: 6, min: 4, step: 0.01 }); // number initialisation : jQuery widget

  $("#l2slider").slider({ max: 60.0, min: 50, step: 0.01 }); // slider initialisation : jQuery widget
  $("#l2spinner").spinner({ max: 60.0, min: 50, step: 0.01 }); // number initialisation : jQuery widget

  $("#l3slider").slider({ max: 18, min: 15, step: 0.01 }); // slider initialisation : jQuery widget
  $("#l3spinner").spinner({ max: 18, min: 15, step: 0.01 }); // number initialisation : jQuery widget

  $("#l4slider").slider({ max: 6, min: 5, step: 0.01 }); // slider initialisation : jQuery widget
  $("#l4spinner").spinner({ max: 6, min: 5, step: 0.01 }); // number initialisation : jQuery widget

  //Cold reservoir T1
  $("#l1slider").on("slide", function (e, ui) {
    $("#l1spinner").spinner("value", ui.value);
    varupdate();
  });
  $("#l1spinner").on("spin", function (e, ui) {
    $("#l1slider").slider("value", ui.value);
    varupdate();
  });
  $("#l1spinner").on("change", function () {
    varchange();
  });

  // Hot reservoir T2

  $("#l2slider").on("slide", function (e, ui) {
    $("#l2spinner").spinner("value", ui.value);
    varupdate();
  });
  $("#l2spinner").on("spin", function (e, ui) {
    $("#l2slider").slider("value", ui.value);
    varupdate();
  });
  $("#l2spinner").on("change", function () {
    varchange();
  });

  // Volume v1

  $("#l3slider").on("slide", function (e, ui) {
    $("#l3spinner").spinner("value", ui.value);
    varupdate();
  });
  $("#l3spinner").on("spin", function (e, ui) {
    $("#l3slider").slider("value", ui.value);
    varupdate();
  });
  $("#l3spinner").on("change", function () {
    varchange();
  });

  //Volume v2

  $("#l4slider").on("slide", function (e, ui) {
    $("#l4spinner").spinner("value", ui.value);
    varupdate();
  });
  $("#l4spinner").on("spin", function (e, ui) {
    $("#l4slider").slider("value", ui.value);
    varupdate();
  });
  $("#l4spinner").on("change", function () {
    varchange();
  });

  // // // travel_val($('#l1spinner').spinner("value"));
  P1 = $("#l1spinner").spinner("value");
  P3 = $("#l2spinner").spinner("value");
  v1 = $("#l3spinner").spinner("value");
  v3 = $("#l4spinner").spinner("value");
  varupdate();
}

function varupdate() {
  $("#l1slider").slider("value", $("#l1spinner").spinner("value"));
  // P1= Number(document.getElementById("l1spinner").value); //updating slider location with change in spinner(debug)
  P1 = Number($("#l1spinner").spinner("value")); //updating slider location with change in spinner(debug)

  $("#l2slider").slider("value", $("#l2spinner").spinner("value")); //updating slider location with change in spinner(debug)
  // P3= Number(document.getElementById("l2spinner").value); //updating slider location with change in spinner(debug)
  P3 = Number($("#l2spinner").spinner("value")); //updating slider location with change in spinner(debug)

  $("#l3slider").slider("value", $("#l3spinner").spinner("value")); //updating slider location with change in spinner(debug)
  // v1 = Number(document.getElementById("l3spinner").value);
  v1 = Number($("#l3spinner").spinner("value"));

  $("#l4slider").slider("value", $("#l4spinner").spinner("value")); //updating slider location with change in spinner(debug)
  // v3 = Number(document.getElementById("l4spinner").value);
  v3 = Number($("#l4spinner").spinner("value"));
  //
  // $('#l5slider').slider("value", $('#l5spinner').spinner('value'));  //updating slider location with change in spinner(debug)
  // // gamma = Number(document.getElementById("l5spinner").value);
  // gamma = Number($('#l5spinner').spinner('value'));
  console.log(P1, P3, v1, v3);
  dummy();
  draw0();
}

var helpClicked = false; // Track if Help button was clicked
function help() {
  helpClicked = true;
  let canvasContainer = document.getElementById("canvas-container");
  let canvas = document.getElementById("simscreen");
  let canvas1 = document.getElementById("simscreen1");

  // let tempElement = document.getElementById("p1");
  let helpButtons = document.getElementById("helpbuttons");
  let helpButton = document.getElementById("helpbutton");
  let instructionsTab = document.getElementById("instructionsBtn");
  let commentContainer = document.querySelector(".comment-container");
  let variableSections = document.querySelector(".variables-sections");
  let variableIcon = document.getElementById("variablesIcon");

  if (canvasContainer) {
    canvasContainer.style.height = "420px"; // Dynamically set height to 420px
  }

  if (canvas && helpButtons && helpButton) {
    // Hide elements
    canvas.style.display = "none";
    canvas1.style.display = "none";
    // tempElement.style.display = "none";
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

    if (variableIcon) {
      variableIcon.style.opacity = "0.5";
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
    instructions: `Process 1-2 = Isothermal Compression<br>
            Process 2-3 = Constant Volume Regeneration (internal heat transfer from the working
fluid to the regenerator)<br>
            Process 3-4 = Isothermal Expansion<br>
            Process 4-1 = Constant Volume Regeneration (internal heat transfer from the
regenerator back to the working fluid)<br>
                P = Pressure<br>
                v = Volume<br>
                T = Temperature (K)<br>
                Q<sub>in</sub> = Heat addition from external source<br>
                        Q<sub>out</sub> = Heat rejection to external sink<br>
                        W<sub>net</sub> = Net work output<br>
                        R (Gas constant of air) = 0.287 kJ/kg.K<br>
                        C<sub>p</sub> (Specific heat of air at constant pressure) = 1.005 kJ/kg.K<br>
                        C<sub>v</sub> (Specific heat of air at constant volume) = 0.718 kJ/kg.K<br>
                Efficiency (╖) = Efficiency of Stirling Cycle`,
    formulae: `Process 1-2 -> Pv = constant or T = constant<br>
            Process 2-3 -> v = constant<br>
            Process 3-4 -> Pv = constant or T = constant<br>
            Process 4-1 -> v = constant<br>
                Q<sub>in</sub> = R*T3*ln(v<sub>4</sub>/v<sub>3</sub>)<br>
                        Q<sub>out</sub> = R*T1*ln(v<sub>1</sub>/v<sub>2</sub>)<br>
                        W<sub>net</sub> = R*T3*ln(v4/v3) - R*T1*ln(v1/v2)<br>
                Efficiency = 1-T<sub>1</sub>/T<sub>3</sub>`,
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

      if (tabId === "instructions") {
        contentDiv.style.top = "57%";
        contentDiv.style.height = "370px"; // Fixed height for lengthy content
        contentDiv.classList.add("scrollable"); // Add grey scrollbar
      }
      // else if (tabId === "statement") {
      //   contentDiv.style.top = "43%";
      //   contentDiv.style.height = "250px"; // Fixed height for lengthy content
      //   contentDiv.classList.add("scrollable"); // Add grey scrollbar
      // }
      else if (tabId === "formulae") {
        contentDiv.style.top = "38%";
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

var simstatus = 0;
function simstate() {
  let canvasContainer = document.getElementById("canvas-container");
  document.getElementById("content").style.display = "none";
  const helpButton = document.getElementById("helpbutton");
  let commentContainer = document.querySelector(".comment-container");
  let variableSections = document.querySelector(".variables-sections");
  let variableIcon = document.getElementById("variablesIcon");
  if (canvasContainer) {
    canvasContainer.style.height = "570px"; // Dynamically set height to 420px
  }

  if (simstatus == 0) {
    simstatus = 1;
  } else if (simstatus == 1) {
    simstatus = 0;
  }

  // Ensure the canvas and temperature display remain visible
  document.getElementById("simscreen1").style.display = "block";
  // document.getElementById("p1").style.display = "block";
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
    commentContainer.style.display = "flex"; // Show the container
    if (helpClicked) {
      commentContainer.style.marginTop = "135px"; // Apply margin only if help was clicked first
    }
  }

  // Enable variable sections again
  if (variableSections) {
    variableSections.style.pointerEvents = "auto";
    variableSections.style.opacity = "1"; // Restore visibility
  }

  if (variableIcon) {
    variableIcon.style.pointerEvents = "auto";
    variableIcon.style.opacity = "1";
  }
}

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
