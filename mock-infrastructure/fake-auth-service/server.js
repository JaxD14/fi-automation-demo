const express = require('express');
const chalk = require('chalk');

const app = express();
const PORT = 8002;

// Service state
let serviceState = {
  status: 'degraded',  // Start broken for demo
  errorRate: 15.3,
  latency: 850,
  version: 'v2.14.3'
};

app.use(express.json());

app.get('/health', (req, res) => {
  const isHealthy = serviceState.status === 'healthy';
  const statusCode = isHealthy ? 200 : 503;
  
  const response = {
    status: isHealthy ? 'healthy' : 'unhealthy',
    timestamp: new Date().toISOString(),
    service: 'authentication-service',
    version: serviceState.version,
    metrics: {
      errorRate: serviceState.errorRate,
      avgLatency: serviceState.latency
    }
  };
  
  if (!isHealthy) {
    console.log(chalk.red(`[AUTH] Health check failed - Error Rate: ${serviceState.errorRate}%`));
  }
  
  res.status(statusCode).json(response);
});

app.post('/admin/break', (req, res) => {
  serviceState.status = 'degraded';
  serviceState.errorRate = 15.3;
  serviceState.latency = 850;
  
  console.log(chalk.red.bold('[ADMIN] 🚨 Auth service is now DEGRADED'));
  
  res.json({
    message: 'Auth service is now experiencing issues',
    state: serviceState
  });
});

app.post('/admin/rollback', (req, res) => {
  serviceState.version = 'v2.14.2';
  serviceState.status = 'healthy';
  serviceState.errorRate = 1.2;
  serviceState.latency = 120;
  
  console.log(chalk.yellow.bold(`[ADMIN] 🔄 Auth service rolled back to v2.14.2`));
  console.log(chalk.green(`         Service restored to healthy state`));
  
  res.json({
    message: 'Auth service rolled back to v2.14.2',
    state: serviceState
  });
});

app.listen(PORT, () => {
  console.log(chalk.bold.green(`🔐 Fake Auth Service running on port ${PORT}`));
  console.log(chalk.red(`🚨 Starting in DEGRADED state (${serviceState.errorRate}% error rate)`));
  console.log(chalk.gray(`   Health: http://localhost:${PORT}/health`));
  console.log(chalk.yellow(`   Admin: POST /admin/rollback to fix`));
});
