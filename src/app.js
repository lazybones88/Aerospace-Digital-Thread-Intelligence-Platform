const state = await fetch("./data/sample-documents.json").then((response) => response.json());

const exampleSelect = document.querySelector("#exampleSelect");
const queryInput = document.querySelector("#queryInput");
const answer = document.querySelector("#answer");

const queryHandlers = [
  {
    label: "Which supplier quality issues are tied to hydraulic failures?",
    test: /supplier|hydraulic|quality/i,
    respond: () => {
      const issue = state.documents.find((document) => document.id === "supplier-quality-alert");
      const aircraft = state.entities.aircraft.filter((item) => item.status === "Grounded");
      return `<strong>${issue.title}</strong> connects supplier batch HVA-77-B to hydraulic actuator seal variance. Affected aircraft: ${aircraft.map((item) => item.id).join(", ")}. Recommended action: inspect actuators from the flagged batch before return-to-service approval.`;
    }
  },
  {
    label: "Show software revisions correlated with vibration events after Q3 2025.",
    test: /software|vibration|q3|2025/i,
    respond: () => {
      return "<strong>Flight Control Build FC-22.8</strong> appears in the vibration trend note for aircraft produced after Q3 2025. The signal is not conclusive, but the graph links FC-22.8, elevated nacelle vibration, and aircraft ADT-1047 and ADT-1052 for engineering review.";
    }
  },
  {
    label: "Which records are affected by the landing gear tolerance change?",
    test: /landing|gear|tolerance|change/i,
    respond: () => {
      return "<strong>Engineering Change EC-25-184</strong> affects landing gear brace LG-BR-442, manufacturing work instruction MWI-LG-19, supplier certificate SC-90014, and maintenance inspection task MIT-32-08.";
    }
  }
];

function renderStatus() {
  document.querySelector("#fleetCount").textContent = String(state.entities.aircraft.length + state.entities.components.length);
  document.querySelector("#riskCount").textContent = String(state.risks.length);
  document.querySelector("#docCount").textContent = String(state.documents.length);
  document.querySelector("#linkCount").textContent = String(state.relationships.length);
}

function renderExamples() {
  queryHandlers.forEach((handler, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = handler.label;
    exampleSelect.append(option);
  });
  queryInput.value = queryHandlers[0].label;
}

function renderGraph() {
  const graphCanvas = document.querySelector("#graphCanvas");
  const nodes = [
    ...state.entities.aircraft.map((item) => ({ type: "Aircraft", ...item })),
    ...state.entities.components.map((item) => ({ type: "Component", ...item })),
    ...state.entities.suppliers.map((item) => ({ type: "Supplier", ...item })),
    ...state.entities.software.map((item) => ({ type: "Software", ...item }))
  ];

  graphCanvas.innerHTML = nodes
    .map((node) => `<article class="node"><b>${node.id}</b><span>${node.type}: ${node.name || node.status}</span></article>`)
    .join("");
}

function renderDocuments() {
  const grid = document.querySelector("#documentsGrid");
  grid.innerHTML = state.documents
    .map((document) => {
      const chips = document.entities.map((entity) => `<span class="chip">${entity}</span>`).join("");
      return `<article class="document"><h3>${document.title}</h3><p>${document.summary}</p><div class="chips">${chips}</div></article>`;
    })
    .join("");
}

function renderRisks() {
  const grid = document.querySelector("#riskGrid");
  grid.innerHTML = state.risks
    .map((risk) => {
      return `<article class="risk-card risk-${risk.severity.toLowerCase()}"><h3>${risk.name}</h3><p>${risk.description}</p><div class="chips"><span class="chip">${risk.severity}</span><span class="chip">${risk.owner}</span></div></article>`;
    })
    .join("");
}

function runQuery() {
  const query = queryInput.value.trim();
  const handler = queryHandlers.find((candidate) => candidate.test.test(query));
  answer.innerHTML = handler
    ? handler.respond()
    : "The demo corpus can answer supplier-hydraulic, software-vibration, and landing-gear impact questions. Add more test documents to expand the reasoning surface.";
}

exampleSelect.addEventListener("change", () => {
  queryInput.value = queryHandlers[Number(exampleSelect.value)].label;
  runQuery();
});

document.querySelector("#runQuery").addEventListener("click", runQuery);
queryInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") runQuery();
});

renderStatus();
renderExamples();
renderGraph();
renderDocuments();
renderRisks();
runQuery();
