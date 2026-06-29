var flag = true;
var step = 0;

let v1 = 11;
let v3 = 13;
let R = 0.287;
let Cp = 1.005;
let Cv = 0.718;
let P1 = 6;
let P3 = 50;
//let gamma = 1.7;

function dummy() {
  //ab 1st
  var datapoints1 = [];
  var datapoints2 = [];
  var datapoints3 = [];
  var datapoints4 = [];
  P2 = P3;
  P4 = P1;
  v2 = (P1 * v1) / P2;
  v4 = (P3 * v3) / P4;
  T1 = (P1 * v1) / R;
  T2 = T1;
  T3 = (P3 * v3) / R;
  T4 = T3;
  Qin = R * T3 * Math.log(P2 / P1);
  Qout = R * T1 * Math.log(P2 / P1);
  W12 = -R * T1 * Math.log(P2 / P1);
  W23 = R * (T3 - T2);
  W34 = R * T3 * Math.log(P2 / P1);
  W41 = R * (T1 - T4);
  Wnet = W12 + W23 + W34 + W41;
  ef = 1 - T1 / T3;

  for (i = v3; i <= (P3 * v3) / P1; i = i + 0.01) {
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

  for (j = (P1 * v1) / P3; j <= v3; j = j + 0.01) {
    if (j == (P1 * v1) / P3) {
      datapoints2.push({
        x: j,
        y: P3,
        indexLabel: "2",
        indexLabelBackgroundColor: "yellow",
      });
    } else {
      datapoints2.push({ x: j, y: P3 });
    }
  }

  for (k = (P1 * v1) / P3; k <= v1; k = k + 0.01) {
    if (k == (P1 * v1) / P3) {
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

  for (m = v1; m <= (P3 * v3) / P1; m = m + 0.01) {
    if (m == v1) {
      datapoints4.push({
        x: m,
        y: P1,
        indexLabel: "1",
        indexLabelBackgroundColor: "yellow",
      });
    } else {
      datapoints4.push({ x: m, y: P1 });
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
    name: "Constant Pressure Regeneration",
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
    name: "Constant Pressure Regeneration",
    markerSize: 1,
    dataPoints: datapoints4,
  });

  graphline("simscreen1", data, "Volume(m³/kg)", "Pressure(kPa)");
}

function draw0() {
  var canvas = document.getElementById("simscreen");
  ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 800, 500);

  document.getElementById("p1").innerHTML =
    "P<sub>1</sub> = " + $("#l1spinner").spinner("value") + " kPa";
  document.getElementById("p2").innerHTML = "P<sub>2</sub> = " + P2 + " kPa";
  document.getElementById("p3").innerHTML =
    "P<sub>3</sub> = " + $("#l2spinner").spinner("value") + " kPa";
  document.getElementById("p4").innerHTML = "P<sub>4</sub> = " + P4 + " kPa";
  document.getElementById("p5").innerHTML =
    "v<sub>1</sub> = " + $("#l3spinner").spinner("value") + " m<sup>3</sup>/kg";
  document.getElementById("p6").innerHTML =
    "v<sub>2</sub> = " + v2.toFixed(2) + " m<sup>3</sup>/kg";
  document.getElementById("p7").innerHTML =
    "v<sub>3</sub> = " + $("#l4spinner").spinner("value") + " m<sup>3</sup>/kg";
  document.getElementById("p8").innerHTML =
    "v<sub>4</sub> = " + v4.toFixed(2) + " m<sup>3</sup>/kg";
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

  v1 = 9;
  v3 = 7;
  //let R = 8.314;
  P1 = 3;
  P3 = 8;
  //gamma = 1.5;
  dummy();
  draw0();

  //document.
}

function varchange() {
  // Variable r1 slider and number input types
  $("#l1slider").slider({ max: 4.0, min: 3, step: 0.01 }); // slider initialisation : jQuery widget
  $("#l1spinner").spinner({ max: 4.0, min: 3, step: 0.01 }); // number initialisation : jQuery widget

  $("#l2slider").slider({ max: 11.0, min: 8, step: 0.01 }); // slider initialisation : jQuery widget
  $("#l2spinner").spinner({ max: 11.0, min: 8, step: 0.01 }); // number initialisation : jQuery widget

  $("#l3slider").slider({ max: 11, min: 9, step: 0.01 }); // slider initialisation : jQuery widget
  $("#l3spinner").spinner({ max: 11, min: 9, step: 0.01 }); // number initialisation : jQuery widget

  $("#l4slider").slider({ max: 11, min: 7, step: 0.01 }); // slider initialisation : jQuery widget
  $("#l4spinner").spinner({ max: 11, min: 7, step: 0.01 }); // number initialisation : jQuery widget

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

//================================================//

function help() {
  document.getElementById("grid-container").style.display = "none";
  document.getElementById("comment-container").style.display = "none";
  document.getElementById("helpbuttons").style.display = "grid";
  document.getElementById("content").style.display = "grid";

  // Add help-mode class to adjust height via CSS
  document.getElementById("canvas-container").classList.add("help-mode");

  const helpButton = document.getElementById("helpbutton");
  helpButton.style.pointerEvents = "none";
  helpButton.style.opacity = "0.5";

  const instructionsTab0 = document.getElementById("instructionsBtn0");
  if (instructionsTab0) {
    instructionsTab0.click();
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".btns");
  const displayText = document.getElementById("displayText");
  const contentDiv = document.getElementById("content");

  const contentMapping = {
    instructions0: `Process 1-2 = Isothermal Compression<br>
      Process 2-3 = Constant Pressure Regeneration (internal heat transfer from the working fluid to the regenerator)<br>
      Process 3-4 = Isothermal Expansion<br>
      Process 4-1 = Constant Pressure Regeneration (internal heat transfer from the regenerator back to the working fluid)<br>
      P = Pressure<br>
      v = Volume<br>
      T = Temperature (K)<br>
      Q<sub>in</sub> = Heat addition from external source<br>
      Q<sub>out</sub> = Heat rejection to external sink<br>
      W<sub>net</sub> = Net work output<br>
      R (Gas constant of air) = 0.287 kJ/kg.K<br>
      C<sub>p</sub> (Specific heat of air at constant pressure) = 1.005 kJ/kg.K<br>
      C<sub>v</sub> (Specific heat of air at constant volume) = 0.718 kJ/kg.K<br>
      Efficiency (╖) = Efficiency of Ericsson Cycle<br>`,

    formulae: `Process 1-2 -> Pv = constant or T = constant<br>
      Process 2-3 -> P = constant<br>
      Process 3-4 -> Pv = constant or T = constant<br>
      Process 4-1 -> P = constant<br>
      Q<sub>in</sub> = R*T3*ln(P<sub>2</sub>/P<sub>1</sub>)<br>
      Q<sub>out</sub> = R*T1*ln(P<sub>2</sub>/P<sub>1</sub>)<br>
      W<sub>net</sub> = -R*T1*ln(P2/P1) + R(T3-T2) + R*T3*ln(P2/P1) + R(T1-T4)<br>
      Efficiency = 1-T<sub>1</sub>/T<sub>3</sub><br>`,
  };

  const tabStyles = {
    instructions0: { top: "50%", height: "auto", scrollable: false },
    instructions: { top: "57%", height: "330px", scrollable: true },
    formulae: { top: "40%", height: "auto", scrollable: false },
  };

  function showContent(tab) {
    tabs.forEach((t) => {
      t.classList.remove("active");
      t.style.borderColor = "";
      t.style.backgroundColor = "";
    });

    tab.classList.add("active");
    tab.style.borderColor = "#1c8a8a";
    tab.style.backgroundColor = "#1c8a8a";

    const tabId = tab.id.replace("Btn", "").toLowerCase();
    const content = contentMapping[tabId];
    const style = tabStyles[tabId];

    if (content && style) {
      displayText.innerHTML = content;
      contentDiv.style.display = "grid";
      contentDiv.style.top = style.top;
      contentDiv.style.height = style.height;

      contentDiv.classList.toggle("scrollable", style.scrollable);
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => showContent(tab));
  });

  // Show "instructions0" by default
  showContent(document.getElementById("instructionsBtn0"));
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

function simstateFirst() {
  document.getElementById("grid-container").style.display = "grid";
  document.getElementById("comment-container").style.display = "grid";
  document.getElementById("helpbuttons").style.display = "none";
  document.getElementById("content").style.display = "none";

  const helpButton = document.getElementById("helpbutton");

  helpButton.style.pointerEvents = "auto";
  helpButton.style.opacity = "1";

  document.getElementById("canvas-container").classList.remove("help-mode");
}
