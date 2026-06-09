const { capitalizeTextFirstChar, createArray } = require('../lab1');

describe("Lab 1 Testing:", () => {

    describe("capitalizeTextFirstChar function", () => {
        
        it("should return a string type when given a string", () => {
            const result = capitalizeTextFirstChar("hello world");
            expect(typeof result).toBe("string");
        });

        it("should capitalize the first character of each word", () => {
            expect(capitalizeTextFirstChar("i'm esraa ali")).toBe("I'm Esraa Ali");
        });

        it("should throw a TypeError when the parameter is a number", () => {
            expect(() => { capitalizeTextFirstChar(12) }).toThrowError(TypeError, "parameters should be string");
        });
    });

    describe("createArray function", () => {

        it("should return a value of type array", () => {
            const result = createArray(3);
            expect(Array.isArray(result)).toBe(true);
        });

        it("should return an array of length 2 that includes 1 when passing 2", () => {
            const result = createArray(2);
            expect(result.length).toBe(2);
            expect(result).toContain(1);
        });

        it("should return an array of length 3 and NOT include 3 when passing 3", () => {
            const result = createArray(3);
            expect(result.length).toBe(3);
            expect(result).not.toContain(3);
        });
    });
});