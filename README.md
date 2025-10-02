# Placement Project

A full-stack application with Angular frontend and Node.js backend.

## Project Structure

```
├── frontend/          # Angular application
│   ├── src/          # Source code
│   ├── angular.json  # Angular configuration
│   └── package.json  # Frontend dependencies
├── backend/          # Node.js server
│   ├── server.js     # Main server file
│   └── package.json  # Backend dependencies
└── .vscode/          # VS Code workspace configuration
```

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Angular CLI

## Getting Started

### Frontend (Angular)

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   # or
   ng serve
   ```

4. Open your browser and navigate to `http://localhost:4200`

### Backend (Node.js)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   node server.js
   ```

## Development

### VS Code Workspace

This project includes VS Code workspace configuration for optimal development experience:

- **Workspace File**: `problemStatement.code-workspace`
- **Tasks**: Pre-configured tasks for Angular and Node.js
- **Settings**: Optimized for Angular development

### Available Scripts

#### Frontend
- `npm start` - Start Angular development server
- `npm run build` - Build the Angular application
- `npm run test` - Run Angular tests

#### Backend
- `node server.js` - Start the Node.js server

## Technologies Used

### Frontend
- Angular 19
- TypeScript
- Angular CLI

### Backend
- Node.js
- Express.js (if used)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Commit your changes
5. Push to the branch
6. Create a Pull Request

