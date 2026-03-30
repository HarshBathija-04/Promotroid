# Pomotroid

**Owner**: Sravanthi Pathivada

Pomotroid is a simple, configurable, and visually pleasing Pomodoro timer. It helps you keep track of your work sessions and take breaks using the Pomodoro Technique.

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

You need the following installed on your machine:
- [Node.js](https://nodejs.org/) (v16 or higher is recommended)
- [Rust](https://www.rust-lang.org/) (for Tauri backend)

### Installation

1. Clone or download the repository to your local machine.
2. Open a terminal and navigate to the project root directory.
3. Install the necessary dependencies via NPM:

```bash
npm install
```

### Running the App Locally

To start the development server and the Tauri desktop application, run:

```bash
npm run tauri dev
```

Alternatively, to just run the web interface in your browser (Vite server), you can run:

```bash
npm run dev
```

### Building for Production

To build the compiled executable for your platform, run:

```bash
npm run tauri build
```

This will compile the SvelteKit frontend and package it safely inside a Rust executable.

### License

This project is licensed under the MIT License.
