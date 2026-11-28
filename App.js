"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
require("./App.css");
const material_1 = require("@mui/material");
const managerComponent_1 = __importDefault(require("./components/managerComponent"));
const react_1 = require("react");
const instructionsComponent_1 = __importDefault(require("./components/instructionsComponent"));
function App() {
    (0, react_1.useEffect)(() => {
        const updateCounter = () => { };
        const intervalId = setInterval(updateCounter, 1000);
        return () => {
            clearInterval(intervalId);
        };
    }, []);
    return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: (0, jsx_runtime_1.jsxs)(material_1.Container, { maxWidth: "lg", sx: { display: "flex", justifyContent: "flex-start", padding: 10 }, children: ["        ", (0, jsx_runtime_1.jsx)(material_1.AppBar, { position: "fixed", sx: { zIndex: 1000 }, children: (0, jsx_runtime_1.jsxs)(material_1.Toolbar, { sx: { alignItems: 'center' }, children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "h2", sx: { mr: 4 }, children: "Bottle Recycler" }), (0, jsx_runtime_1.jsx)(instructionsComponent_1.default, {})] }) }), (0, jsx_runtime_1.jsx)(managerComponent_1.default, { initialMoney: 1000 })] }) }));
}
exports.default = App;
