let v1 = 2;
let v2 = 6;
//let R = 0.0287;
let R = 8.314;
let P1 = 1.1;
let P3 = 0.1;
let gamma = 1.667;

// var datapoints1 = [];
// var datapoints2 = [];
// var datapoints3 = [];
// var datapoints4 = [];

function dummy() {
  //ab 1st
  var datapoints1 = [];
  var datapoints2 = [];
  var datapoints3 = [];
  var datapoints4 = [];

  P2 = (P1 * v1) / v2;
  v3 = Math.pow(P2 / P3, 1 / gamma) * v2;
  v4 = Math.pow((P1 * Math.pow(v1, gamma)) / (P3 * v3), 1 / (gamma - 1));
  P4 = P1 * Math.pow(v1 / v4, gamma);

  W = P1 * v1 * Math.log(v2 / v1) + P3 * v3 * Math.log(v4 / v3);
  Q1 = P1 * v1 * Math.log(v2 / v1);
  Q2 = Q1 - W;
  eta = W / Q1;

  T1 = (P1 * v1) / R;
  T2 = (P3 * v3) / R;
  eta1 = 1 - T2 / T1;

  //ab 1st Isothermal Heat Addition
  for (i = v1; i <= v2; i = i + 0.01) {
    if (i === v1) {
      datapoints1.push({
        x: i,
        y: (P1 * v1) / i,
        indexLabel: "1",
        indexLabelBackgroundColor: "yellow",
      });
    } else {
      datapoints1.push({ x: i, y: (P1 * v1) / i });
    }
  }

  //bc 2nd Isentropic Expansion
  for (j = v2; j <= v3; j = j + 0.01) {
    if (j === v2) {
      datapoints2.push({
        x: j,
        y: (P2 * Math.pow(v2, gamma)) / Math.pow(j, gamma),
        indexLabel: "2",
        indexLabelBackgroundColor: "yellow",
      });
    } else {
      datapoints2.push({
        x: j,
        y: (P2 * Math.pow(v2, gamma)) / Math.pow(j, gamma),
      });
    }
  }

  //cd 3rd Isothermal Heat Removal
  for (k = v3; k >= v4; k = k - 0.01) {
    if (k === v3) {
      datapoints3.push({
        x: k,
        y: (P3 * v3) / k,
        indexLabel: "3",
        indexLabelBackgroundColor: "yellow",
      });
    } else {
      datapoints3.push({ x: k, y: (P3 * v3) / k });
    }
  }

  //da 4th Isentropic Compression
  for (m = v4; m >= v1; m = m - 0.01) {
    if (m === v4) {
      datapoints4.push({
        x: m,
        y: (P1 * Math.pow(v1, gamma)) / Math.pow(m, gamma),
        indexLabel: "4",
        indexLabelBackgroundColor: "yellow",
      });
    } else {
      datapoints4.push({
        x: m,
        y: (P1 * Math.pow(v1, gamma)) / Math.pow(m, gamma),
      });
    }
  }

  var data = [];
  data.push({
    type: "spline",
    xValueType: "Float",
    showInLegend: true,
    name: "Isothermal Heat Addition",
    markerSize: 1,
    toolTipContent: "<strong>P</strong>: {y}, <strong>V</strong>: {x}",
    dataPoints: datapoints1,
  });

  data.push({
    type: "spline",
    xValueType: "Float",
    showInLegend: true,
    name: "Isentropic Expansion",
    markerSize: 1,
    toolTipContent: "<strong>P</strong>: {y}, <strong>V</strong>: {x}",
    dataPoints: datapoints2,
  });
  data.push({
    type: "spline",
    xValueType: "Float",
    showInLegend: true,
    name: "Isothermal Heat Removal",
    markerSize: 1,
    toolTipContent: "<strong>P</strong>: {y}, <strong>V</strong>: {x}",
    dataPoints: datapoints3,
  });
  data.push({
    type: "spline",
    xValueType: "Float",
    showInLegend: true,
    name: "Isentropic Compression",
    markerSize: 1,
    toolTipContent: "<strong>P</strong>: {y}, <strong>V</strong>: {x}",
    dataPoints: datapoints4,
  });

  graphline("simscreen1", data, "Volume(m³)", "Pressure(kPa)");
}

function draw0() {
  document.getElementById("p1").innerHTML =
    "P<sub>1</sub> = " + P1.toFixed(2) + " kPa";
  document.getElementById("p2").innerHTML =
    "P<sub>2</sub> = " + P2.toFixed(2) + " kPa";
  document.getElementById("p3").innerHTML =
    "P<sub>3</sub> = " + P3.toFixed(2) + " kPa";
  document.getElementById("p4").innerHTML =
    "P<sub>4</sub> = " + P4.toFixed(2) + " kPa";
  document.getElementById("p5").innerHTML =
    "V<sub>1</sub> = " + v1.toFixed(2) + " m³";
  document.getElementById("p6").innerHTML =
    "V<sub>2</sub> = " + v2.toFixed(2) + " m³";
  document.getElementById("p7").innerHTML =
    "V<sub>3</sub> = " + v3.toFixed(2) + " m³";
  document.getElementById("p8").innerHTML =
    "V<sub>4</sub> = " + v4.toFixed(2) + " m³";
  document.getElementById("p9").innerHTML =
    "Q<sub>1</sub> = " + Q1.toFixed(2) + " kJ";
  document.getElementById("p10").innerHTML = "W = " + W.toFixed(2) + " kJ";
  document.getElementById("p11").innerHTML =
    "Q<sub>2</sub> = " + Q2.toFixed(2) + " kJ";
  document.getElementById("p12").innerHTML =
    "Efficiency = " + eta.toFixed(2) + "";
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

  v1 = 2;
  v2 = 6;
  //let R = 8.314;
  P1 = 1.1;
  P3 = 0.1;
  gamma = 1.667;
  dummy();
  draw0();

  //document.
}

