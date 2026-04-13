/**
 * Calcula o CRC16-CCITT (Polinômio: 0x1021, Inicial: 0xFFFF)
 */
function calculateCRC16(data) {
    let crc = 0xFFFF;
    const polynomial = 0x1021;

    for (let i = 0; i < data.length; i++) {
        crc ^= (data.charCodeAt(i) << 8);
        for (let j = 0; j < 8; j++) {
            crc = (crc & 0x8000) ? ((crc << 1) ^ polynomial) : (crc << 1);
        }
    }

    return (crc & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
}

/**
 * Formata campo EMV (ID + Tamanho + Valor)
 */
function formatEMVField(id, value) {
    const len = value.length.toString().padStart(2, '0');
    return id + len + value;
}

/**
 * Gera o payload do PIX estático
 */
function generatePixPayload(key, name, city, amount, txid = '***') {
    const payloadFormatIndicator = formatEMVField('00', '01');
    const merchantAccountInformation = formatEMVField('26', 
        formatEMVField('00', 'br.gov.bcb.pix') + 
        formatEMVField('01', key)
    );
    const merchantCategoryCode = formatEMVField('52', '0000');
    const transactionCurrency = formatEMVField('53', '986');
    const transactionAmount = amount ? formatEMVField('54', amount.toFixed(2)) : '';
    const countryCode = formatEMVField('58', 'BR');
    const merchantName = formatEMVField('59', name);
    const merchantCity = formatEMVField('60', city);
    const additionalDataField = formatEMVField('62', formatEMVField('05', txid));
    
    let payload = payloadFormatIndicator + 
                  merchantAccountInformation + 
                  merchantCategoryCode + 
                  transactionCurrency + 
                  transactionAmount + 
                  countryCode + 
                  merchantName + 
                  merchantCity + 
                  additionalDataField + 
                  '6304';
    
    const crc = calculateCRC16(payload);
    return payload + crc;
}

if (typeof module !== 'undefined') {
    module.exports = { generatePixPayload };
}
