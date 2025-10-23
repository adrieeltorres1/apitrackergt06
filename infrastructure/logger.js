const chalk = require('chalk'); 

const LOG_PREFIX = chalk.gray('[BACKEND]');

const logger = {
    // Para mensagens de sucesso (chamado em index.js e tcp.server.js)
    success: (message) => {
        console.log(LOG_PREFIX, chalk.green.bold('✅ SUCESSO:'), chalk.green(message));
    },

    // Para mensagens de informação (chamado em index.js e tcp.server.js)
    info: (message) => {
        console.log(LOG_PREFIX, chalk.cyan('🔵 INFO:'), chalk.cyan(message));
    },

    // Para mensagens de dados importantes (chamado em tcp.server.js)
    data: (message) => {
        console.log(LOG_PREFIX, chalk.yellow('🟡 DADO:'), message);
    },

    // Para mensagens de erro (chamado em tcp.server.js)
    error: (message) => {
        console.error(LOG_PREFIX, chalk.red.bold('❌ ERRO:'), chalk.red(message));
    },

    // Para a separação visual (chamado em index.js)
    separator: () => {
        console.log(chalk.gray('======================================================'));
    }
};

// 2. Exportação CORRETA (CommonJS)
module.exports = logger;