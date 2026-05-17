# How to Use the Demo

This demo shows a simple version of an Aerospace Digital Thread Intelligence Platform. It is not a real aircraft system yet. It is a small working example that shows how aircraft records, supplier issues, software changes, maintenance risks, and engineering changes could be connected in one place.

## Open the Demo

Go to:

```text
http://localhost:4173
```

You should see a page called **Aerospace Intelligence Console**.

## What You Should See

At the top, you should see four summary numbers:

- **Fleet Objects**: aircraft and parts included in the demo.
- **Open Risks**: issues the system has found.
- **Documents**: sample test records loaded into the demo.
- **Graph Links**: connections between aircraft, parts, suppliers, software, and risks.

These numbers show that the demo has loaded its sample aerospace data.

## Ask a Question

In the **Ask the lifecycle graph** section, there is a question box and a **Run** button.

You can use one of the example questions, such as:

```text
Which supplier quality issues are tied to hydraulic failures?
```

Click **Run**.

You should see an answer that connects a supplier issue to a hydraulic actuator and an affected aircraft.

## Try the Example Questions

Use the dropdown on the right side of the question area to choose different example questions.

Try:

```text
Show software revisions correlated with vibration events after Q3 2025.
```

You should see an answer about a flight control software build and vibration events.

Try:

```text
Which records are affected by the landing gear tolerance change?
```

You should see an answer showing that one engineering change can affect manufacturing, supplier certification, maintenance, and inspection records.

## Look at the Knowledge Graph

Scroll to **Connected lifecycle entities**.

You should see simple boxes for aircraft, parts, suppliers, software, and engineering changes.

This section shows the main idea of the platform: information is not stored as isolated documents. It is connected so the system can reason across the aircraft lifecycle.

## Review the Test Documents

Scroll to **Test documents and extracted entities**.

You should see three sample records:

- A supplier quality alert.
- A fleet vibration trend note.
- An engineering change record.

Each document has tags underneath it. These tags are the important aircraft, part, supplier, software, or engineering change names that the system found in the document.

## Review the Risk Signals

Scroll to **Risk signals**.

You should see risk cards such as:

- Hydraulic Return-to-Service Exposure.
- Software-Vibration Correlation.
- Certification Evidence Refresh.

These show how connected data can turn into useful operational warnings.

## What This Demo Proves

This demo shows the basic product idea:

- Load aerospace records.
- Find important names and identifiers.
- Connect related aircraft, parts, suppliers, software, and engineering changes.
- Let a user ask plain-English questions.
- Show risks that would be hard to find if the records were spread across many disconnected systems.

## What This Demo Does Not Do Yet

This is an early prototype. It does not yet connect to real aerospace systems, real telemetry, real PLM software, real supplier systems, or real maintenance databases.

The next step would be to replace the sample data with real or larger public test data and add real search, graph storage, document parsing, and AI reasoning.
