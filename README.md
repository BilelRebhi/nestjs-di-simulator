# NestJS Dependency Injection Simulation

A professional demonstration of **Dependency Injection (DI)** principles and **Modular Architecture** using the NestJS framework. This project simulates a computer system where various hardware components (CPU, Disk) interact through shared services (Power).

## 🚀 Overview

The primary goal of this project is to showcase how NestJS handles complex dependency trees and shared providers across multiple modules. By modeling a computer system, the application illustrates:

- **Singleton Services**: How `PowerService` acts as a shared resource.
- **Module Nesting**: How modules import and export providers to create a clean API.
- **Controller Orchestration**: How a single entry point coordinates multiple underlying services.

## 🏗️ Architecture

The project is structured into four distinct modules:

| Module | Responsibility | Dependencies |
| :--- | :--- | :--- |
| **Power** | The base provider that simulates power supply logic. | None |
| **CPU** | Handles compute logic and draws power for operations. | `PowerModule` |
| **Disk** | Manages data retrieval simulation and draws power. | `PowerModule` |
| **Computer** | The main entry point that integrates CPU and Disk functions. | `CpuModule`, `DiskModule` |

### Dependency Graph
```mermaid
graph TD
    ComputerController --> CpuService
    ComputerController --> DiskService
    CpuService --> PowerService
    DiskService --> PowerService
```

## 🛠️ Tech Stack

- **Framework**: [NestJS](https://nestjs.com/) (v11+)
- **Language**: TypeScript
- **Runtime**: Node.js
- **Platform**: Express

## 🚦 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <your-repo-url>

# Install dependencies
npm install
```

### Running the App
```bash
# Development mode (with watch)
npm run start:dev

# Production mode
npm run start
```

### Testing
Once the server is running, you can test the DI logic by making a request to the computer endpoint:
```bash
curl http://localhost:3000/computer
```

## 🧪 Key Features Demonstrated

- **`@Injectable()`**: Used to define providers that can be managed by the NestJS IoC container.
- **`exports` / `imports`**: Demonstrates how to make services available across different module boundaries.
- **Constructor Injection**: Showcases the standard way of injecting dependencies into controllers and services.

## 📝 License
This project is licensed under the MIT License.
