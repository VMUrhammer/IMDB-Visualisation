# Interactive SQL Network Graph (p5.js)

This project is an interactive network graph visualization built in JavaScript using p5.js. On launch, it fetches live data from a remote relational SQL database via a REST API, transforms the JSON payloads into autonomous objects, and maps out connections (edges) between them in real time.

When you hover over an entity or a node, the network dynamically highlights and maps the exact relationships.

---

## Note: Private University API
The source code connects to a restricted academic database server at Roskilde University (`tdb01.ruc.dk`). Because this server is protected by a firewall, the live API requests will fail if executed outside the university's network infrastructure. 

However, all core architecture, data-linkage algorithms, and OOP logic can be inspected directly in `sketch.js`.

---

## Key Features & Concepts Demonstrated
While keeping the codebase compact, this project highlights several fundamental software engineering skills:

- **Relational SQL Ingestion:** Executes advanced queries using `NATURAL JOIN` operations across three tables simultaneously (`person`, `casting`, `movie`) along with clean server-side data filtering.
- **Object-Oriented Programming (OOP):** Structures entity properties into decoupled classes (`personParticle` and `posterParticle`), managing individual velocity vectors, boundaries, and collision inversions.
- **Dynamic Edge Resolution:** Implements a real-time loop that constantly cross-examines data keys (60 times per second) to instantly find and draw connecting vectors between related entities.
- **Tactile UI Interactions:** Includes real-time state dampening (slowing node speed by 50% on hover) and dynamic UI text card rendering for intuitive data mapping.

---

## Tech Stack
- JavaScript (ES6+)
- p5.js (Graphics & Canvas Rendering Engine)
- SQL / REST API Integration
