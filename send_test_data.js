// send_test_data.js
// Script para simular o envio de um pacote GT06 para o servidor local

const net = require('net');

// Configurações do seu servidor
const TARGET_IP = '127.0.0.1'; // Seu próprio computador (localhost)
const TARGET_PORT = 5001;     // A porta TCP que o seu backend está escutando

// 1. Pacote de LOGIN (IMEI) do Protocolo GT06
// IMEI de teste: 0123456789012345
const TEST_IMEI = '0123456789012345'; 
// Pacote Hexadecimal real de Login para GT06 (Protocol ID 0x01)
const LOGIN_PACKET_HEX = 
    '7878' +  // Start bit (0x7878)
    '11' +    // Length (17 bytes)
    '01' +    // Protocol ID (0x01 - Login)
    '0123456789012345' + // IMEI (8 bytes - 15 dígitos)
    '0001' +  // Type
    '0001' +  // Serial Number
    '0000';   // Checksum (Simplificado)

const LOGIN_PACKET = Buffer.from(LOGIN_PACKET_HEX, 'hex');


// 2. Cria o cliente TCP (o "rastreador")
const client = new net.Socket();

client.connect(TARGET_PORT, TARGET_IP, () => {
    console.log(`[SIMULADOR] Conectado ao servidor ${TARGET_IP}:${TARGET_PORT}`);

    // Envia o pacote de LOGIN (IMEI)
    console.log(`[SIMULADOR] Enviando pacote de LOGIN...`);
    client.write(LOGIN_PACKET);

    // Simula o envio de um pacote de POSIÇÃO (0x22) após 2 segundos
    setTimeout(() => {
        // Exemplo de um pacote de POSIÇÃO (Hex) - Simplificado
        const POSITION_PACKET_HEX = '7878' + '0F' + '22' + '0001' + '0000' + '0000' + '0000';
        const POSITION_PACKET = Buffer.from(POSITION_PACKET_HEX, 'hex');
        
        console.log('[SIMULADOR] Enviando pacote de POSIÇÃO de teste...');
        client.write(POSITION_PACKET);

    }, 2000); // Espera 2 segundos

    // Fecha a conexão após 5 segundos
    setTimeout(() => {
        console.log('[SIMULADOR] Encerrando conexão.');
        client.end();
    }, 5000); 
});

client.on('error', (err) => {
    console.error(`[SIMULADOR] ERRO de Conexão: Verifique se o 'node index.js' está rodando. ${err.message}`);
});

client.on('data', (data) => {
    console.log(`[SIMULADOR] Resposta do Servidor: ${data.toString('hex')}`);
});