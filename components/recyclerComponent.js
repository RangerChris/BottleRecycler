"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const material_1 = require("@mui/material");
const customer_1 = __importDefault(require("../domain/customer"));
const react_1 = require("react");
const Bottle_1 = require("../domain/Bottle");
var recyclerState;
(function (recyclerState) {
    recyclerState["Stopped"] = "Stopped";
    recyclerState["Running"] = "Running";
    recyclerState["Full"] = "Full";
    recyclerState["Error"] = "Error";
})(recyclerState || (recyclerState = {}));
const RecyclerComponent = ({ id, onSale, testOverrides }) => {
    const randomFn = testOverrides?.randomFn ?? Math.random;
    const intervalMs = testOverrides?.intervalMs ?? 400;
    const autoGenerate = testOverrides?.autoGenerateCustomers === undefined
        ? true
        : testOverrides.autoGenerateCustomers;
    const [plasticBottles, setPlasticBottles] = (0, react_1.useState)(0);
    const [glassBottles, setGlassBottles] = (0, react_1.useState)(0);
    const [metalBottles, setMetalBottles] = (0, react_1.useState)(0);
    const [Jam, setJam] = (0, react_1.useState)(false);
    const [customer, setCustomer] = (0, react_1.useState)();
    const [customerCounter, setCustomerCounter] = (0, react_1.useState)(1);
    const [customerQueue, setCustomerQueue] = (0, react_1.useState)(testOverrides?.initialQueue ? [...testOverrides.initialQueue] : []);
    const [state, setState] = (0, react_1.useState)(recyclerState.Stopped);
    const [progress, setProgress] = (0, react_1.useState)(0);
    const [disableStartButton, setDisableStartButton] = (0, react_1.useState)(false);
    const maxBottles = 100;
    (0, react_1.useEffect)(() => {
        const recyclerLoop = () => {
            ProcessCustomer();
            setProgress(customer?.TotalBottles);
            if (glassBottles >= maxBottles ||
                metalBottles >= maxBottles ||
                plasticBottles >= maxBottles) {
                setState(recyclerState.Full);
            }
            if (autoGenerate && customerQueue.length <= 4) {
                CheckForNewCustomer(generateRandomCustomer, randomFn);
            }
            if (state == recyclerState.Running) {
                const chance = 0.01; // 1% chance of a jam
                if (randomFn() < chance) {
                    setState(recyclerState.Error);
                    setJam(true);
                }
            }
        };
        const intervalId = setInterval(recyclerLoop, intervalMs);
        return () => {
            clearInterval(intervalId);
        };
        function generateRandomCustomer() {
            setCustomerCounter(customerCounter + 1);
            const newCustomer = new customer_1.default(customerCounter);
            newCustomer.SetRandomNumberOfBottles();
            setCustomerQueue([...customerQueue, newCustomer]);
            return newCustomer;
        }
        function ProcessCustomer() {
            if (customerQueue.length == 0 || state != recyclerState.Running) {
                return;
            }
            const nextBottle = customerQueue.at(0)?.GetNextBottle();
            if (nextBottle == null) {
                // Remove first customer from queue
                setCustomerQueue([...customerQueue.slice(1)]);
                return;
            }
            setCustomer(customerQueue.at(0));
            if (nextBottle.Type == Bottle_1.BottleType.Plastic) {
                setPlasticBottles(plasticBottles + 1);
            }
            if (nextBottle.Type == Bottle_1.BottleType.Glass) {
                setGlassBottles(glassBottles + 1);
            }
            if (nextBottle.Type == Bottle_1.BottleType.Metal) {
                setMetalBottles(metalBottles + 1);
            }
        }
    }, [
        customer?.TotalBottles,
        customerCounter,
        customerQueue,
        glassBottles,
        metalBottles,
        plasticBottles,
        state,
        autoGenerate,
        randomFn,
        intervalMs,
    ]);
    function handleStartStop() {
        if (disableStartButton)
            return;
        if (state === recyclerState.Stopped) {
            setState(recyclerState.Running);
            return;
        }
        if (state === recyclerState.Running) {
            setState(recyclerState.Stopped);
            return;
        }
    }
    function handleEmpty() {
        const sale = (plasticBottles + metalBottles + glassBottles) * 2.95;
        onSale(sale);
        setPlasticBottles(0);
        setMetalBottles(0);
        setGlassBottles(0);
        setState(recyclerState.Stopped);
        disableButton(setDisableStartButton, 3000);
    }
    function handleJam() {
        if (Jam == false)
            return;
        setJam(false);
        setState(recyclerState.Stopped);
        disableButton(setDisableStartButton, 1000);
    }
    return ((0, jsx_runtime_1.jsxs)(material_1.Card, { sx: { maxWidth: 250 }, children: [(0, jsx_runtime_1.jsxs)(material_1.CardContent, { children: [(0, jsx_runtime_1.jsxs)(material_1.Typography, { gutterBottom: true, variant: "h5", component: "div", children: ["Recycler ", id] }), "Customers in queue: ", customerQueue.length, (0, jsx_runtime_1.jsx)("br", {}), "Customer ", customerQueue?.at(0)?.Id, " progress", (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)(material_1.LinearProgress, { variant: "determinate", value: progress ?? 0 }), progress, (0, jsx_runtime_1.jsx)("p", {}), (0, jsx_runtime_1.jsxs)(material_1.List, { children: [(0, jsx_runtime_1.jsx)(material_1.ListItem, { children: (0, jsx_runtime_1.jsx)(material_1.ListItemText, { primary: "Status", secondary: state }) }), (0, jsx_runtime_1.jsx)(material_1.ListItem, { children: (0, jsx_runtime_1.jsx)(material_1.ListItemText, { primary: "Glass", secondary: glassBottles }) }), (0, jsx_runtime_1.jsx)(material_1.LinearProgress, { variant: "determinate", value: (glassBottles / maxBottles) * 100 }), (0, jsx_runtime_1.jsx)(material_1.ListItem, { children: (0, jsx_runtime_1.jsx)(material_1.ListItemText, { primary: "Plastic", secondary: plasticBottles }) }), (0, jsx_runtime_1.jsx)(material_1.LinearProgress, { variant: "determinate", value: (plasticBottles / maxBottles) * 100 }), (0, jsx_runtime_1.jsx)(material_1.ListItem, { children: (0, jsx_runtime_1.jsx)(material_1.ListItemText, { primary: "Metal", secondary: metalBottles }) }), (0, jsx_runtime_1.jsx)(material_1.LinearProgress, { variant: "determinate", value: (metalBottles / maxBottles) * 100 })] })] }), (0, jsx_runtime_1.jsxs)(material_1.CardActions, { children: [(0, jsx_runtime_1.jsx)(material_1.Tooltip, { title: "Starts or stops the recycler", children: (0, jsx_runtime_1.jsx)(material_1.Button, { variant: "contained", size: "small", disabled: disableStartButton, onClick: () => {
                                handleStartStop();
                            }, children: state === recyclerState.Stopped ? "Start" : "Stop" }) }), (0, jsx_runtime_1.jsx)(material_1.Tooltip, { title: "Fix a jam and reset the recycler. Takes 1 second", children: (0, jsx_runtime_1.jsx)(material_1.Button, { variant: "contained", size: "small", onClick: handleJam, color: state === recyclerState.Error ? "error" : "primary", children: "Fix" }) }), (0, jsx_runtime_1.jsx)(material_1.Tooltip, { title: "Empties the bottle containers and sell them, in order to make room for more bottles. Takes 3 seconds.", children: (0, jsx_runtime_1.jsx)(material_1.Button, { variant: "contained", size: "small", onClick: handleEmpty, children: "Empty" }) })] })] }));
};
exports.default = RecyclerComponent;
function disableButton(setDisableStartButton, milliseconds) {
    setDisableStartButton(true);
    setTimeout(() => {
        setDisableStartButton(false);
    }, milliseconds);
}
function CheckForNewCustomer(generateRandomCustomer, randomFn = Math.random) {
    const chance = 0.05; // 5% chance of new customer
    if (randomFn() < chance) {
        generateRandomCustomer();
    }
}
