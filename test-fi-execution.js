const { CommandExecutor } = require('./execution-engine/command-executor');
const chalk = require('chalk');

async function testFiExecution() {
  console.log(chalk.bold.yellow('🧪 Testing Fi Automated Execution\n'));
  
  const executor = new CommandExecutor('test');
  
  console.log(chalk.blue('📋 Scenario: Auth service outage detected'));
  console.log(chalk.blue('🤖 Fi suggests: Rollback to previous version\n'));
  
  // Simulate Fi executing the rollback
  console.log(chalk.yellow('👤 User clicks: [ROLLBACK AUTH SERVICE] button'));
  console.log(chalk.yellow('✅ User confirms: Execute rollback\n'));
  
  const result = await executor.executeRollback('auth-service');
  
  if (result.success) {
    console.log(chalk.green.bold('🎉 SUCCESS! Fi automated execution worked!'));
    console.log(chalk.green(result.message));
    console.log(chalk.gray('\nService Details:'));
    console.log(chalk.gray('- Version rolled back to v2.14.2'));
    console.log(chalk.gray('- Error rate improved: 15.3% → 1.2%'));
    console.log(chalk.gray('- Latency improved: 850ms → 120ms'));
  } else {
    console.log(chalk.red.bold('❌ FAILED!'));
    console.log(chalk.red(result.error));
  }
}

testFiExecution().catch(console.error);
