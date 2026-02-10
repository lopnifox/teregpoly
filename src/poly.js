/*
* File: poly.js
* Original author: Nagy János
* Author: Nagy Áron
* Copyright: 2026, Nagy Áron
* Group: Szoft I-N
* Date: 2026-02-10
* Github: https://github.com/lopnifox/
* Licenc: MIT
*/

function calcArea(sideLength, numSides) {

    if(sideLength <= 0 || numSides < 3) {
        throw new Error('Hiba!')
    }
    if(sideLength > 10000000 || numSides > 10000000) {
        throw new Error('Hiba! Túl nagy érték!')
    }

    return (numSides * Math.pow(sideLength, 2)) 
    / (4 * Math.tan(Math.PI/numSides))
}

export { calcArea }