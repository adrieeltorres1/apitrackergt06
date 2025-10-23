const figlet = require('figlet');
const chalk = require('chalk'); 

function displayBanner(text, callback) {
    figlet(text, {
        font: 'Big', 
        horizontalLayout: 'fitted', 
        verticalLayout: 'default'
    }, function(err, data) {
        if (err) {
            console.error('Erro ao gerar o banner:', err);
            callback();
            return;
        }
                const coloredBanner = chalk.whiteBright.bold(data); 
        
        console.log(coloredBanner);
        
        console.log(chalk.yellowBright(`\nCRX3 Mini Tracker Iniciado`));
        console.log(chalk.gray(`========================================================`));
        
        callback();
    });
}

module.exports = { displayBanner };

