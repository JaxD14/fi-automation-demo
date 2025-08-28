const express = require('express');
const chalk = require('chalk');

const app = express();
const PORT = 8001;

// In-memory state for mock cluster
const clusterState = {
  deployments: {
    'auth-service': {
      replicas: 3,
      availableReplicas: 3,
      image: 'auth-service:v2.14.3',
      status: 'healthy'
    }
  }
};

app.use(express.json());

app.use((req, res, next) => {
  console.log(chalk.blue(`[KUBECTL] ${req.method} ${req.path}`));
  next();
});

// Simulate kubectl rollout undo
app.post('/api/apps/v1/deployments/:deploymentName/rollback', (req, res) => {
  const { deploymentName } = req.params;
  
  if (clusterState.deployments[deploymentName]) {
    console.log(chalk.yellow(`[KUBECTL] Rolling back ${deploymentName} to previous version`));
    
    setTimeout(() => {
      console.log(chalk.green(`[KUBECTL] Rollback of ${deploymentName} completed successfully`));
    }, 3000);
    
    res.json({
      kind: 'Deployment',
      metadata: { name: deploymentName },
      status: { conditions: [{ type: 'Progressing', status: 'True' }] }
    });
  } else {
    res.status(404).json({ error: 'Deployment not found' });
  }
});

app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    cluster: 'fake-kubernetes',
    deployments: Object.keys(clusterState.deployments).length
  });
});

app.listen(PORT, () => {
  console.log(chalk.bold.blue(`🚀 Fake Kubernetes API running on port ${PORT}`));
  console.log(chalk.gray(`   Health: http://localhost:${PORT}/health`));
});

module.exports = { app, clusterState };
