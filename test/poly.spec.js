/*
* File: poly.spec.js
* Author: Nagy Áron
* Copyright: 2026, Nagy Áron
* Group: Szoft I-N
* Date: 2026-02-10
* Github: https://github.com/lopnifox/
* Licenc: MIT
*/


import { expect } from "chai";
import { calcArea } from "../src/poly.js";

describe("Szabályos sokszög területe", () => {
    it("30, 3-ra 389.71", () => {
        const actual = calcArea(30, 3);
        const expected = 389.71;
        expect(actual).to.closeTo(expected,0.01);
    });

    it("135, 30-ra 1300494.69", () => {
        const actual = calcArea(135, 30);
        const expected = 1300494.69;
        expect(actual).to.closeTo(expected,0.01);
    });

    it("0, 30-ra Hiba", () => {
        expect(() => calcArea(0, 30)).throw(Error);
    });

    it("30, 2-ra Hiba", () => {
        expect(() => calcArea(30, 2)).throw(Error);
    });

    it("30, 0-ra Hiba", () => {
        expect(() => calcArea(30, 0)).throw(Error);
    });
    it("10000001, 3-ra Hiba", () => {
        expect(() => calcArea(10000001, 3)).throw(Error);
    });
    it("30, 10000001-ra Hiba", () => {
        expect(() => calcArea(30, 10000001)).throw(Error);
    });
});