function varchange() {
  // Variable r1 slider and number input types
  $("#l1slider").slider({ max: 1.5, min: 1.1, step: 0.1 }); // slider initialisation : jQuery widget
  $("#l1spinner").spinner({ max: 1.5, min: 1.1, step: 0.1 }); // number initialisation : jQuery widget

  $("#l2slider").slider({ max: 0.25, min: 0.1, step: 0.05 }); // slider initialisation : jQuery widget
  $("#l2spinner").spinner({ max: 0.25, min: 0.1, step: 0.05 }); // number initialisation : jQuery widget

  $("#l3slider").slider({ max: 5, min: 2, step: 0.5 }); // slider initialisation : jQuery widget
  $("#l3spinner").spinner({ max: 5, min: 2, step: 0.5 }); // number initialisation : jQuery widget

  $("#l4slider").slider({ max: 9, min: 6, step: 0.5 }); // slider initialisation : jQuery widget
  $("#l4spinner").spinner({ max: 9, min: 6, step: 0.5 }); // number initialisation : jQuery widget

  // $('#l5slider').slider({ max : 5, min : 2, step : 0.5});          // slider initialisation : jQuery widget
  // $('#l5spinner').spinner({ max : 5, min : 2, step :0.5 });           // number initialisation : jQuery widget

  // monitoring change in value and connecting slider and number
  // monitoring change in value and connecting slider and number
  // setting trace point coordinate arrays to empty on change of link length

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

  // Heat capacity Ratio r

  // $( "#l5slider" ).on(  "slide",  function( e, ui ) {$('#l5spinner').spinner("value",ui.value);varupdate();});
  // $( "#l5spinner" ).on( "spin",   function( e, ui ) {$('#l5slider').slider("value",ui.value);varupdate();});
  // $( "#l5spinner" ).on( "change", function() {varchange() } );
  // // travel_val($('#l1spinner').spinner("value"));
  P1 = $("#l1spinner").spinner("value");
  P3 = $("#l2spinner").spinner("value");
  v1 = $("#l3spinner").spinner("value");
  v2 = $("#l4spinner").spinner("value");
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
  v2 = Number($("#l4spinner").spinner("value"));
  //
  // $('#l5slider').slider("value", $('#l5spinner').spinner('value'));  //updating slider location with change in spinner(debug)
  // // gamma = Number(document.getElementById("l5spinner").value);
  // gamma = Number($('#l5spinner').spinner('value'));
  // console.log(P1, P3, v1, v2);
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
    instructions0: `Process 1-2 = Isothermal Heat Addition<br>
            Process 2-3 = Isentropic Expansion<br>
            Process 3-4 = Isothermal Heat Rejection<br>
            Process 4-1 = Isentropic Compression<br>
                P = Pressure<br>
                v = Volume<br>
                γ = Heat Capacity Ratio (or Adiabatic Index) = 1.667<br>
                T<sub>1</sub> = Temperature of the hot reservoir<br>
                T<sub>2</sub> = Temperature of the cold reservoir<br>
                Q<sub>1</sub> = Heat absorbed by the system<br>
                W = Work done by the system<br>
                Q<sub>2</sub> = Heat lost by the system`,

    formulae: `Process 1-2 -> Pv = constant<br>
            Process 2-3 -> Pv<sup>γ</sup> = constant<br>
            Process 3-4 -> Pv = constant<br>
            Process 4-1 -> Pv<sup>γ</sup> = constant<br>
             T<sub>1</sub> = P<sub>1</sub>v<sub>1</sub>/R<br>
                T<sub>2</sub> = P<sub>3</sub>v<sub>3</sub>/R<br>
                Q<sub>1</sub> = nRT<sub>1</sub>ln(v2/v1)<br>
                W = nRT<sub>1</sub>ln(v2/v1) + nRT<sub>2</sub>ln(v4/v3)<br>
                Q<sub>2</sub> = Q<sub>1</sub> - W<br>
                Efficiency = W/Q<sub>1</sub> = 1 - T<sub>2</sub>/T<sub>1</sub><br>`,
  };

  const tabStyles = {
    instructions0: { top: "51%", height: "auto", scrollable: false },
    instructions: { top: "57%", height: "330px", scrollable: true },
    formulae: { top: "44%", height: "auto", scrollable: false },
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
