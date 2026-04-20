# HR Workflow Designer

A modern, interactive HR Workflow Designer application built with React, TypeScript, and Vite. Create, visualize, and manage complex HR workflows with an intuitive drag-and-drop interface.

## Features

- **Visual Workflow Canvas**: Interactive canvas to design workflows with nodes and connections
- **Multiple Node Types**: Start, End, Task, Approval, Notification, and Parallel processing nodes
- **Drag & Drop Interface**: Easily add nodes from the sidebar to the canvas
- **Node Properties Editor**: Edit node details including labels, descriptions, assignees, and conditions
- **Workflow Management**: Create, save, import, and export workflows
- **Real-time Updates**: All changes are reflected immediately in the workflow
- **Responsive Design**: Works on desktop and tablet screens
- **State Management**: Zustand-powered state management for reliable workflow operations

## Tech Stack

- **Frontend Framework**: React 19.2.4
- **Language**: TypeScript 6.0
- **Build Tool**: Vite 8.0
- **UI Components**: 
  - XyFlow (React Flow) for workflow visualization
  - Lucide React for icons
  - Tailwind CSS for styling
- **Form Handling**: React Hook Form with Zod validation
- **State Management**: Zustand 5.0
- **Graph Layout**: Dagre.js for node positioning

## Project Structure

```
hr-workflow-designer/
├── src/
│   ├── components/
│   │   ├── WorkflowEditor.tsx      # Main canvas editor
│   │   ├── WorkflowNode.tsx         # Individual node component
│   │   ├── NodePanel.tsx            # Sidebar with available nodes
│   │   ├── PropertiesPanel.tsx      # Node properties editor
│   │   ├── WorkflowToolbar.tsx      # Top toolbar
│   │   ├── WelcomeDialog.tsx        # Welcome/setup dialog
│   │   └── index.ts                 # Component exports
│   ├── store/
│   │   └── workflowStore.ts         # Zustand store for workflow state
│   ├── types/
│   │   ├── index.ts                 # TypeScript types
│   │   └── constants.ts             # Constants and configurations
│   ├── App.tsx                      # Main app component
│   ├── App.css                      # App-specific styles
│   ├── index.css                    # Global styles with Tailwind
│   └── main.tsx                     # Entry point
├── public/                          # Static assets
├── index.html                       # HTML entry point
├── vite.config.ts                   # Vite configuration
├── tailwind.config.ts               # Tailwind CSS configuration
├── postcss.config.js                # PostCSS configuration
├── tsconfig.json                    # TypeScript configuration
├── eslint.config.js                 # ESLint configuration
└── package.json                     # Project dependencies
```

## Getting Started

### Prerequisites

- Node.js 16+ or npm 7+

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Usage

### Creating a Workflow

1. Click "New" in the toolbar to create a new workflow
2. Enter a workflow name and optional description
3. Drag nodes from the left panel onto the canvas
4. Click nodes to connect them (drag from the bottom handle to the top handle of another node)
5. Click nodes to edit their properties in the right panel

### Node Types

- **Start**: Entry point for the workflow
- **Task**: Regular task or activity
- **Approval**: Requires manual approval
- **Notification**: Sends notification to users
- **Parallel**: Execute multiple paths in parallel
- **End**: Workflow exit point

### Managing Nodes

- **Edit**: Click on a node to view and edit its properties
- **Delete**: Select a node and click "Delete Node" in the properties panel
- **Move**: Drag nodes around the canvas
- **Connect**: Create connections between nodes using the handles

### Saving and Exporting

- **Save**: Click "Save" to save the workflow (backend integration needed)
- **Export**: Download workflow as JSON file
- **Import**: Load a previously exported workflow

## Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run ESLint
npm run lint
```

## Development

### Adding New Node Types

1. Update the `NodeType` in `src/types/index.ts`
2. Add node configuration to `NODE_CONFIGS` in `src/types/constants.ts`
3. Update styling in `WorkflowNode.tsx` component

### Extending State Management

The Zustand store (`src/store/workflowStore.ts`) can be extended with additional actions:

```typescript
interface WorkflowStore {
  // Add new methods here
  newMethod: () => void;
}
```

### Styling

- **Global Styles**: `src/index.css` (Tailwind base styles)
- **App Styles**: `src/App.css` (React Flow customization)
- **Component Styles**: Inline Tailwind classes in components

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is part of the Tredence MAIN workspace.

## Support

For issues or questions, refer to the project documentation or contact the development team.
