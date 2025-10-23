/**
 * 
 * 
 */
class Position {
    constructor(imei, latitude, longitude, speed, ignition, timestamp) {
        if (typeof latitude !== 'number' || isNaN(latitude) || latitude < -90 || latitude > 90) {
             throw new Error("Latitude inválida.");
        }
        
        this.imei = imei;
        this.latitude = latitude;
        this.longitude = longitude;
        this.speed = speed;
        this.ignition = ignition;
        this.timestamp = timestamp;
    }
}

/**
 * 
 * 
 */
class RealTimeGateway {
    sendPositionUpdate(position) {
        throw new Error("O método sendPositionUpdate deve ser implementado na Infraestrutura.");
    }
}

module.exports = { 
    Position, 
    RealTimeGateway 
};