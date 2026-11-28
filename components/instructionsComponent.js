"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const material_1 = require("@mui/material");
const react_1 = require("react");
const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: '#746c6c',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};
class InstructionsComponent extends react_1.Component {
    state = {
        open: false,
    };
    handleOpen = () => {
        this.setState({ open: true });
    };
    handleClose = () => {
        this.setState({ open: false });
    };
    render() {
        return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(material_1.Box, { sx: { display: 'flex', justifyContent: 'flex-end', alignItems: 'center', height: '100%' }, children: (0, jsx_runtime_1.jsx)(material_1.Button, { variant: "contained", color: "info", onClick: this.handleOpen, children: "Instructions" }) }), (0, jsx_runtime_1.jsx)(material_1.Modal, { open: this.state.open, onClose: this.handleClose, "aria-labelledby": "modal-modal-title", "aria-describedby": "modal-modal-description", children: (0, jsx_runtime_1.jsxs)(material_1.Box, { sx: style, children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { id: "modal-modal-title", variant: "h6", component: "h2", children: "Instructions" }), (0, jsx_runtime_1.jsxs)(material_1.Box, { id: "modal-modal-description", sx: { mt: 2 }, children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { component: "p", sx: { mb: 2 }, children: "The purpose of this game is to simulate a bottle recycling system." }), (0, jsx_runtime_1.jsx)(material_1.Typography, { component: "p", sx: { mb: 2 }, children: "You start with a certain amount of money and can hire recyclers to process bottles brought in by customers. Each recycler can handle one customer at a time, and customers arrive randomly. The more recyclers you have, the faster you can process bottles and earn money." }), (0, jsx_runtime_1.jsx)(material_1.Typography, { children: "However, each recycler costs money to hire, so you need to balance your workforce with your budget. The goal is to maximize your profits by efficiently managing your recyclers and handling customer demand." })] })] }) })] }));
    }
}
exports.default = InstructionsComponent;
