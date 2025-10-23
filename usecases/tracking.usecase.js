const { Position, RealTimeGateway } = require('../core/domain'); 

/**
 * 
 * 
 * * @param {object} rawPositionData 
 * @param {RealTimeGateway} realTimeGateway 
 */
function processNewPosition(rawPositionData, realTimeGateway) {
    try {
        const position = new Position(
            rawPositionData.imei,
            rawPositionData.lat, 
            rawPositionData.lon,
            rawPositionData.speed,
            rawPositionData.acc,
            new Date().toISOString()
        );
        realTimeGateway.sendPositionUpdate(position);
        return true; 
    } catch (error) {
        console.error("ERRO NO CASO DE USO (Processamento):", error.message);
        return false;
    }
}


module.exports = { 
    processNewPosition
};