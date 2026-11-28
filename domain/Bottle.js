"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BottleType = void 0;
var BottleType;
(function (BottleType) {
    BottleType["Plastic"] = "Plastic";
    BottleType["Metal"] = "Metal";
    BottleType["Glass"] = "Glass";
})(BottleType || (exports.BottleType = BottleType = {}));
class Bottle {
    bottleType;
    constructor(t) {
        this.bottleType = t;
    }
    get Type() {
        return this.bottleType;
    }
}
exports.default = Bottle;
