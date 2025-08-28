const axios = require('axios');
const chalk = require('chalk');

class CommandExecutor {
  constructor(environment = 'test') {
    this.baseUrls = {
      kubernetes: 'http://localhost:8001',
      authService: 'http://localhost:8002'
    };
  }

  async executeRollback(service) {
    console.log(chalk.blue(`🚀 Executing rollback for ${service}...`));
    
    try {
      // Execute kubectl rollout undo (via fake K8s API)
      const k8sResponse = await axios.post(`${this.baseUrls.kubernetes}/api/apps/v1/deployments/${service}/rollback`);
      
      // Also trigger service recovery (via fake service)
      const serviceResponse = await axios.post(`${this.baseUrls.authService}/admin/rollback`);
      
      return {
        success: true,
        message: `✅ Rollback completed for ${service}`,
        k8sResult: k8sResponse.data,
        serviceResult: serviceResponse.data
      };
      
    } catch (error) {
      return {
        success: false,
        error: `❌ Rollback failed: ${error.message}`
      };
    }
  }
}

module.exports = { CommandExecutor };
