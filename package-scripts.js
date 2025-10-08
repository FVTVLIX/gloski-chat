#!/usr/bin/env node

/**
 * Development Helper Scripts
 * Run with: node package-scripts.js [command]
 */

const { execSync } = require('child_process');
const path = require('path');

const commands = {
  // Start both frontend and backend
  'dev': () => {
    console.log('🚀 Starting GlowSkin AI Development Environment...\n');
    console.log('📦 Frontend: http://localhost:3000');
    console.log('🔧 Backend: http://localhost:3001\n');
    
    // Start backend in a separate process
    const backendPath = path.join(__dirname, 'backend');
    console.log('Starting backend server...');
    
    if (process.platform === 'win32') {
      execSync(`start cmd /k "cd ${backendPath} && npm run dev"`, { stdio: 'inherit' });
      console.log('Starting frontend...');
      execSync('npm start', { stdio: 'inherit' });
    } else {
      execSync(`cd ${backendPath} && npm run dev &`, { stdio: 'inherit' });
      execSync('npm start', { stdio: 'inherit' });
    }
  },

  // Install all dependencies
  'install-all': () => {
    console.log('📦 Installing all dependencies...\n');
    
    console.log('Installing frontend dependencies...');
    execSync('npm install', { stdio: 'inherit' });
    
    console.log('\nInstalling backend dependencies...');
    const backendPath = path.join(__dirname, 'backend');
    execSync(`cd ${backendPath} && npm install`, { stdio: 'inherit', shell: true });
    
    console.log('\n✅ All dependencies installed successfully!');
  },

  // Health check
  'health': () => {
    console.log('🏥 Running health check...\n');
    try {
      execSync('node -e "require(\'http\').get(\'http://localhost:3001/api/health\', (res) => { console.log(\'Backend Status:\', res.statusCode === 200 ? \'✅ Healthy\' : \'❌ Unhealthy\'); }).on(\'error\', () => { console.error(\'❌ Backend not responding\'); });"', 
        { stdio: 'inherit' });
    } catch (error) {
      console.error('❌ Health check failed');
    }
  },

  // Show help
  'help': () => {
    console.log(`
╔════════════════════════════════════════════════════════════╗
║           GlowSkin AI - Development Scripts                ║
╚════════════════════════════════════════════════════════════╝

Available commands:

  dev           Start both frontend and backend in development mode
  install-all   Install all dependencies (frontend + backend)
  health        Check if backend server is running
  help          Show this help message

Usage:
  node package-scripts.js [command]

Examples:
  node package-scripts.js dev
  node package-scripts.js install-all
    `);
  }
};

// Get command from arguments
const command = process.argv[2] || 'help';

// Execute command
if (commands[command]) {
  commands[command]();
} else {
  console.error(`❌ Unknown command: ${command}`);
  console.log('Run "node package-scripts.js help" for available commands');
  process.exit(1);
}

