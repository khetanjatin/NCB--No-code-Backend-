# NCB - No Code Backend

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Status](https://img.shields.io/badge/status-active-success.svg)
![Platform](https://img.shields.io/badge/platform-Electron-47848F.svg)

> Build, deploy, and scale backend APIs without writing a single line of code - powered by AI assistance and visual workflow design.
<div align="center">
  <img src="./public/image.png" alt="NCB Project" width="1000"/>
</div>

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Getting Started](#getting-started)
- [Installation](#installation)
- [Configuration](#configuration)
- [Architecture](#architecture)
- [Node-Based Workflow System](#node-based-workflow-system)
- [AI Integration](#ai-integration)
- [Usage Examples](#usage-examples)
- [Project Structure](#project-structure)
- [Team](#team)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

**NCB (No Code Backend)** is a desktop application that empowers both technical and non-technical users to build complete backend systems through an intuitive visual interface. Unlike traditional no-code platforms that rely heavily on AI black-box solutions, NCB strikes the perfect balance between AI assistance and human control.

### 🎓 Academic Project

**Team Pioneer:**
- Jatin Khetan (2315800039) - Project Lead & Full Stack Developer
- Arjun Singh Rajput (2315800015) - Backend Database Developer
- Parth Garg (2315800060) - Documentation & Research Lead with Templated
- Akshat Goel (2315520002) - Worked on the testing Platform
- Abhishek Yadav (2315520001) - Worked on Code Editor


### The Problem We Solve

Despite the rapid growth of AI-driven no-code platforms, critical challenges remain:

- ❌ **Over-reliance on AI**: Many platforms generate incorrect, unoptimized, or hard-to-maintain code
- ❌ **Lack of Structure**: Non-technical users struggle with errors due to poor validation
- ❌ **Unpredictable Results**: Complete AI dependence leads to unreliable projects
- ❌ **No Control**: Users can't customize or understand what's being generated

### Our Solution

NCB provides:

- ✅ **AI as an Assistant, Not a Dependency**: AI suggests templates and validates workflows while keeping users in control
- ✅ **Error-Free Outputs**: Rule-based validation ensures reliable, production-ready code
- ✅ **Full Customization**: Modify, extend, and export projects to suit your exact needs
- ✅ **Fast Development**: Go from idea to deployment in minutes, not days

## ✨ Key Features

| Feature | Description | Status |
|---------|-------------|--------|
| **AI Template Generator** | Generate starter backend routes, database models, and controllers from natural language prompts | ✅ Completed |
| **Visual Workflow Builder** | Drag-and-drop interface to design API flows, CRUD operations, and data pipelines using React Flow | ✅ Completed |
| **Database Integration** | Connect to SQL/NoSQL databases with auto-generated schemas | ✅ Completed |
| **Validation & Rules Engine** | Ensures AI-generated code adheres to best practices and security standards | ✅ Completed |
| **Node-Based Architecture** | Build complex workflows using API, Database, Transformation, Validation, and Response nodes | ✅ Completed |
| **Code Export** | Export generated backend as clean, modular Node.js/Express code | ✅ Completed |
| **Template Library** | Pre-built templates for authentication, CRUD, payments, and more | ✅ Completed |
| **Real-time Preview** | Test APIs directly within the application | ✅ Completed |

## 🚀 Getting Started

### Prerequisites

- **Node.js** 16.x or higher
- **npm** or **yarn** package manager
- **Gemini API Key** (for AI features)
- **Groq API Key** (for AI features)

### Quick Start

**No sign-up required!** Get started in 3 simple steps:

```bash
# 1. Clone the repository
git clone https://github.com/team-ncb/ncb-backend.git
cd ncb-backend

# 2. Install dependencies
npm install

# 3. Set up environment variables (see Configuration below)

# 4. Start the Electron app
npm run dev
```

The NCB desktop application will launch automatically! 🎉

## 💻 Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/team-ncb/ncb-backend.git
cd ncb-backend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the project root:

```env
# AI Integration (Required)
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
NEXT_PUBLIC_GROQ_KEY=your_groq_api_key_here
```

**Getting API Keys:**
- **Gemini API**: Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
- **Groq API**: Visit [Groq Console](https://console.groq.com/keys)

### Step 4: Run the Application

```bash
npm run dev
```

The Electron desktop application will start, and you can begin building your backend!

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_GEMINI_API_KEY` | Google Gemini API key for AI template generation | Yes |
| `NEXT_PUBLIC_GROQ_KEY` | Groq API key for enhanced AI processing | Yes |

### Database Configuration


## 🏗️ Architecture

NCB uses a **node-based workflow system** where each node represents a functional block. Connections between nodes define the execution flow, enabling visual design of complete backend logic.

```
┌─────────────────────────────────────────────────────────┐
│           Frontend (React + Electron)                   │
│  ┌─────────────────────────────────────────────────┐   │
│  │    Visual Workflow Builder (React Flow)         │   │
│  └─────────────────────────────────────────────────┘   │
└───────────────────────┬─────────────────────────────────┘
                        │
┌───────────────────────▼─────────────────────────────────┐
│              Workflow Engine                            │
│  • Parses nodes and connections                         │
│  • Manages execution order                              │
│  • Enforces validation rules                            │
└───────────────────────┬─────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
┌───────▼──────┐ ┌─────▼──────┐ ┌─────▼──────┐
│  AI Layer    │ │  Backend   │ │  Storage   │
│  (Gemini +   │ │  Runtime   │ │   Layer    │
│   Groq)      │ │  (Node.js/ │ │  (LowDB/   │
│              │ │   Express) │ │   LokiJS)  │
└──────────────┘ └────────────┘ └────────────┘
```

### Core Components

1. **Frontend Layer**: React-based UI with Electron wrapper for desktop application
2. **Workflow Engine**: Parses and executes node-based workflows
3. **AI Layer**: Gemini and Groq for intelligent code generation
4. **Backend Runtime**: Node.js/Express for API execution
5. **Storage Layer**: LowDB and LokiJS for workflow persistence

## 🔗 Node-Based Workflow System

NCB uses six primary node types to build backend workflows:

### 1. API Node
Defines an API endpoint with method, path, parameters, and authentication.

```javascript
{
  "type": "API",
  "method": "POST",
  "path": "/api/users",
  "auth": true,
  "parameters": ["name", "email", "password"]
}
```

### 2. Response Node
Sends responses with status codes, headers, templates, caching, and CORS.

```javascript
{
  "type": "Response",
  "statusCode": 200,
  "headers": {"Content-Type": "application/json"},
  "caching": true,
  "cors": true
}
```

### 3. Database Node
Connects and integrates workflows with SQL/NoSQL databases.

```javascript
{
  "type": "Database",
  "operation": "INSERT",
  "table": "users",
  "fields": ["name", "email", "password_hash"]
}
```

### 4. Transformation Node
Applies business logic (map, filter, sort, aggregate, format) to data.

```javascript
{
  "type": "Transformation",
  "operations": ["map", "filter"],
  "logic": "user => user.age > 18"
}
```

### 5. Validation Node
Ensures data integrity using rules (required, pattern, type, range, custom).

```javascript
{
  "type": "Validation",
  "rules": {
    "email": {"required": true, "pattern": "email"},
    "age": {"type": "number", "range": [0, 120]}
  }
}
```

### 6. Connection
Defines linkage between nodes, controlling workflow execution order.

```javascript
{
  "from": "api_node_1",
  "to": "validation_node_1",
  "condition": "success"
}
```

## 🤖 AI Integration

NCB uses a hybrid AI approach combining **Google Gemini** and **Groq** for intelligent code generation:

### AI Template Generator

Convert natural language to backend code:

```
User Input: "Create a user authentication system with JWT tokens"

AI Output: 
✓ User registration endpoint
✓ Login endpoint with JWT generation
✓ Password hashing with bcrypt
✓ Authentication middleware
✓ User model schema
```

### AI-Assisted Validation

- Validates generated code against best practices
- Ensures security compliance (SQL injection prevention, XSS protection)
- Checks for logical consistency
- Suggests optimizations

### Limitations

The AI layer is designed to **assist, not replace** human judgment:
- AI suggestions are validated by rule-based engines
- Users maintain full control over final code
- Transparent generation process shows what AI created
- All outputs can be modified manually

## 📖 Usage Examples

### Example 1: Creating a Simple CRUD API

1. **Start with AI Prompt**
   ```
   "Create a basic todo API with CRUD operations"
   ```

2. **Refine in Visual Editor**
   - Add validation nodes for input sanitization
   - Configure database operations
   - Set up response formatting

3. **Test & Export**
   - Test endpoints within the app
   - Export as Node.js/Express project
   - Deploy to your server

### Example 2: Building Authentication System

1. **Use Template Library**
   - Select "JWT Authentication" template
   - Customize user fields
   - Configure token expiration

2. **Add Custom Logic**
   - Add email verification flow
   - Implement password reset
   - Add rate limiting

3. **Deploy**
   - One-click local deployment
   - Export for cloud deployment

## 📁 Project Structure

```
ncb-backend/
├── src/
│   ├── components/        # React components
│   │   ├── WorkflowBuilder/
│   │   ├── NodeEditor/
│   │   └── AIPrompt/
│   ├── engine/           # Workflow execution engine
│   ├── ai/               # AI integration modules
│   ├── validators/       # Validation rules
│   └── utils/            # Helper functions
├── electron/             # Electron main process
├── public/              # Static assets
├── tests/               # Test suites
├── docs/                # Documentation
├── .env.example         # Environment variables template
├── package.json
└── README.md
```

## 👥 Team

### Development Team (Team CE01)

| Name                   | Role                                | Responsibilities                                                                     
| ---------------------- | ----------------------------------- | ------------------------------------------------------------------------------------ 
| **Jatin Khetan**       | Project Lead & Full Stack Developer | System architecture, code generation engine, AI integration, deployment              | 
| **Arjun Singh Rajput** | Backend Developer                   | Visual workflow editor, database layer, validation logic, testing                    | 
| **Parth Garg**         | Documentation & Research Lead       | Technical documentation, competitive analysis, architecture diagrams                 |
| **Akshat Goel**        | QA & Testing Engineer               | Developed testing platform, automated test scenarios, debugging & performance checks | 
| **Abhishek Yadav**     | Frontend Engineer                   | Implemented code editor, UI/UX improvements, component-level integration             | 


### Contact

- Jatin Khetan: Jatin.khetan_cs.h23@gla.ac.in
- Arjun Singh Rajput: Arjun.rajput_cs.h23@gla.ac.in
- Parth Garg: Parth.garg_cs.h23@gla.ac.in
- Akshat Goel: askhat.goel_cs23@gla.ac.in
- Abhishek yadav: abhishaek.yadav_cs23@gla.ac.in

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

### Development Setup

```bash
# Fork and clone the repository
git clone https://github.com/YOUR_USERNAME/ncb-backend.git
cd ncb-backend

# Install dependencies
npm install

# Create a new branch
git checkout -b feature/your-feature-name

# Make your changes and commit
git commit -m "Add your feature"

# Push to your fork
git push origin feature/your-feature-name

# Create a Pull Request
```


### Code Style

- Follow ESLint configuration
- Use Prettier for code formatting
- Write meaningful commit messages
- Add tests for new features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.


## 🆘 Support

- **Email**: khetanjatin12@gmail.com

---

**Built with ❤️ by Team NCB**  
Department of Computer Engineering & Applications  
GLA University, Mathura, India
