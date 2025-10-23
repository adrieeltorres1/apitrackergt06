// apitrackergt6/infrastructure/tcp/tcp.server.js
const net = require('net');
const Gt06 = require('gt06');
const logger = require('../logger');
const EventEmitter = require('events'); // Garante que o EventEmitter está disponível

const TCP_PORT = 5001;

function createTcpServer(onDataCallback) {

    const tcpServer = net.createServer((socket) => {

        // CORREÇÃO: Usamos o método pipe do socket, mas ligamos ele a um listener
        // Para o gt06, a melhor forma é tratar ele como um Stream (pipe)

        const gt06Parser = new Gt06();

        logger.info(`Rastreador conectado do IP: ${socket.remoteAddress}`);
        const eventEmitter = new EventEmitter();

        gt06Parser.on = eventEmitter.on.bind(eventEmitter); // Força a API de eventos

        // O Parser vai emitir eventos de 'data'
        gt06Parser.on('data', (msg) => {

            // Log de DECODIFICAÇÃO deve vir antes de qualquer coisa para ver o sucesso!
            // Exibimos o log de dados decodificados
            logger.data(`PACOTE DECODIFICADO - Tipo: ${msg.name}, IMEI: ${msg.imei || TEST_IMEI}`);

            if (msg.name === 'login') {
                // ... (código de escrita de ACK)
            } else if (msg.name === 'position') {
                // ... (código de chamada do Caso de Uso)
            }
        });

        // --- 2. FORÇA O ENVIO DOS DADOS BRUTOS AO PARSER ---
        socket.on('data', (data) => {
            try {
                // gt06Parser.write(data) é a forma de alimentar o stream
                gt06Parser.write(data);
            } catch (e) {
                // Erros de parsing ignorados
            }
        });

        // --- 3. EVENTOS DE CONEXÃO ---
        socket.on('end', () => { logger.info(`Rastreador desconectado.`); });
        socket.on('error', (err) => { logger.error(`Conexão falhou: ${err.message}`); });
    });

    return tcpServer;
}

module.exports = {
    createTcpServer,
    TCP_PORT
};