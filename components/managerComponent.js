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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const material_1 = require("@mui/material");
const recyclerComponent_1 = __importDefault(require("./recyclerComponent"));
const react_1 = __importStar(require("react"));
const recyclerPrice = 400;
const ManagerComponent = ({ initialMoney }) => {
    const [recyclerList, setRecyclerList] = react_1.default.useState([]);
    const [money, setMoney] = (0, react_1.useState)(initialMoney);
    const [goal, setGoal] = (0, react_1.useState)(200);
    const [seconds, setSeconds] = (0, react_1.useState)(0);
    const [minutes, setMinutes] = (0, react_1.useState)(1);
    const [gameOver, setGameOver] = (0, react_1.useState)(true);
    (0, react_1.useEffect)(() => {
        const intervalId = setInterval(() => {
            if (gameOver) {
                setRecyclerList([]);
                return;
            }
            if (seconds > 0) {
                setSeconds(seconds - 1);
            }
            else if (minutes > 0 && seconds === 0) {
                setSeconds(59);
                setMinutes(minutes - 1);
            }
            if (minutes === 0 && seconds === 0) {
                clearInterval(intervalId);
                if (money >= goal) {
                    setMinutes(1);
                    setGoal(goal + goal * 1.2);
                }
                else {
                    setGameOver(true);
                }
            }
        }, 1000);
        return () => clearInterval(intervalId); // clear the interval when component unmounts
    }, [seconds, minutes, goal, money, gameOver]);
    function formatTime() {
        return `${minutes.toString()}:${seconds.toString().padStart(2, "0")}`;
    }
    const timer = formatTime();
    function handleBuyRecycler() {
        setGameOver(false);
        if (money < recyclerPrice) {
            return;
        }
        setMoney(money - recyclerPrice);
        setRecyclerList((prevRecyclers) => [
            ...prevRecyclers,
            {
                id: prevRecyclers.length > 0
                    ? Math.max(...prevRecyclers.map((recycler) => recycler.id)) + 1
                    : 1,
            },
        ]);
    }
    function handleSale(saleAmount) {
        setMoney(money + saleAmount);
    }
    function restart() {
        setRecyclerList([]);
        setMinutes(1);
        setMoney(initialMoney);
        setGoal(400);
        setGameOver(false);
    }
    return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: (0, jsx_runtime_1.jsxs)(material_1.Stack, { direction: "column", spacing: 10, children: [(0, jsx_runtime_1.jsxs)(material_1.Stack, { direction: "row", spacing: 10, sx: { width: "100%", flexGrow: 2, justifyContent: "space-evenly" }, children: [(0, jsx_runtime_1.jsxs)("h1", { children: ["Money: $", money.toFixed(2)] }), (0, jsx_runtime_1.jsxs)("h1", { children: ["Goal: ", goal, " in ", timer] }), !gameOver && ((0, jsx_runtime_1.jsx)(material_1.Tooltip, { title: recyclerPrice, children: (0, jsx_runtime_1.jsx)(material_1.Button, { variant: "contained", onClick: handleBuyRecycler, sx: { height: '50px' }, children: "Buy recycler" }) })), gameOver && ((0, jsx_runtime_1.jsx)(material_1.Button, { variant: "contained", onClick: restart, sx: { height: '50px' }, children: "Start game" }))] }), (0, jsx_runtime_1.jsx)("p", {}), (0, jsx_runtime_1.jsx)(material_1.Stack, { direction: "row", spacing: 6, sx: { flexWrap: "wrap", justifyContent: "flex-end" }, children: recyclerList.map((recycler) => ((0, jsx_runtime_1.jsx)(recyclerComponent_1.default, { id: recycler.id, onSale: handleSale }, recycler.id))) })] }) }));
};
exports.default = ManagerComponent;
