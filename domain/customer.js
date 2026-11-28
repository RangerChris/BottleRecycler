"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const Bottle_1 = __importStar(require("./Bottle"));
class Customer {
    id = 0;
    plastic;
    glass;
    metal;
    constructor(customerId, numberOfPlastic = 0, numberOfGlass = 0, numberOfMetal = 0) {
        this.id = customerId;
        this.plastic = numberOfPlastic;
        this.glass = numberOfGlass;
        this.metal = numberOfMetal;
    }
    get Id() {
        return this.id ?? 0;
    }
    get PlasticBottles() {
        return this.plastic;
    }
    set PlasticBottles(bottles) {
        this.plastic = bottles;
    }
    get GlassBottles() {
        return this.glass;
    }
    set GlassBottles(bottles) {
        this.glass = bottles;
    }
    get MetalBottles() {
        return this.metal;
    }
    set MetalBottles(bottles) {
        this.metal = bottles;
    }
    get TotalBottles() {
        return this.PlasticBottles + this.MetalBottles + this.GlassBottles;
    }
    SetRandomNumberOfBottles() {
        const maxBottles = 20;
        this.plastic = Math.floor(Math.random() * (maxBottles - 1 + 1)) + 1;
        this.glass = Math.floor(Math.random() * (maxBottles - 1 + 1)) + 1;
        this.metal = Math.floor(Math.random() * (maxBottles - 1 + 1)) + 1;
    }
    GetNextBottle() {
        const types = [this.plastic, this.glass, this.metal];
        const nonZeroTypes = types.filter((x) => x > 0);
        if (nonZeroTypes.length === 0) {
            return null;
        }
        const randomIndex = Math.floor(Math.random() * nonZeroTypes.length);
        const type = types.indexOf(nonZeroTypes[randomIndex]);
        let result = null;
        switch (type) {
            case 0:
                this.plastic--;
                result = new Bottle_1.default(Bottle_1.BottleType.Plastic);
                break;
            case 1:
                this.glass--;
                result = new Bottle_1.default(Bottle_1.BottleType.Glass);
                break;
            case 2:
                this.metal--;
                result = new Bottle_1.default(Bottle_1.BottleType.Metal);
                break;
        }
        return result;
    }
}
exports.default = Customer;
