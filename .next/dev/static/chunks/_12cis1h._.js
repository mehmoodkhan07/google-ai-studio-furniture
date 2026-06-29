(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/ui/SceneWrapper.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SceneWrapper",
    ()=>SceneWrapper
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [client] (ecmascript) <locals>");
;
;
function SceneWrapper({ children, className = '', theme = 'light' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
        initial: {
            opacity: 0
        },
        animate: {
            opacity: 1
        },
        exit: {
            opacity: 0
        },
        transition: {
            duration: 1.0,
            ease: [
                0.25,
                0.1,
                0,
                1
            ]
        },
        className: `min-h-[90vh] w-full flex flex-col justify-between ${theme === 'dark' ? 'bg-[#1a1a1a] text-[#fafaf9]' : 'bg-[#fafaf9] text-[#1a1a1a]'} ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ui/SceneWrapper.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
_c = SceneWrapper;
var _c;
__turbopack_context__.k.register(_c, "SceneWrapper");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/scenes/OpeningScene.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OpeningScene",
    ()=>OpeningScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/SceneWrapper.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
function OpeningScene({ onNext }) {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OpeningScene.useEffect": ()=>{
            // Auto advance in 5s
            const timer = setTimeout({
                "OpeningScene.useEffect.timer": ()=>{
                    onNext();
                }
            }["OpeningScene.useEffect.timer"], 5000);
            return ({
                "OpeningScene.useEffect": ()=>clearTimeout(timer)
            })["OpeningScene.useEffect"];
        }
    }["OpeningScene.useEffect"], [
        onNext
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SceneWrapper"], {
        theme: "dark",
        className: "p-8 md:p-16 h-screen flex flex-col justify-between",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-start",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].p, {
                    initial: {
                        opacity: 0,
                        y: 6
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: 1.8,
                        delay: 0.4,
                        ease: [
                            0.25,
                            0.1,
                            0,
                            1
                        ]
                    },
                    className: "font-serif-garamond italic text-[13px] tracking-widest text-[#A09C95]",
                    children: "Prepared exclusively for"
                }, void 0, false, {
                    fileName: "[project]/components/scenes/OpeningScene.tsx",
                    lineNumber: 23,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/scenes/OpeningScene.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col items-center text-center py-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 10
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: 1.2,
                            delay: 0.8
                        },
                        className: "text-[11px] uppercase tracking-[0.3em] mb-4 text-[#ea580c] font-black",
                        children: "Bespoke Co-Creation System // 2026"
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/OpeningScene.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "font-display font-black text-[50px] md:text-[100px] leading-[0.85] uppercase tracking-tighter text-[#fafaf9] mb-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "block",
                                children: "NOVELLE"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/OpeningScene.tsx",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[#ea580c]",
                                children: "COUTURE"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/OpeningScene.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/OpeningScene.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].p, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 0.7
                        },
                        transition: {
                            duration: 1.2,
                            delay: 1.8
                        },
                        className: "mt-4 text-sm md:text-base max-w-md leading-relaxed text-neutral-300 font-sans tracking-wide",
                        children: "An immersive, high-contrast digital stage for bespoke seating specification and collaborative curation."
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/OpeningScene.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/OpeningScene.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-between items-end border-t border-neutral-800/40 pt-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[10px] uppercase tracking-[0.15em] text-neutral-500 font-sans",
                            children: "A to Z Concept Pilot · 2026"
                        }, void 0, false, {
                            fileName: "[project]/components/scenes/OpeningScene.tsx",
                            lineNumber: 60,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/OpeningScene.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                                initial: {
                                    opacity: 0
                                },
                                animate: {
                                    opacity: 1
                                },
                                transition: {
                                    delay: 2.4,
                                    duration: 0.8
                                },
                                className: "font-sans font-light text-[11px] tracking-[0.2em] uppercase text-[#A09C95]",
                                children: "Concept Demo"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/OpeningScene.tsx",
                                lineNumber: 65,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                initial: {
                                    width: 0
                                },
                                animate: {
                                    width: 48
                                },
                                transition: {
                                    delay: 2.4,
                                    duration: 0.8,
                                    ease: 'easeOut'
                                },
                                className: "h-[1px] bg-[#A09C95]"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/OpeningScene.tsx",
                                lineNumber: 73,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/OpeningScene.tsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/OpeningScene.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/scenes/OpeningScene.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_s(OpeningScene, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = OpeningScene;
var _c;
__turbopack_context__.k.register(_c, "OpeningScene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/NovelleDivider.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NovelleDivider",
    ()=>NovelleDivider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [client] (ecmascript) <locals>");
;
;
function NovelleDivider({ delay = 0.5, width = 'w-full', className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `overflow-hidden py-4 ${className}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
            initial: {
                width: '0%'
            },
            animate: {
                width: '100%'
            },
            transition: {
                duration: 1.4,
                delay,
                ease: [
                    0.25,
                    0.1,
                    0,
                    1
                ]
            },
            className: `h-[1px] bg-neutral-300 ${width}`
        }, void 0, false, {
            fileName: "[project]/components/ui/NovelleDivider.tsx",
            lineNumber: 12,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui/NovelleDivider.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = NovelleDivider;
var _c;
__turbopack_context__.k.register(_c, "NovelleDivider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/scenes/ProductScene.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductScene",
    ()=>ProductScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/SceneWrapper.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$NovelleDivider$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/NovelleDivider.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
function ProductScene({ onNext }) {
    _s();
    const [product, setProduct] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductScene.useEffect": ()=>{
            fetch('/api/products/meridian-sofa').then({
                "ProductScene.useEffect": (res)=>res.json()
            }["ProductScene.useEffect"]).then({
                "ProductScene.useEffect": (res)=>{
                    if (res.success) {
                        setProduct(res.data);
                    }
                    setLoading(false);
                }
            }["ProductScene.useEffect"]).catch({
                "ProductScene.useEffect": (err)=>{
                    console.error('Error fetching product specs:', err);
                    setLoading(false);
                }
            }["ProductScene.useEffect"]);
        }
    }["ProductScene.useEffect"], []);
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-screen bg-[#FAF8F4] flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "font-sans font-light text-xs tracking-[0.2em] uppercase animate-pulse text-[#A09C95]",
                children: "Curating Gallery Details..."
            }, void 0, false, {
                fileName: "[project]/components/scenes/ProductScene.tsx",
                lineNumber: 32,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/scenes/ProductScene.tsx",
            lineNumber: 31,
            columnNumber: 7
        }, this);
    }
    const p = product || {
        name: 'The Meridian',
        collection: 'Meridian Collection',
        tagline: 'Bespoke seating, designed to order.',
        startingPrice: 12400,
        dimensions: {
            widthDefault: 248,
            depthCm: 102,
            heightCm: 71
        },
        materials: {
            cushioning: 'Feather-down cushioning',
            upholstery: 'Italian linen upholstery',
            legs: 'Solid American walnut legs'
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SceneWrapper"], {
        theme: "light",
        className: "min-h-screen grid grid-cols-1 lg:grid-cols-[65vw_35vw] overflow-hidden relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 -rotate-90 origin-left items-center gap-2 pointer-events-none z-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-[11px] font-display tracking-[0.3em] font-black uppercase text-[#1a1a1a] whitespace-nowrap",
                    children: "NOVELLE HOME COUTURE"
                }, void 0, false, {
                    fileName: "[project]/components/scenes/ProductScene.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/scenes/ProductScene.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative h-[45vh] lg:h-screen bg-neutral-200 overflow-hidden select-none",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                    initial: {
                        scale: 1.05,
                        opacity: 0
                    },
                    animate: {
                        scale: 1,
                        opacity: 1
                    },
                    transition: {
                        duration: 1.8,
                        ease: [
                            0.25,
                            0.1,
                            0,
                            1
                        ]
                    },
                    className: "absolute inset-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: p.images && p.images[0] ? p.images[0] : "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1400",
                            alt: "The Meridian Sofa",
                            className: "w-full h-full object-cover"
                        }, void 0, false, {
                            fileName: "[project]/components/scenes/ProductScene.tsx",
                            lineNumber: 67,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 bg-[#1a1a1a]/5 mix-blend-multiply"
                        }, void 0, false, {
                            fileName: "[project]/components/scenes/ProductScene.tsx",
                            lineNumber: 73,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/scenes/ProductScene.tsx",
                    lineNumber: 60,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/scenes/ProductScene.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hidden lg:block w-[1px] bg-[#1a1a1a] h-full absolute left-[65vw] top-0"
            }, void 0, false, {
                fileName: "[project]/components/scenes/ProductScene.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col justify-between p-8 md:p-12 lg:p-16 bg-[#fafaf9] overflow-y-auto h-auto lg:h-screen",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pt-4 lg:pt-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                initial: {
                                    opacity: 0,
                                    y: 10
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 1,
                                    delay: 0.3
                                },
                                className: "space-y-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-display font-black text-[11px] tracking-[0.3em] text-[#ea580c] uppercase",
                                        children: "NOVELLE"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ProductScene.tsx",
                                        lineNumber: 91,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-12 h-[2px] bg-[#ea580c] my-3"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ProductScene.tsx",
                                        lineNumber: 94,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-display font-black text-[50px] leading-[0.85] uppercase tracking-tighter text-[#1a1a1a]",
                                        children: "THE"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ProductScene.tsx",
                                        lineNumber: 95,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-display font-black text-[65px] leading-[0.85] uppercase tracking-tighter text-[#ea580c]",
                                        children: "MERIDIAN"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ProductScene.tsx",
                                        lineNumber: 98,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-sans font-semibold text-[12px] tracking-widest text-[#787878] uppercase pt-4",
                                        children: "Bespoke · Designed to Order"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ProductScene.tsx",
                                        lineNumber: 101,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/scenes/ProductScene.tsx",
                                lineNumber: 85,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$NovelleDivider$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["NovelleDivider"], {
                                delay: 0.6
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ProductScene.tsx",
                                lineNumber: 106,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                initial: {
                                    opacity: 0,
                                    y: 10
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 1,
                                    delay: 0.8
                                },
                                className: "grid grid-cols-1 md:grid-cols-2 gap-6 py-6 border-y border-[#1a1a1a] my-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "block font-display font-bold text-[10px] tracking-[0.2em] text-[#ea580c] uppercase",
                                                children: "DIMENSIONS (CM)"
                                            }, void 0, false, {
                                                fileName: "[project]/components/scenes/ProductScene.tsx",
                                                lineNumber: 116,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-display font-black text-2xl tracking-tighter text-[#1a1a1a]",
                                                children: [
                                                    "W ",
                                                    p.dimensions.widthDefault,
                                                    " · D ",
                                                    p.dimensions.depthCm,
                                                    " · H ",
                                                    p.dimensions.heightCm
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/scenes/ProductScene.tsx",
                                                lineNumber: 119,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/scenes/ProductScene.tsx",
                                        lineNumber: 115,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "block font-display font-bold text-[10px] tracking-[0.2em] text-[#ea580c] uppercase",
                                                children: "CURATED MATERIALS"
                                            }, void 0, false, {
                                                fileName: "[project]/components/scenes/ProductScene.tsx",
                                                lineNumber: 125,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "font-sans font-medium text-xs tracking-wide leading-relaxed text-[#242424] space-y-1 list-disc pl-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        children: p.materials.cushioning
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/scenes/ProductScene.tsx",
                                                        lineNumber: 129,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        children: p.materials.upholstery
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/scenes/ProductScene.tsx",
                                                        lineNumber: 130,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        children: p.materials.legs
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/scenes/ProductScene.tsx",
                                                        lineNumber: 131,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/scenes/ProductScene.tsx",
                                                lineNumber: 128,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/scenes/ProductScene.tsx",
                                        lineNumber: 124,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/scenes/ProductScene.tsx",
                                lineNumber: 109,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/ProductScene.tsx",
                        lineNumber: 84,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 15
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: 1,
                            delay: 1.2
                        },
                        className: "pt-8 border-t border-[#1a1a1a]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onNext,
                                className: "group w-full flex justify-between items-center bg-[#ea580c] hover:bg-[#c2410c] text-[#fafaf9] py-4 px-6 rounded-[2px] transition-all duration-300 shadow-sm font-display font-black text-[13px] tracking-[0.25em] uppercase",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Explore Customisation"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ProductScene.tsx",
                                        lineNumber: 148,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm transform group-hover:translate-x-1.5 transition-transform duration-300",
                                        children: "→"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ProductScene.tsx",
                                        lineNumber: 149,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/scenes/ProductScene.tsx",
                                lineNumber: 144,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between items-center mt-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-display font-black text-lg text-[#1a1a1a] tracking-tight",
                                        children: [
                                            "From £",
                                            p.startingPrice.toLocaleString()
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/scenes/ProductScene.tsx",
                                        lineNumber: 155,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-mono text-[10px] text-[#787878]",
                                        children: [
                                            p.currency || 'GBP',
                                            " · Bespoke Order"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/scenes/ProductScene.tsx",
                                        lineNumber: 158,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/scenes/ProductScene.tsx",
                                lineNumber: 154,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/ProductScene.tsx",
                        lineNumber: 138,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/ProductScene.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/scenes/ProductScene.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}
_s(ProductScene, "fMvLS56bByYMCwfNM+kY3O3dlMw=");
_c = ProductScene;
var _c;
__turbopack_context__.k.register(_c, "ProductScene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/stores/configStore.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useConfigStore",
    ()=>useConfigStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/middleware.mjs [client] (ecmascript)");
;
;
const useConfigStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["create"])()((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["persist"])((set, get)=>({
        productSlug: 'meridian-sofa',
        fabric: {
            id: 'ivory-linen',
            name: 'Ivory Linen',
            colorHex: '#D9CFC0'
        },
        woodFinish: {
            id: 'natural-oak',
            name: 'Natural Oak',
            colorHex: '#C4A882'
        },
        widthCm: 248,
        savedConfigId: null,
        adminSettings: {
            arBgUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200',
            cushionCount: 3,
            legThickness: 0.06,
            legHeight: 0.24,
            modelScale: 1.0
        },
        productData: null,
        setFabric: (fabric)=>set({
                fabric
            }),
        setWoodFinish: (woodFinish)=>set({
                woodFinish
            }),
        setWidth: (widthCm)=>set({
                widthCm
            }),
        setSavedConfigId: (savedConfigId)=>set({
                savedConfigId
            }),
        setAdminSettings: (adminSettings)=>set({
                adminSettings
            }),
        setProductData: (productData)=>set({
                productData
            }),
        fetchAdminSettings: async ()=>{
            try {
                const res = await fetch('/api/admin/settings');
                const d = await res.json();
                if (d.success && d.data) {
                    set({
                        adminSettings: d.data
                    });
                }
            } catch (e) {
                console.error('Failed to fetch admin settings:', e);
            }
        },
        fetchProductData: async ()=>{
            try {
                const res = await fetch(`/api/products/${get().productSlug}`);
                const d = await res.json();
                if (d.success && d.data) {
                    set({
                        productData: d.data
                    });
                    // Adjust defaults if needed
                    const currentFabric = get().fabric;
                    const currentWood = get().woodFinish;
                    // Check if current fabric is in the list, otherwise select default
                    const hasFabric = d.data.fabrics?.some((f)=>f.id === currentFabric.id);
                    if (!hasFabric && d.data.fabrics?.length > 0) {
                        const def = d.data.fabrics.find((f)=>f.isDefault) || d.data.fabrics[0];
                        set({
                            fabric: {
                                id: def.id,
                                name: def.name,
                                colorHex: def.colorHex
                            }
                        });
                    }
                    // Check if current wood finish is in the list, otherwise select default
                    const hasWood = d.data.woodFinishes?.some((w)=>w.id === currentWood.id);
                    if (!hasWood && d.data.woodFinishes?.length > 0) {
                        const def = d.data.woodFinishes.find((w)=>w.isDefault) || d.data.woodFinishes[0];
                        set({
                            woodFinish: {
                                id: def.id,
                                name: def.name,
                                colorHex: def.colorHex
                            }
                        });
                    }
                }
            } catch (e) {
                console.error('Failed to fetch product data:', e);
            }
        }
    }), {
    name: 'novelle-config',
    partialize: (state)=>({
            fabric: state.fabric,
            woodFinish: state.woodFinish,
            widthCm: state.widthCm,
            savedConfigId: state.savedConfigId
        })
}));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/three/NovelleRenderer.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NovelleRenderer",
    ()=>NovelleRenderer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Environment$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Environment.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [client] (ecmascript)");
;
;
;
;
const LIGHTING = {
    product: {
        ambient: {
            color: '#FFF8F0',
            intensity: 0.9
        },
        directional: {
            color: '#FFE8C0',
            intensity: 1.2,
            position: [
                2,
                3,
                2
            ]
        },
        fill: {
            color: '#E8F0FF',
            intensity: 0.3,
            position: [
                -2,
                1,
                -1
            ]
        }
    },
    ar: {
        ambient: {
            color: '#FFF5E6',
            intensity: 0.8
        },
        directional: {
            color: '#FFE8C8',
            intensity: 1.4,
            position: [
                3,
                5,
                2
            ]
        }
    },
    architect: {
        ambient: {
            color: '#F5F0E8',
            intensity: 1.0
        },
        directional: {
            color: '#FFFFFF',
            intensity: 0.9,
            position: [
                1,
                4,
                3
            ]
        }
    }
};
function NovelleRenderer({ mode, children, transparent = false }) {
    const lights = LIGHTING[mode];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full h-full relative",
        style: {
            minHeight: '200px'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
            shadows: true,
            gl: {
                alpha: transparent,
                antialias: true,
                toneMapping: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["ACESFilmicToneMapping"],
                toneMappingExposure: 1.1
            },
            camera: {
                position: [
                    0,
                    1.2,
                    3.5
                ],
                fov: 40
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ambientLight", {
                    color: lights.ambient.color,
                    intensity: lights.ambient.intensity
                }, void 0, false, {
                    fileName: "[project]/components/three/NovelleRenderer.tsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                    color: lights.directional.color,
                    intensity: lights.directional.intensity,
                    position: lights.directional.position,
                    castShadow: true,
                    "shadow-radius": 8,
                    "shadow-mapSize": [
                        1024,
                        1024
                    ]
                }, void 0, false, {
                    fileName: "[project]/components/three/NovelleRenderer.tsx",
                    lineNumber: 43,
                    columnNumber: 9
                }, this),
                mode === 'product' && 'fill' in lights && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                    color: lights.fill.color,
                    intensity: lights.fill.intensity,
                    position: lights.fill.position
                }, void 0, false, {
                    fileName: "[project]/components/three/NovelleRenderer.tsx",
                    lineNumber: 52,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Environment$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Environment"], {
                    preset: "apartment"
                }, void 0, false, {
                    fileName: "[project]/components/three/NovelleRenderer.tsx",
                    lineNumber: 58,
                    columnNumber: 9
                }, this),
                children
            ]
        }, void 0, true, {
            fileName: "[project]/components/three/NovelleRenderer.tsx",
            lineNumber: 32,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/three/NovelleRenderer.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
_c = NovelleRenderer;
var _c;
__turbopack_context__.k.register(_c, "NovelleRenderer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/three/SofaModel.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SofaModel",
    ()=>SofaModel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-b389eeca.esm.js [client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$ContactShadows$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/ContactShadows.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/stores/configStore.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
function SofaModel({ fabricColorHex, woodColorHex, autoRotate = false, rotateSpeed = 0.003, widthCm = 248 }) {
    _s();
    const groupRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const fabricMatsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const woodMatsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const prevFabric = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(fabricColorHex);
    const prevWood = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(woodColorHex);
    const { adminSettings } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfigStore"])();
    const cushionCount = adminSettings?.cushionCount || 3;
    const legThickness = adminSettings?.legThickness || 0.06;
    const legHeight = adminSettings?.legHeight || 0.24;
    const modelScale = adminSettings?.modelScale || 1.0;
    // Map fabric options to custom rough/metallic textures or standard luxury finishes
    const fabricMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
        color: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Color"](fabricColorHex),
        roughness: 0.85,
        metalness: 0.0
    });
    const woodMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
        color: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Color"](woodColorHex),
        roughness: 0.4,
        metalness: 0.05
    });
    // Track materials to update them inside lerps
    if (!fabricMatsRef.current.includes(fabricMaterial)) {
        fabricMatsRef.current.push(fabricMaterial);
    }
    if (!woodMatsRef.current.includes(woodMaterial)) {
        woodMatsRef.current.push(woodMaterial);
    }
    // Animate material color changes via GSAP proxy
    const animateMaterial = (mats, targetHex, duration = 0.6)=>{
        const target = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Color"](targetHex);
        mats.forEach((mat)=>{
            const proxy = {
                r: mat.color.r,
                g: mat.color.g,
                b: mat.color.b
            };
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].to(proxy, {
                r: target.r,
                g: target.g,
                b: target.b,
                duration,
                ease: 'power2.out',
                onUpdate: ()=>{
                    mat.color.setRGB(proxy.r, proxy.g, proxy.b);
                    mat.needsUpdate = true;
                }
            });
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "SofaModel.useFrame": (state, delta)=>{
            if (autoRotate && groupRef.current) {
                groupRef.current.rotation.y += delta * rotateSpeed * 60;
            }
        }
    }["SofaModel.useFrame"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SofaModel.useEffect": ()=>{
            if (prevFabric.current !== fabricColorHex) {
                animateMaterial(fabricMatsRef.current, fabricColorHex, 0.6);
                prevFabric.current = fabricColorHex;
            }
        }
    }["SofaModel.useEffect"], [
        fabricColorHex
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SofaModel.useEffect": ()=>{
            if (prevWood.current !== woodColorHex) {
                animateMaterial(woodMatsRef.current, woodColorHex, 0.4);
                prevWood.current = woodColorHex;
            }
        }
    }["SofaModel.useEffect"], [
        woodColorHex
    ]);
    // Dynamic width scale based on selected width widthCm (ranging from 180 to 320 cm)
    const widthScale = widthCm / 248; // Base width is 248cm
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        ref: groupRef,
        position: [
            0,
            -0.2,
            0
        ],
        scale: [
            modelScale,
            modelScale,
            modelScale
        ],
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                castShadow: true,
                receiveShadow: true,
                position: [
                    0,
                    0.1,
                    0
                ],
                material: woodMaterial,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                    args: [
                        2.8 * widthScale,
                        0.2,
                        1.0
                    ]
                }, void 0, false, {
                    fileName: "[project]/components/three/SofaModel.tsx",
                    lineNumber: 106,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/three/SofaModel.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                castShadow: true,
                position: [
                    0,
                    0.28,
                    0.05
                ],
                material: fabricMaterial,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                    args: [
                        2.6 * widthScale,
                        0.18,
                        0.85
                    ]
                }, void 0, false, {
                    fileName: "[project]/components/three/SofaModel.tsx",
                    lineNumber: 111,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/three/SofaModel.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                castShadow: true,
                position: [
                    0,
                    0.7,
                    -0.42
                ],
                material: fabricMaterial,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                    args: [
                        2.6 * widthScale,
                        0.65,
                        0.15
                    ]
                }, void 0, false, {
                    fileName: "[project]/components/three/SofaModel.tsx",
                    lineNumber: 116,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/three/SofaModel.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                castShadow: true,
                position: [
                    -1.37 * widthScale - 0.01,
                    0.4,
                    0
                ],
                material: fabricMaterial,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                    args: [
                        0.15,
                        0.45,
                        1.0
                    ]
                }, void 0, false, {
                    fileName: "[project]/components/three/SofaModel.tsx",
                    lineNumber: 121,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/three/SofaModel.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                castShadow: true,
                position: [
                    1.37 * widthScale + 0.01,
                    0.4,
                    0
                ],
                material: fabricMaterial,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                    args: [
                        0.15,
                        0.45,
                        1.0
                    ]
                }, void 0, false, {
                    fileName: "[project]/components/three/SofaModel.tsx",
                    lineNumber: 126,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/three/SofaModel.tsx",
                lineNumber: 125,
                columnNumber: 7
            }, this),
            [
                [
                    -1.2 * widthScale,
                    -0.35
                ],
                [
                    1.2 * widthScale,
                    -0.35
                ],
                [
                    -1.2 * widthScale,
                    0.35
                ],
                [
                    1.2 * widthScale,
                    0.35
                ]
            ].map(([x, z], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                    castShadow: true,
                    position: [
                        x,
                        -legHeight / 2,
                        z
                    ],
                    material: woodMaterial,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                        args: [
                            legThickness,
                            legHeight,
                            legThickness
                        ]
                    }, void 0, false, {
                        fileName: "[project]/components/three/SofaModel.tsx",
                        lineNumber: 137,
                        columnNumber: 11
                    }, this)
                }, i, false, {
                    fileName: "[project]/components/three/SofaModel.tsx",
                    lineNumber: 136,
                    columnNumber: 9
                }, this)),
            Array.from({
                length: cushionCount
            }).map((_, idx)=>{
                const totalWidth = 2.6 * widthScale;
                const cushionWidth = totalWidth / cushionCount * 0.95;
                // Spacing from left to right
                const step = totalWidth / cushionCount;
                const startX = -totalWidth / 2 + step / 2;
                const x = startX + idx * step;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                    castShadow: true,
                    position: [
                        x,
                        0.71,
                        -0.37
                    ],
                    rotation: [
                        0.05 * (idx - (cushionCount - 1) / 2),
                        0,
                        0
                    ],
                    material: fabricMaterial,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                        args: [
                            cushionWidth,
                            0.55,
                            0.2
                        ]
                    }, void 0, false, {
                        fileName: "[project]/components/three/SofaModel.tsx",
                        lineNumber: 159,
                        columnNumber: 13
                    }, this)
                }, idx, false, {
                    fileName: "[project]/components/three/SofaModel.tsx",
                    lineNumber: 152,
                    columnNumber: 11
                }, this);
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$ContactShadows$2e$js__$5b$client$5d$__$28$ecmascript$29$__["ContactShadows"], {
                opacity: 0.35,
                scale: 4,
                blur: 2,
                far: 1.5,
                resolution: 256,
                color: "#2E2C28",
                position: [
                    0,
                    -0.24,
                    0
                ]
            }, void 0, false, {
                fileName: "[project]/components/three/SofaModel.tsx",
                lineNumber: 164,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/three/SofaModel.tsx",
        lineNumber: 103,
        columnNumber: 5
    }, this);
}
_s(SofaModel, "kWG6BgrGTkWqINBwQpNEKMLCfM8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfigStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c = SofaModel;
var _c;
__turbopack_context__.k.register(_c, "SofaModel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/three/ProductViewer.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductViewer",
    ()=>ProductViewer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$NovelleRenderer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/NovelleRenderer.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$SofaModel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/SofaModel.tsx [client] (ecmascript)");
;
;
;
function ProductViewer({ fabricColorHex, woodColorHex, widthCm = 248 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full h-full min-h-[220px] md:min-h-[280px] bg-neutral-100 rounded border border-neutral-200 overflow-hidden relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-2 left-2 w-3 h-3 border-t border-l border-neutral-400"
            }, void 0, false, {
                fileName: "[project]/components/three/ProductViewer.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-2 right-2 w-3 h-3 border-t border-r border-neutral-400"
            }, void 0, false, {
                fileName: "[project]/components/three/ProductViewer.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-2 left-2 w-3 h-3 border-b border-l border-neutral-400"
            }, void 0, false, {
                fileName: "[project]/components/three/ProductViewer.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-2 right-2 w-3 h-3 border-b border-r border-neutral-400"
            }, void 0, false, {
                fileName: "[project]/components/three/ProductViewer.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$NovelleRenderer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["NovelleRenderer"], {
                mode: "product",
                transparent: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$SofaModel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SofaModel"], {
                    fabricColorHex: fabricColorHex,
                    woodColorHex: woodColorHex,
                    widthCm: widthCm,
                    autoRotate: true,
                    rotateSpeed: 0.0015
                }, void 0, false, {
                    fileName: "[project]/components/three/ProductViewer.tsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/three/ProductViewer.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-2 left-4 pointer-events-none",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-[9px] uppercase tracking-[0.15em] text-neutral-500 font-mono",
                    children: "3D Interactive Engine Active"
                }, void 0, false, {
                    fileName: "[project]/components/three/ProductViewer.tsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/three/ProductViewer.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/three/ProductViewer.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
_c = ProductViewer;
var _c;
__turbopack_context__.k.register(_c, "ProductViewer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/MaterialSwatch.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MaterialSwatch",
    ()=>MaterialSwatch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
;
function MaterialSwatch({ id, name, colorHex, type, isSelected, onClick }) {
    if (type === 'fabric') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: onClick,
            type: "button",
            className: "flex flex-col items-center group focus:outline-none",
            id: `swatch-fabric-${id}`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-[72px] h-[72px] relative transition-all duration-300",
                    style: {
                        backgroundColor: colorHex,
                        borderRadius: '2px',
                        outline: isSelected ? '1.5px solid var(--c-ink)' : '0px solid transparent',
                        outlineOffset: isSelected ? '3px' : '0px'
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-white/5 opacity-40 mix-blend-overlay pointer-events-none"
                    }, void 0, false, {
                        fileName: "[project]/components/ui/MaterialSwatch.tsx",
                        lineNumber: 29,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/ui/MaterialSwatch.tsx",
                    lineNumber: 19,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-[11px] text-neutral-500 mt-2 font-sans tracking-wide transition-colors group-hover:text-neutral-900",
                    children: name
                }, void 0, false, {
                    fileName: "[project]/components/ui/MaterialSwatch.tsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ui/MaterialSwatch.tsx",
            lineNumber: 13,
            columnNumber: 7
        }, this);
    }
    // Wood
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        onClick: onClick,
        type: "button",
        className: "flex flex-col items-center group focus:outline-none",
        id: `swatch-wood-${id}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-[52px] h-[52px] relative transition-all duration-300",
                style: {
                    backgroundColor: colorHex,
                    borderRadius: '50%',
                    outline: isSelected ? '1.5px solid var(--c-ink)' : '0px solid transparent',
                    outlineOffset: isSelected ? '3px' : '0px'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute inset-2 border border-black/10 rounded-full opacity-40"
                }, void 0, false, {
                    fileName: "[project]/components/ui/MaterialSwatch.tsx",
                    lineNumber: 56,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ui/MaterialSwatch.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-[11px] text-neutral-500 mt-2 font-sans tracking-wide transition-colors group-hover:text-neutral-900",
                children: name
            }, void 0, false, {
                fileName: "[project]/components/ui/MaterialSwatch.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/MaterialSwatch.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_c = MaterialSwatch;
var _c;
__turbopack_context__.k.register(_c, "MaterialSwatch");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/scenes/ConfigureScene.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ConfigureScene",
    ()=>ConfigureScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/stores/configStore.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$ProductViewer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/ProductViewer.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$MaterialSwatch$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/MaterialSwatch.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/SceneWrapper.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
const FABRICS = [
    {
        id: 'ivory-linen',
        name: 'Ivory Linen',
        colorHex: '#D9CFC0'
    },
    {
        id: 'cloud-grey',
        name: 'Cloud Grey',
        colorHex: '#B4B2AD'
    },
    {
        id: 'moss-linen',
        name: 'Moss Linen',
        colorHex: '#4A4F3C'
    },
    {
        id: 'charcoal-boucle',
        name: 'Charcoal Boucle',
        colorHex: '#3A3835'
    },
    {
        id: 'terracotta',
        name: 'Terracotta',
        colorHex: '#8B5E4A'
    }
];
const WOOD_FINISHES = [
    {
        id: 'natural-oak',
        name: 'Natural Oak',
        colorHex: '#C4A882'
    },
    {
        id: 'smoked-oak',
        name: 'Smoked Oak',
        colorHex: '#8A7563'
    },
    {
        id: 'american-walnut',
        name: 'American Walnut',
        colorHex: '#7A5C3D'
    }
];
function ConfigureScene({ onNext, onJumpToScene }) {
    _s();
    const { productSlug, fabric, woodFinish, widthCm, savedConfigId, setFabric, setWoodFinish, setWidth, setSavedConfigId, productData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfigStore"])();
    const fabricsList = productData?.fabrics || FABRICS;
    const woodFinishesList = productData?.woodFinishes || WOOD_FINISHES;
    const [saving, setSaving] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showShareModal, setShowShareModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [shareUrl, setShareUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [copyStatus, setCopyStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('Copy Link');
    // Automatically save to DB when config changes (Debounced slightly, or direct on CTA clicks to be fully reliable)
    const persistConfiguration = async ()=>{
        setSaving(true);
        try {
            const res = await fetch('/api/configurations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    productSlug,
                    fabric,
                    woodFinish,
                    widthCm,
                    source: 'web'
                })
            });
            const data = await res.json();
            if (data.success) {
                setSavedConfigId(data.data.configId);
                return data.data.configId;
            }
        } catch (err) {
            console.error('Failed to persist custom configuration:', err);
        } finally{
            setSaving(false);
        }
        return null;
    };
    const handleARProceed = async ()=>{
        const configId = await persistConfiguration();
        if (configId) {
            onNext();
        }
    };
    const handleShare = async ()=>{
        let configId = savedConfigId;
        if (!configId) {
            configId = await persistConfiguration();
        }
        if (!configId) return;
        setSaving(true);
        try {
            const res = await fetch('/api/collaborate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    configId,
                    initiatorName: 'Client Co-creator'
                })
            });
            const data = await res.json();
            if (data.success) {
                setShareUrl(data.data.shareUrl);
                setShowShareModal(true);
            }
        } catch (err) {
            console.error('Failed to create collaboration session:', err);
        } finally{
            setSaving(false);
        }
    };
    const handleCopyLink = ()=>{
        navigator.clipboard.writeText(shareUrl);
        setCopyStatus('Copied!');
        setTimeout(()=>setCopyStatus('Copy Link'), 2000);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SceneWrapper"], {
        theme: "light",
        className: "min-h-screen p-6 md:p-12 lg:p-16 flex flex-col justify-between",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-between items-center border-b-2 border-[#1a1a1a] pb-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black",
                                children: "Couture Studio // Live Editor"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                lineNumber: 125,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-3xl font-display font-black text-[#1a1a1a] uppercase tracking-tighter mt-1",
                                children: "The Meridian Bespoke Editor"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                lineNumber: 128,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                        lineNumber: 124,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-right",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xs font-mono font-black text-[#1a1a1a] uppercase tracking-widest",
                            children: "MODEL: M-2026"
                        }, void 0, false, {
                            fileName: "[project]/components/scenes/ConfigureScene.tsx",
                            lineNumber: 133,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                        lineNumber: 132,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                lineNumber: 123,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 lg:gap-12 items-center my-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-full h-[280px] md:h-[400px]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$ProductViewer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ProductViewer"], {
                                    fabricColorHex: fabric.colorHex,
                                    woodColorHex: woodFinish.colorHex,
                                    widthCm: widthCm
                                }, void 0, false, {
                                    fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                    lineNumber: 145,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                lineNumber: 144,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between text-[11px] font-sans font-semibold text-[#787878] uppercase tracking-wider",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "Dimensions: ",
                                            widthCm,
                                            "W × 102D × 71H cm"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                        lineNumber: 152,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "italic text-[#ea580c]",
                                        children: "Orbit Activated · Drag to rotate"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                        lineNumber: 153,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                lineNumber: 151,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                        lineNumber: 143,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "block text-[11px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black",
                                        children: "01 // CURATED FABRICS"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                        lineNumber: 162,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap gap-4 pt-1",
                                        children: fabricsList.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$MaterialSwatch$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["MaterialSwatch"], {
                                                id: f.id,
                                                name: f.name,
                                                colorHex: f.colorHex,
                                                type: "fabric",
                                                isSelected: fabric.id === f.id,
                                                onClick: ()=>setFabric(f)
                                            }, f.id, false, {
                                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                                lineNumber: 167,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                        lineNumber: 165,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                lineNumber: 161,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-[2px] bg-[#1a1a1a]"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                lineNumber: 180,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "block text-[11px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black",
                                        children: "02 // TIMBER LEG FINISH"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                        lineNumber: 184,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-6 pt-1",
                                        children: woodFinishesList.map((w)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$MaterialSwatch$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["MaterialSwatch"], {
                                                id: w.id,
                                                name: w.name,
                                                colorHex: w.colorHex,
                                                type: "wood",
                                                isSelected: woodFinish.id === w.id,
                                                onClick: ()=>setWoodFinish(w)
                                            }, w.id, false, {
                                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                                lineNumber: 189,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                        lineNumber: 187,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                lineNumber: 183,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-[2px] bg-[#1a1a1a]"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                lineNumber: 202,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-between items-center text-[11px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "03 // WIDTH SPECIFICATION"
                                            }, void 0, false, {
                                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                                lineNumber: 207,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[#1a1a1a] font-black font-mono text-base",
                                                children: [
                                                    widthCm,
                                                    " CM"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                                lineNumber: 208,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                        lineNumber: 206,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pt-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "range",
                                                min: "180",
                                                max: "320",
                                                value: widthCm,
                                                onChange: (e)=>setWidth(parseInt(e.target.value, 10)),
                                                className: "w-full cursor-ew-resize accent-[#ea580c]"
                                            }, void 0, false, {
                                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                                lineNumber: 211,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between text-[10px] text-[#787878] mt-1 font-mono font-bold uppercase tracking-wider",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Min: 180cm"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                                        lineNumber: 220,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Default: 248cm"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                                        lineNumber: 221,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Max: 320cm"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                                        lineNumber: 222,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                                lineNumber: 219,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                        lineNumber: 210,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                lineNumber: 205,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                        lineNumber: 158,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                lineNumber: 140,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col md:flex-row gap-4 justify-between items-center border-t-2 border-[#1a1a1a] pt-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleShare,
                            disabled: saving,
                            className: "text-xs uppercase tracking-[0.25em] font-black text-[#1a1a1a] hover:text-[#ea580c] transition-colors py-2 px-3 focus:outline-none",
                            children: saving ? 'SAVING SPEC...' : 'SHARE THIS CONFIGURATION →'
                        }, void 0, false, {
                            fileName: "[project]/components/scenes/ConfigureScene.tsx",
                            lineNumber: 234,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                        lineNumber: 233,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleARProceed,
                            disabled: saving,
                            className: "flex items-center gap-3 bg-[#ea580c] hover:bg-[#c2410c] text-white px-8 py-4 rounded-[2px] transition-all duration-300 font-display font-black text-xs tracking-[0.2em] uppercase",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "PROCEED TO SPATIAL AR"
                                }, void 0, false, {
                                    fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                    lineNumber: 249,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-sm",
                                    children: "→"
                                }, void 0, false, {
                                    fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                    lineNumber: 250,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/scenes/ConfigureScene.tsx",
                            lineNumber: 244,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                        lineNumber: 243,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                lineNumber: 232,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: showShareModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    className: "fixed inset-0 bg-[#1a1a1a]/85 backdrop-blur-sm flex items-center justify-center p-4 z-50",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                        initial: {
                            scale: 0.95,
                            y: 15
                        },
                        animate: {
                            scale: 1,
                            y: 0
                        },
                        exit: {
                            scale: 0.95,
                            y: 15
                        },
                        transition: {
                            ease: [
                                0.25,
                                0.1,
                                0,
                                1
                            ]
                        },
                        className: "bg-[#fafaf9] max-w-md w-full p-6 md:p-8 rounded-[2px] border-2 border-[#1a1a1a] shadow-xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-display font-black text-2xl uppercase tracking-tighter text-[#1a1a1a] mb-2",
                                children: "BESPOKE COLLABORATION"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                lineNumber: 271,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-[#4a4a4a] mb-6 font-sans font-semibold leading-relaxed",
                                children: "A custom sharing token has been created. Send this link to your partner or client. Any material configuration updates sync in real time."
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                lineNumber: 274,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2 mb-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        readOnly: true,
                                        value: shareUrl,
                                        className: "bg-white text-[#1a1a1a] text-xs px-3 py-2.5 rounded-[2px] border border-[#1a1a1a] flex-1 font-mono focus:outline-none font-bold"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                        lineNumber: 279,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleCopyLink,
                                        className: "bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs px-4 py-2 rounded-[2px] hover:bg-black transition-colors font-display font-black uppercase tracking-wider",
                                        children: copyStatus
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                        lineNumber: 285,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                lineNumber: 278,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between items-center pt-4 border-t border-[#1a1a1a]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>{
                                            const shareId = shareUrl.split('/').pop();
                                            onJumpToScene(4, {
                                                shareId
                                            }); // Scene 5 is index 4
                                        },
                                        className: "text-xs font-display font-black uppercase tracking-wider text-[#ea580c] hover:underline",
                                        children: "Launch Live Session View →"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                        lineNumber: 294,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setShowShareModal(false),
                                        className: "text-xs uppercase tracking-widest text-[#787878] hover:text-[#1a1a1a] font-black",
                                        children: "Dismiss"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                        lineNumber: 303,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                                lineNumber: 293,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/ConfigureScene.tsx",
                        lineNumber: 264,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/scenes/ConfigureScene.tsx",
                    lineNumber: 258,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/scenes/ConfigureScene.tsx",
                lineNumber: 256,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/scenes/ConfigureScene.tsx",
        lineNumber: 120,
        columnNumber: 5
    }, this);
}
_s(ConfigureScene, "W554dRgH7sUVyXNTagaXh3lw2z8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfigStore"]
    ];
});
_c = ConfigureScene;
var _c;
__turbopack_context__.k.register(_c, "ConfigureScene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/three/ARCanvas.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ARCanvas",
    ()=>ARCanvas
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$NovelleRenderer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/NovelleRenderer.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$SofaModel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/SofaModel.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-b389eeca.esm.js [client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-b389eeca.esm.js [client] (ecmascript) <export C as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/stores/configStore.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$cw$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-cw.js [client] (ecmascript) <export default as RotateCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up.js [client] (ecmascript) <export default as ArrowUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-down.js [client] (ecmascript) <export default as ArrowDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/refresh-cw.js [client] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$keyboard$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Keyboard$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/keyboard.js [client] (ecmascript) <export default as Keyboard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mouse$2d$pointer$2d$click$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MousePointerClick$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mouse-pointer-click.js [client] (ecmascript) <export default as MousePointerClick>");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
;
function InteractiveSofa({ fabricColorHex, woodColorHex, widthCm, targetPosition, setTargetPosition, targetRotation, setTargetRotation, stage }) {
    _s();
    const groupRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isDragging, setIsDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const { raycaster, camera, pointer } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useThree$3e$__["useThree"])();
    // Smoothly lerp towards target position and rotation in the animation frame
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "InteractiveSofa.useFrame": (state, delta)=>{
            if (groupRef.current && stage === 'placed') {
                // Smooth position lerp
                groupRef.current.position.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(groupRef.current.position.x, targetPosition[0], 0.15);
                groupRef.current.position.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(groupRef.current.position.y, targetPosition[1], 0.15);
                groupRef.current.position.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(groupRef.current.position.z, targetPosition[2], 0.15);
                // Smooth rotation lerp
                groupRef.current.rotation.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(groupRef.current.rotation.y, targetRotation, 0.15);
            }
        }
    }["InteractiveSofa.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                rotation: [
                    -Math.PI / 2,
                    0,
                    0
                ],
                position: [
                    0,
                    -0.85,
                    0
                ],
                onPointerDown: (e)=>{
                    if (stage !== 'placed') return;
                    e.stopPropagation();
                    // Move target position to the clicked point on the floor
                    setTargetPosition([
                        e.point.x,
                        -0.65,
                        e.point.z
                    ]);
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("planeGeometry", {
                        args: [
                            150,
                            150
                        ]
                    }, void 0, false, {
                        fileName: "[project]/components/three/ARCanvas.tsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshBasicMaterial", {
                        transparent: true,
                        opacity: 0.0,
                        depthWrite: false
                    }, void 0, false, {
                        fileName: "[project]/components/three/ARCanvas.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/three/ARCanvas.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                ref: groupRef,
                position: [
                    0,
                    -0.65,
                    -0.4
                ],
                onPointerDown: (e)=>{
                    if (stage !== 'placed') return;
                    e.stopPropagation();
                    setIsDragging(true);
                    // Capture pointer for smooth dragging even off-mesh
                    e.target.setPointerCapture(e.pointerId);
                },
                onPointerUp: (e)=>{
                    if (stage !== 'placed') return;
                    e.stopPropagation();
                    setIsDragging(false);
                    e.target.releasePointerCapture(e.pointerId);
                },
                onPointerMove: (e)=>{
                    if (isDragging && stage === 'placed') {
                        e.stopPropagation();
                        // Project raycast onto the floor plane at y = -0.65 using camera and pointer
                        raycaster.setFromCamera(pointer, camera);
                        const floorPlane = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Plane"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Vector3"](0, 1, 0), 0.65);
                        const intersectVec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Vector3"]();
                        raycaster.ray.intersectPlane(floorPlane, intersectVec);
                        // Constrain movement area to keep it within view bounds
                        const constrainedX = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp(intersectVec.x, -2.5, 2.5);
                        const constrainedZ = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp(intersectVec.z, -2.0, 1.0);
                        setTargetPosition([
                            constrainedX,
                            -0.65,
                            constrainedZ
                        ]);
                    }
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$SofaModel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SofaModel"], {
                    fabricColorHex: fabricColorHex,
                    woodColorHex: woodColorHex,
                    widthCm: widthCm,
                    autoRotate: false
                }, void 0, false, {
                    fileName: "[project]/components/three/ARCanvas.tsx",
                    lineNumber: 119,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/three/ARCanvas.tsx",
                lineNumber: 86,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/three/ARCanvas.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
_s(InteractiveSofa, "+sWGQzSc8t4iP7iwazf1tQAJZaQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c = InteractiveSofa;
function ARCanvas({ fabricColorHex, woodColorHex, widthCm = 248 }) {
    _s1();
    const { adminSettings } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfigStore"])();
    const arBgUrl = adminSettings?.arBgUrl || 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200';
    const [stage, setStage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('intro');
    const [targetPosition, setTargetPosition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([
        0,
        -0.65,
        -0.4
    ]);
    const [targetRotation, setTargetRotation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0.2); // slight initial angle looks best
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Keyboard and step sizes
    const STEP = 0.12; // translation distance in meters (12cm)
    const ROT_STEP = 0.25; // rotation step in radians
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ARCanvas.useEffect": ()=>{
            // Stage sequence simulated loading
            const timer1 = setTimeout({
                "ARCanvas.useEffect.timer1": ()=>{
                    setStage('scanning');
                }
            }["ARCanvas.useEffect.timer1"], 1200);
            const timer2 = setTimeout({
                "ARCanvas.useEffect.timer2": ()=>{
                    setStage('placed');
                }
            }["ARCanvas.useEffect.timer2"], 2400);
            return ({
                "ARCanvas.useEffect": ()=>{
                    clearTimeout(timer1);
                    clearTimeout(timer2);
                }
            })["ARCanvas.useEffect"];
        }
    }["ARCanvas.useEffect"], []);
    // Keyboard Translation & Rotation Handler
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ARCanvas.useEffect": ()=>{
            if (stage !== 'placed') return;
            const handleKeyDown = {
                "ARCanvas.useEffect.handleKeyDown": (e)=>{
                    const key = e.key.toLowerCase();
                    // Avoid scrolling on arrow press
                    if ([
                        'arrowup',
                        'arrowdown',
                        'arrowleft',
                        'arrowright',
                        ' '
                    ].includes(e.key)) {
                        e.preventDefault();
                    }
                    switch(key){
                        // Translations
                        case 'arrowleft':
                        case 'a':
                            setTargetPosition({
                                "ARCanvas.useEffect.handleKeyDown": (prev)=>[
                                        Math.max(prev[0] - STEP, -2.5),
                                        prev[1],
                                        prev[2]
                                    ]
                            }["ARCanvas.useEffect.handleKeyDown"]);
                            break;
                        case 'arrowright':
                        case 'd':
                            setTargetPosition({
                                "ARCanvas.useEffect.handleKeyDown": (prev)=>[
                                        Math.min(prev[0] + STEP, 2.5),
                                        prev[1],
                                        prev[2]
                                    ]
                            }["ARCanvas.useEffect.handleKeyDown"]);
                            break;
                        case 'arrowup':
                        case 'w':
                            setTargetPosition({
                                "ARCanvas.useEffect.handleKeyDown": (prev)=>[
                                        prev[0],
                                        prev[1],
                                        Math.max(prev[2] - STEP, -2.0)
                                    ]
                            }["ARCanvas.useEffect.handleKeyDown"]);
                            break;
                        case 'arrowdown':
                        case 's':
                            setTargetPosition({
                                "ARCanvas.useEffect.handleKeyDown": (prev)=>[
                                        prev[0],
                                        prev[1],
                                        Math.min(prev[2] + STEP, 1.0)
                                    ]
                            }["ARCanvas.useEffect.handleKeyDown"]);
                            break;
                        // Rotations
                        case 'q':
                            setTargetRotation({
                                "ARCanvas.useEffect.handleKeyDown": (prev)=>prev - ROT_STEP
                            }["ARCanvas.useEffect.handleKeyDown"]);
                            break;
                        case 'e':
                            setTargetRotation({
                                "ARCanvas.useEffect.handleKeyDown": (prev)=>prev + ROT_STEP
                            }["ARCanvas.useEffect.handleKeyDown"]);
                            break;
                        default:
                            break;
                    }
                }
            }["ARCanvas.useEffect.handleKeyDown"];
            window.addEventListener('keydown', handleKeyDown);
            return ({
                "ARCanvas.useEffect": ()=>{
                    window.removeEventListener('keydown', handleKeyDown);
                }
            })["ARCanvas.useEffect"];
        }
    }["ARCanvas.useEffect"], [
        stage
    ]);
    // On-screen Button Actions
    const handleMove = (direction)=>{
        switch(direction){
            case 'left':
                setTargetPosition((prev)=>[
                        Math.max(prev[0] - STEP, -2.5),
                        prev[1],
                        prev[2]
                    ]);
                break;
            case 'right':
                setTargetPosition((prev)=>[
                        Math.min(prev[0] + STEP, 2.5),
                        prev[1],
                        prev[2]
                    ]);
                break;
            case 'up':
                setTargetPosition((prev)=>[
                        prev[0],
                        prev[1],
                        Math.max(prev[2] - STEP, -2.0)
                    ]);
                break;
            case 'down':
                setTargetPosition((prev)=>[
                        prev[0],
                        prev[1],
                        Math.min(prev[2] + STEP, 1.0)
                    ]);
                break;
        }
    };
    const handleRotate = (dir)=>{
        setTargetRotation((prev)=>prev + (dir === 'left' ? -ROT_STEP : ROT_STEP));
    };
    const handleReset = ()=>{
        setTargetPosition([
            0,
            -0.65,
            -0.4
        ]);
        setTargetRotation(0.2);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: "relative w-full h-[60vh] md:h-[75vh] overflow-hidden bg-neutral-900 border-2 border-[#1a1a1a] rounded-[2px]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-cover bg-center transition-opacity duration-1000",
                style: {
                    backgroundImage: `url('${arBgUrl}')`,
                    filter: 'brightness(0.9) contrast(1.02)'
                }
            }, void 0, false, {
                fileName: "[project]/components/three/ARCanvas.tsx",
                lineNumber: 242,
                columnNumber: 7
            }, this),
            stage === 'scanning' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                initial: {
                    y: '-100%'
                },
                animate: {
                    y: '100%'
                },
                transition: {
                    duration: 1.2,
                    ease: 'easeInOut'
                },
                className: "absolute inset-x-0 h-[4px] bg-[#ea580c] shadow-[0_0_20px_#ea580c] z-10"
            }, void 0, false, {
                fileName: "[project]/components/three/ARCanvas.tsx",
                lineNumber: 252,
                columnNumber: 9
            }, this),
            stage === 'scanning' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-[linear-gradient(rgba(234,88,12,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(234,88,12,0.1)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"
            }, void 0, false, {
                fileName: "[project]/components/three/ARCanvas.tsx",
                lineNumber: 262,
                columnNumber: 9
            }, this),
            stage === 'placed' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                initial: {
                    opacity: 0,
                    scale: 0.8
                },
                animate: {
                    opacity: 0.8,
                    scale: 1
                },
                transition: {
                    duration: 1,
                    ease: 'easeOut'
                },
                style: {
                    transform: `translate(-50%, 0) translate(${targetPosition[0] * 120}px, ${targetPosition[2] * 40}px) scale(${1 - targetPosition[2] * 0.15})`
                },
                className: "absolute bottom-[24%] left-1/2 w-[65%] h-[40px] bg-black/45 rounded-[50%] blur-xl pointer-events-none z-10 transition-transform duration-300"
            }, void 0, false, {
                fileName: "[project]/components/three/ARCanvas.tsx",
                lineNumber: 267,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                initial: {
                    opacity: 0
                },
                animate: stage === 'placed' ? {
                    opacity: 1
                } : {
                    opacity: 0
                },
                transition: {
                    duration: 0.9,
                    ease: [
                        0.25,
                        0.1,
                        0,
                        1
                    ]
                },
                className: "absolute inset-0 z-20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$NovelleRenderer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["NovelleRenderer"], {
                    mode: "ar",
                    transparent: true,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InteractiveSofa, {
                        fabricColorHex: fabricColorHex,
                        woodColorHex: woodColorHex,
                        widthCm: widthCm,
                        targetPosition: targetPosition,
                        setTargetPosition: setTargetPosition,
                        targetRotation: targetRotation,
                        setTargetRotation: setTargetRotation,
                        stage: stage
                    }, void 0, false, {
                        fileName: "[project]/components/three/ARCanvas.tsx",
                        lineNumber: 286,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/three/ARCanvas.tsx",
                    lineNumber: 285,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/three/ARCanvas.tsx",
                lineNumber: 279,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: stage === 'placed' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        x: -20
                    },
                    animate: {
                        opacity: 1,
                        x: 0
                    },
                    transition: {
                        duration: 0.5,
                        delay: 0.5
                    },
                    className: "absolute bottom-4 left-4 z-30 bg-[#1a1a1a]/95 text-white p-4 rounded-[2px] border-2 border-[#ea580c] shadow-2xl flex flex-col gap-4 max-w-[280px] backdrop-blur-md",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[9px] font-display tracking-[0.2em] text-[#ea580c] uppercase font-black block",
                                    children: "SPATIAL CONSOLE"
                                }, void 0, false, {
                                    fileName: "[project]/components/three/ARCanvas.tsx",
                                    lineNumber: 309,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[11px] font-sans font-bold text-neutral-300 uppercase tracking-wider block mt-0.5",
                                    children: "Model Position & Orientation"
                                }, void 0, false, {
                                    fileName: "[project]/components/three/ARCanvas.tsx",
                                    lineNumber: 312,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/three/ARCanvas.tsx",
                            lineNumber: 308,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-center gap-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>handleMove('up'),
                                    title: "Move sofa forward",
                                    className: "p-2 bg-neutral-800 hover:bg-[#ea580c] border border-neutral-700 text-white rounded transition-colors active:scale-95",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/ARCanvas.tsx",
                                        lineNumber: 324,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/three/ARCanvas.tsx",
                                    lineNumber: 319,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>handleMove('left'),
                                            title: "Move sofa left",
                                            className: "p-2 bg-neutral-800 hover:bg-[#ea580c] border border-neutral-700 text-white rounded transition-colors active:scale-95",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/components/three/ARCanvas.tsx",
                                                lineNumber: 332,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/three/ARCanvas.tsx",
                                            lineNumber: 327,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: handleReset,
                                            title: "Reset to center",
                                            className: "p-2 bg-neutral-800 hover:bg-[#ea580c] border border-neutral-700 text-[#ea580c] hover:text-white rounded transition-colors active:scale-95 flex items-center justify-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/components/three/ARCanvas.tsx",
                                                lineNumber: 339,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/three/ARCanvas.tsx",
                                            lineNumber: 334,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>handleMove('right'),
                                            title: "Move sofa right",
                                            className: "p-2 bg-neutral-800 hover:bg-[#ea580c] border border-neutral-700 text-white rounded transition-colors active:scale-95",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/components/three/ARCanvas.tsx",
                                                lineNumber: 346,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/three/ARCanvas.tsx",
                                            lineNumber: 341,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/three/ARCanvas.tsx",
                                    lineNumber: 326,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>handleMove('down'),
                                    title: "Move sofa backward",
                                    className: "p-2 bg-neutral-800 hover:bg-[#ea580c] border border-neutral-700 text-white rounded transition-colors active:scale-95",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__["ArrowDown"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/ARCanvas.tsx",
                                        lineNumber: 354,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/three/ARCanvas.tsx",
                                    lineNumber: 349,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/three/ARCanvas.tsx",
                            lineNumber: 318,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-between items-center pt-2 border-t border-neutral-800 text-[10px] font-mono",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-neutral-400 font-bold",
                                    children: [
                                        "X: ",
                                        (targetPosition[0] * 100).toFixed(0),
                                        "cm"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/three/ARCanvas.tsx",
                                    lineNumber: 360,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-neutral-400 font-bold",
                                    children: [
                                        "Z: ",
                                        (targetPosition[2] * 100).toFixed(0),
                                        "cm"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/three/ARCanvas.tsx",
                                    lineNumber: 361,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-neutral-400 font-bold",
                                    children: [
                                        "Angle: ",
                                        (targetRotation * 180 / Math.PI).toFixed(0),
                                        "°"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/three/ARCanvas.tsx",
                                    lineNumber: 362,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/three/ARCanvas.tsx",
                            lineNumber: 359,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-2 gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>handleRotate('left'),
                                    className: "flex items-center justify-center gap-1.5 py-1.5 bg-neutral-800 hover:bg-[#ea580c] border border-neutral-700 text-white rounded text-[10px] font-display font-black uppercase tracking-wider transition-colors",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                            className: "w-3 h-3"
                                        }, void 0, false, {
                                            fileName: "[project]/components/three/ARCanvas.tsx",
                                            lineNumber: 370,
                                            columnNumber: 17
                                        }, this),
                                        "Rotate L"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/three/ARCanvas.tsx",
                                    lineNumber: 366,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>handleRotate('right'),
                                    className: "flex items-center justify-center gap-1.5 py-1.5 bg-neutral-800 hover:bg-[#ea580c] border border-neutral-700 text-white rounded text-[10px] font-display font-black uppercase tracking-wider transition-colors",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$cw$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCw$3e$__["RotateCw"], {
                                            className: "w-3 h-3"
                                        }, void 0, false, {
                                            fileName: "[project]/components/three/ARCanvas.tsx",
                                            lineNumber: 377,
                                            columnNumber: 17
                                        }, this),
                                        "Rotate R"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/three/ARCanvas.tsx",
                                    lineNumber: 373,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/three/ARCanvas.tsx",
                            lineNumber: 365,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "pt-2 border-t border-neutral-800 text-[9px] text-neutral-400 space-y-1 font-sans font-semibold uppercase tracking-wider",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mouse$2d$pointer$2d$click$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MousePointerClick$3e$__["MousePointerClick"], {
                                            className: "w-3 h-3 text-[#ea580c]"
                                        }, void 0, false, {
                                            fileName: "[project]/components/three/ARCanvas.tsx",
                                            lineNumber: 385,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Click floor to place, or drag model"
                                        }, void 0, false, {
                                            fileName: "[project]/components/three/ARCanvas.tsx",
                                            lineNumber: 386,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/three/ARCanvas.tsx",
                                    lineNumber: 384,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$keyboard$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Keyboard$3e$__["Keyboard"], {
                                            className: "w-3 h-3 text-[#ea580c]"
                                        }, void 0, false, {
                                            fileName: "[project]/components/three/ARCanvas.tsx",
                                            lineNumber: 389,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Keys: WASD / Arrows, Q/E to rotate"
                                        }, void 0, false, {
                                            fileName: "[project]/components/three/ARCanvas.tsx",
                                            lineNumber: 390,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/three/ARCanvas.tsx",
                                    lineNumber: 388,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/three/ARCanvas.tsx",
                            lineNumber: 383,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/three/ARCanvas.tsx",
                    lineNumber: 302,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/three/ARCanvas.tsx",
                lineNumber: 300,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-6 inset-x-0 flex flex-col items-center justify-center pointer-events-none z-30",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        y: 10
                    },
                    animate: {
                        opacity: 0.95,
                        y: 0
                    },
                    transition: {
                        delay: 1.5
                    },
                    className: "bg-[#1a1a1a]/95 px-5 py-2.5 rounded-[2px] border-2 border-[#ea580c] shadow-2xl backdrop-blur-md max-w-[90%] text-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[10px] uppercase tracking-[0.25em] text-[#fafaf9] font-display font-black",
                        children: [
                            stage === 'intro' && 'Initializing Spatial Blueprint Camera...',
                            stage === 'scanning' && 'Analyzing Floor Plane & Dimensions...',
                            stage === 'placed' && '✓ Spacial Blueprint Grounded · Freespace Floor Active'
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/three/ARCanvas.tsx",
                        lineNumber: 405,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/three/ARCanvas.tsx",
                    lineNumber: 399,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/three/ARCanvas.tsx",
                lineNumber: 398,
                columnNumber: 7
            }, this),
            stage !== 'placed' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 flex items-center justify-center pointer-events-none",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-24 h-24 border-2 border-dashed border-[#ea580c]/50 rounded-full animate-spin duration-1000"
                    }, void 0, false, {
                        fileName: "[project]/components/three/ARCanvas.tsx",
                        lineNumber: 416,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-16 h-16 border-2 border-[#ea580c]/40 rounded-full animate-ping duration-1000 absolute"
                    }, void 0, false, {
                        fileName: "[project]/components/three/ARCanvas.tsx",
                        lineNumber: 417,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-4 h-4 border-2 border-[#ea580c] rounded-full bg-[#ea580c]/20"
                    }, void 0, false, {
                        fileName: "[project]/components/three/ARCanvas.tsx",
                        lineNumber: 418,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/three/ARCanvas.tsx",
                lineNumber: 415,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/three/ARCanvas.tsx",
        lineNumber: 237,
        columnNumber: 5
    }, this);
}
_s1(ARCanvas, "3wbcVKJXZsKJpnMYhxU2XvSjGj0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfigStore"]
    ];
});
_c1 = ARCanvas;
var _c, _c1;
__turbopack_context__.k.register(_c, "InteractiveSofa");
__turbopack_context__.k.register(_c1, "ARCanvas");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/scenes/ARScene.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ARScene",
    ()=>ARScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$ARCanvas$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/ARCanvas.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/SceneWrapper.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/stores/configStore.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
function ARScene({ onNext, onPrev }) {
    _s();
    const { fabric, woodFinish, widthCm } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfigStore"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SceneWrapper"], {
        theme: "dark",
        className: "min-h-screen p-6 md:p-12 lg:p-16 flex flex-col justify-between",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-between items-center border-b-2 border-[#fafaf9] pb-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black",
                                children: "AR Blueprint Mapping"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ARScene.tsx",
                                lineNumber: 20,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-3xl font-display font-black text-[#fafaf9] uppercase tracking-tighter mt-1",
                                children: "Spatial Projection Simulated"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ARScene.tsx",
                                lineNumber: 23,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/ARScene.tsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-right",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xs font-mono font-black text-[#ea580c] uppercase tracking-widest",
                            children: "Scale: 1:1 Actual size"
                        }, void 0, false, {
                            fileName: "[project]/components/scenes/ARScene.tsx",
                            lineNumber: 28,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/ARScene.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/ARScene.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "my-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$ARCanvas$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ARCanvas"], {
                    fabricColorHex: fabric.colorHex,
                    woodColorHex: woodFinish.colorHex,
                    widthCm: widthCm
                }, void 0, false, {
                    fileName: "[project]/components/scenes/ARScene.tsx",
                    lineNumber: 36,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/scenes/ARScene.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col md:flex-row gap-4 justify-between items-center border-t-2 border-[#fafaf9] pt-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-display font-black text-lg text-[#fafaf9] uppercase tracking-tight",
                                children: '"Place it in your home before it\'s made."'
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ARScene.tsx",
                                lineNumber: 46,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-sans font-semibold text-[10px] text-[#787878] uppercase tracking-widest",
                                children: "Dynamic floor shadow projection & ambient light matching applied."
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ARScene.tsx",
                                lineNumber: 49,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/ARScene.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onPrev,
                                className: "text-xs uppercase tracking-[0.25em] font-black text-[#787878] hover:text-[#fafaf9] transition-colors py-3 px-4 focus:outline-none",
                                children: "← Modify Spec"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ARScene.tsx",
                                lineNumber: 55,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onNext,
                                className: "flex items-center gap-3 bg-[#ea580c] hover:bg-[#c2410c] text-white px-8 py-4 rounded-[2px] transition-all duration-300 font-display font-black text-xs tracking-[0.2em] uppercase",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Proceed to Collaboration"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ARScene.tsx",
                                        lineNumber: 66,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm font-black",
                                        children: "→"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ARScene.tsx",
                                        lineNumber: 67,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/scenes/ARScene.tsx",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/ARScene.tsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/ARScene.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/scenes/ARScene.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_s(ARScene, "Vssy/7tuYCOtQkk9C5EXGR00J7Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfigStore"]
    ];
});
_c = ARScene;
var _c;
__turbopack_context__.k.register(_c, "ARScene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/scenes/CollaborationScene.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CollaborationScene",
    ()=>CollaborationScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$ProductViewer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/ProductViewer.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/SceneWrapper.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
function CollaborationScene({ shareId = 'default_collab', onNext, onPrev }) {
    _s();
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            id: 'm1',
            senderName: 'CLIENT CO-CREATOR',
            text: 'Sharing The Meridian configuration. Let me know what you think of this layout!',
            sentAt: 'Today, 14:32'
        }
    ]);
    const [inputMessage, setInputMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [activeFabricHex, setActiveFabricHex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('#D9CFC0'); // Ivory Linen default
    const [activeWoodHex, setActiveWoodHex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('#C4A882'); // Natural Oak default
    const [sessionDetail, setSessionDetail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Trigger Walnut transformation at 4 seconds
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CollaborationScene.useEffect": ()=>{
            const timer = setTimeout({
                "CollaborationScene.useEffect.timer": ()=>{
                    // Add partner feedback message
                    const walnutMessage = {
                        id: 'm2',
                        senderName: 'FATIMA MALIK (PARTNER)',
                        text: 'How about Walnut instead? I feel it anchors the living room floor beautifully.',
                        sentAt: 'Today, 14:38'
                    };
                    setMessages({
                        "CollaborationScene.useEffect.timer": (prev)=>[
                                ...prev,
                                walnutMessage
                            ]
                    }["CollaborationScene.useEffect.timer"]);
                    // Update wood finish color hex to American Walnut
                    setActiveWoodHex('#7A5C3D');
                }
            }["CollaborationScene.useEffect.timer"], 4000);
            const timer2 = setTimeout({
                "CollaborationScene.useEffect.timer2": ()=>{
                    const confirmationMessage = {
                        id: 'm3',
                        senderName: 'FATIMA MALIK (PARTNER)',
                        text: 'Looks perfect with this fabric!',
                        sentAt: 'Today, 14:41'
                    };
                    setMessages({
                        "CollaborationScene.useEffect.timer2": (prev)=>[
                                ...prev,
                                confirmationMessage
                            ]
                    }["CollaborationScene.useEffect.timer2"]);
                }
            }["CollaborationScene.useEffect.timer2"], 8500);
            return ({
                "CollaborationScene.useEffect": ()=>{
                    clearTimeout(timer);
                    clearTimeout(timer2);
                }
            })["CollaborationScene.useEffect"];
        }
    }["CollaborationScene.useEffect"], []);
    // Real API retrieval when shareId is present
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CollaborationScene.useEffect": ()=>{
            if (shareId && shareId !== 'default_collab') {
                fetch(`/api/collaborate/${shareId}`).then({
                    "CollaborationScene.useEffect": (res)=>res.json()
                }["CollaborationScene.useEffect"]).then({
                    "CollaborationScene.useEffect": (res)=>{
                        if (res.success) {
                            setSessionDetail(res.data);
                            if (res.data.configuration) {
                                setActiveFabricHex(res.data.configuration.fabric.colorHex);
                                setActiveWoodHex(res.data.configuration.woodFinish.colorHex);
                            }
                            if (res.data.messages && res.data.messages.length > 0) {
                                // Convert stored timestamp to friendly text
                                const loadedMessages = res.data.messages.map({
                                    "CollaborationScene.useEffect.loadedMessages": (m, idx)=>({
                                            id: m.id || `msg_${idx}`,
                                            senderName: m.senderName.toUpperCase(),
                                            text: m.text,
                                            sentAt: new Date(m.sentAt).toLocaleTimeString([], {
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })
                                        })
                                }["CollaborationScene.useEffect.loadedMessages"]);
                                setMessages(loadedMessages);
                            }
                        }
                    }
                }["CollaborationScene.useEffect"]).catch({
                    "CollaborationScene.useEffect": (err)=>console.error('Failed to load active collaboration session:', err)
                }["CollaborationScene.useEffect"]);
            }
        }
    }["CollaborationScene.useEffect"], [
        shareId
    ]);
    const handleSendMessage = async (e)=>{
        e.preventDefault();
        if (!inputMessage.trim()) return;
        const myName = 'CLIENT CO-CREATOR';
        const newMessageText = inputMessage;
        setInputMessage('');
        // Append client-side instantly
        const localMsg = {
            id: Math.random().toString(),
            senderName: myName,
            text: newMessageText,
            sentAt: 'Just now'
        };
        setMessages((prev)=>[
                ...prev,
                localMsg
            ]);
        // Send to API if real session is running
        if (shareId && shareId !== 'default_collab') {
            try {
                await fetch(`/api/collaborate/${shareId}/message`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        senderName: myName,
                        text: newMessageText
                    })
                });
            } catch (err) {
                console.error('Failed to write message to API thread:', err);
            }
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SceneWrapper"], {
        theme: "light",
        className: "min-h-screen p-6 md:p-12 lg:p-16 flex flex-col justify-between",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-between items-center border-b-2 border-[#1a1a1a] pb-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black",
                                children: "Interactive Collaboration"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-3xl font-display font-black text-[#1a1a1a] uppercase tracking-tighter mt-1",
                                children: "Session: Co-design Thread"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                lineNumber: 137,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/CollaborationScene.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-2.5 h-2.5 rounded-full bg-[#ea580c] animate-pulse"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs font-mono font-black text-[#1a1a1a] uppercase tracking-wider",
                                children: "2 Co-creators active"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                lineNumber: 143,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/CollaborationScene.tsx",
                        lineNumber: 141,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/CollaborationScene.tsx",
                lineNumber: 132,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 my-8 items-stretch",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col justify-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-full h-[300px] md:h-[420px]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$ProductViewer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ProductViewer"], {
                                    fabricColorHex: activeFabricHex,
                                    woodColorHex: activeWoodHex
                                }, void 0, false, {
                                    fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                    lineNumber: 153,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                lineNumber: 152,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center mt-3",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[11px] font-sans font-semibold text-[#787878] uppercase tracking-widest",
                                    children: "Shared Canvas synchronized live"
                                }, void 0, false, {
                                    fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                    lineNumber: 159,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                lineNumber: 158,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/CollaborationScene.tsx",
                        lineNumber: 151,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col justify-between border-2 border-[#1a1a1a] bg-[#fafaf9] p-6 md:p-8 rounded-[2px] shadow-sm max-h-[460px] lg:max-h-[500px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "overflow-y-auto space-y-6 flex-1 pr-2 scrollbar-thin",
                                children: messages.map((m, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                        initial: {
                                            opacity: 0,
                                            y: 10
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        transition: {
                                            duration: 0.6,
                                            delay: index * 0.1
                                        },
                                        className: "space-y-1.5 pb-4 border-b border-[#1a1a1a]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between items-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-display font-black text-[11px] tracking-[0.2em] text-[#ea580c] uppercase",
                                                        children: m.senderName
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                                        lineNumber: 179,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-mono text-[10px] text-[#787878] font-bold",
                                                        children: m.sentAt
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                                        lineNumber: 182,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                                lineNumber: 178,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-sans text-sm font-semibold tracking-wide leading-relaxed text-[#1a1a1a]",
                                                children: m.text
                                            }, void 0, false, {
                                                fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                                lineNumber: 186,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, m.id, true, {
                                        fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                        lineNumber: 171,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                lineNumber: 169,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleSendMessage,
                                className: "flex gap-2 pt-4 mt-4 border-t border-[#1a1a1a]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        value: inputMessage,
                                        onChange: (e)=>setInputMessage(e.target.value),
                                        placeholder: "Suggest material change or leave note...",
                                        className: "flex-1 bg-white text-xs px-3 py-2.5 rounded-[2px] border border-[#1a1a1a] focus:outline-none focus:border-[#ea580c] font-sans font-bold text-[#1a1a1a] placeholder:text-neutral-400"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                        lineNumber: 195,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "submit",
                                        className: "bg-[#ea580c] hover:bg-[#c2410c] text-white text-[11px] font-display font-black uppercase tracking-wider px-6 rounded-[2px] transition-colors",
                                        children: "Send"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                        lineNumber: 202,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                lineNumber: 194,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/CollaborationScene.tsx",
                        lineNumber: 166,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/CollaborationScene.tsx",
                lineNumber: 148,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col md:flex-row gap-4 justify-between items-center border-t-2 border-[#1a1a1a] pt-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[10px] font-sans font-semibold text-[#787878] uppercase tracking-widest",
                            children: 'Voiceover: "Share the experience. Decide together."'
                        }, void 0, false, {
                            fileName: "[project]/components/scenes/CollaborationScene.tsx",
                            lineNumber: 217,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/CollaborationScene.tsx",
                        lineNumber: 216,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onPrev,
                                className: "text-xs uppercase tracking-[0.25em] font-black text-[#787878] hover:text-[#1a1a1a] transition-colors py-3 focus:outline-none",
                                children: "← Back to Editor"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                lineNumber: 223,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onNext,
                                className: "flex items-center gap-3 bg-[#ea580c] hover:bg-[#c2410c] text-white px-8 py-4 rounded-[2px] transition-all duration-300 font-display font-black text-xs tracking-[0.2em] uppercase",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Proceed to Showroom Screen"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                        lineNumber: 234,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm font-black",
                                        children: "→"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                        lineNumber: 235,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/scenes/CollaborationScene.tsx",
                                lineNumber: 230,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/CollaborationScene.tsx",
                        lineNumber: 222,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/CollaborationScene.tsx",
                lineNumber: 215,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/scenes/CollaborationScene.tsx",
        lineNumber: 129,
        columnNumber: 5
    }, this);
}
_s(CollaborationScene, "n2i8x1VFsgqqfXK2E+UpCndgs9g=");
_c = CollaborationScene;
var _c;
__turbopack_context__.k.register(_c, "CollaborationScene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/scenes/ShowroomScene.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ShowroomScene",
    ()=>ShowroomScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/SceneWrapper.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/stores/configStore.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
function ShowroomScene({ onNext, onPrev }) {
    _s();
    const { savedConfigId, fabric, woodFinish, widthCm, productSlug } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfigStore"])();
    const [qrSvg, setQrSvg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [qrUrl, setQrUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ShowroomScene.useEffect": ()=>{
            const fetchOrCreateQR = {
                "ShowroomScene.useEffect.fetchOrCreateQR": async ()=>{
                    setLoading(true);
                    try {
                        let configId = savedConfigId;
                        // If there's no stored configuration, register one instantly
                        if (!configId) {
                            const res = await fetch('/api/configurations', {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json'
                                },
                                body: JSON.stringify({
                                    productSlug,
                                    fabric,
                                    woodFinish,
                                    widthCm,
                                    source: 'showroom-qr'
                                })
                            });
                            const data = await res.json();
                            if (data.success) {
                                configId = data.data.configId;
                            }
                        }
                        if (!configId) {
                            throw new Error('Could not persist configuration for QR generation');
                        }
                        // Now call generate QR
                        const qrRes = await fetch('/api/qr/generate', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({
                                configId,
                                showroomId: 'london-marylebone'
                            })
                        });
                        const qrData = await qrRes.json();
                        if (qrData.success) {
                            setQrSvg(qrData.data.qrSvg);
                            setQrUrl(qrData.data.qrUrl);
                        }
                    } catch (err) {
                        console.error('Failed to prepare showroom QR link:', err);
                    } finally{
                        setLoading(false);
                    }
                }
            }["ShowroomScene.useEffect.fetchOrCreateQR"];
            fetchOrCreateQR();
        }
    }["ShowroomScene.useEffect"], [
        savedConfigId
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SceneWrapper"], {
        theme: "light",
        className: "min-h-screen grid grid-cols-1 lg:grid-cols-[55vw_45vw] overflow-hidden relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative h-[35vh] lg:h-screen bg-neutral-200 overflow-hidden select-none",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                    initial: {
                        scale: 1,
                        filter: 'grayscale(15%) sepia(8%)'
                    },
                    animate: {
                        scale: 1.04
                    },
                    transition: {
                        duration: 5,
                        ease: 'easeOut'
                    },
                    className: "absolute inset-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200",
                            alt: "Novelle Couture Showroom Marylebone",
                            className: "w-full h-full object-cover"
                        }, void 0, false, {
                            fileName: "[project]/components/scenes/ShowroomScene.tsx",
                            lineNumber: 82,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 bg-[#0C0B09]/10"
                        }, void 0, false, {
                            fileName: "[project]/components/scenes/ShowroomScene.tsx",
                            lineNumber: 87,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/scenes/ShowroomScene.tsx",
                    lineNumber: 75,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/scenes/ShowroomScene.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hidden lg:block w-[1px] bg-[#1a1a1a] h-full absolute left-[55vw] top-0"
            }, void 0, false, {
                fileName: "[project]/components/scenes/ShowroomScene.tsx",
                lineNumber: 92,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col justify-between p-8 md:p-12 lg:p-16 bg-[#fafaf9] overflow-y-auto h-auto lg:h-screen",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase block font-black",
                                children: "SHOWROOM COLLECTION 2026"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ShowroomScene.tsx",
                                lineNumber: 99,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-12 h-[2px] bg-[#ea580c] my-3"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ShowroomScene.tsx",
                                lineNumber: 102,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "font-display font-black text-3xl text-[#1a1a1a] uppercase tracking-tighter",
                                children: "Seamless Showroom Link"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ShowroomScene.tsx",
                                lineNumber: 103,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-sans font-semibold text-[11px] text-[#787878] uppercase tracking-widest mt-1",
                                children: "Marylebone Flagship · London"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ShowroomScene.tsx",
                                lineNumber: 106,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/ShowroomScene.tsx",
                        lineNumber: 98,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col items-center justify-center py-6",
                        children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-[220px] h-[220px] border-2 border-dashed border-[#1a1a1a] flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-display font-black text-[10px] uppercase tracking-[0.2em] text-[#ea580c] animate-pulse",
                                children: "Engraving Vector QR..."
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ShowroomScene.tsx",
                                lineNumber: 115,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/scenes/ShowroomScene.tsx",
                            lineNumber: 114,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4 flex flex-col items-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-[220px] h-[220px] bg-white p-3 border-2 border-[#1a1a1a] rounded-[2px] transition-transform hover:scale-[1.02] duration-300",
                                    dangerouslySetInnerHTML: {
                                        __html: qrSvg
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/scenes/ShowroomScene.tsx",
                                    lineNumber: 122,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[11px] font-sans font-semibold text-[#787878] tracking-widest uppercase text-center max-w-[240px]",
                                    children: "Scan with your phone camera to transfer this custom configuration instantly."
                                }, void 0, false, {
                                    fileName: "[project]/components/scenes/ShowroomScene.tsx",
                                    lineNumber: 127,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/scenes/ShowroomScene.tsx",
                            lineNumber: 120,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/ShowroomScene.tsx",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4 pt-6 border-t-2 border-[#1a1a1a]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-display font-black text-lg text-[#1a1a1a] uppercase tracking-tight",
                                children: '"The showroom journey continues beyond the showroom."'
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ShowroomScene.tsx",
                                lineNumber: 136,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col md:flex-row gap-4 justify-between items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: onPrev,
                                        className: "text-xs uppercase tracking-[0.25em] font-black text-[#787878] hover:text-[#1a1a1a] font-sans focus:outline-none",
                                        children: "← Back to Collab"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ShowroomScene.tsx",
                                        lineNumber: 141,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: onNext,
                                        className: "flex items-center gap-3 bg-[#ea580c] hover:bg-[#c2410c] text-white px-8 py-4 rounded-[2px] transition-all duration-300 font-display font-black text-xs tracking-[0.2em] uppercase",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Proceed to Architect Board"
                                            }, void 0, false, {
                                                fileName: "[project]/components/scenes/ShowroomScene.tsx",
                                                lineNumber: 152,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-sm font-black",
                                                children: "→"
                                            }, void 0, false, {
                                                fileName: "[project]/components/scenes/ShowroomScene.tsx",
                                                lineNumber: 153,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/scenes/ShowroomScene.tsx",
                                        lineNumber: 148,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/scenes/ShowroomScene.tsx",
                                lineNumber: 140,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/ShowroomScene.tsx",
                        lineNumber: 135,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/ShowroomScene.tsx",
                lineNumber: 95,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/scenes/ShowroomScene.tsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
_s(ShowroomScene, "0fpU/EMDQi7++wq/bDo4E2t1l+I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfigStore"]
    ];
});
_c = ShowroomScene;
var _c;
__turbopack_context__.k.register(_c, "ShowroomScene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/scenes/ArchitectScene.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ArchitectScene",
    ()=>ArchitectScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$ProductViewer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/ProductViewer.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/SceneWrapper.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
const ARCHITECT_FABRICS = [
    {
        id: 'ivory-linen',
        name: 'Ivory Linen',
        colorHex: '#D9CFC0'
    },
    {
        id: 'cloud-grey',
        name: 'Cloud Grey',
        colorHex: '#B4B2AD'
    },
    {
        id: 'moss-linen',
        name: 'Moss Linen',
        colorHex: '#4A4F3C'
    },
    {
        id: 'charcoal-boucle',
        name: 'Charcoal Boucle',
        colorHex: '#3A3835'
    }
];
const ARCHITECT_WOODS = [
    {
        id: 'natural-oak',
        name: 'Natural Oak',
        colorHex: '#C4A882'
    },
    {
        id: 'smoked-oak',
        name: 'Smoked Oak',
        colorHex: '#8A7563'
    },
    {
        id: 'american-walnut',
        name: 'American Walnut',
        colorHex: '#7A5C3D'
    }
];
function ArchitectScene({ sessionId = 'default_arch_session', onNext, onPrev }) {
    _s();
    const [session, setSession] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [currentConfig, setCurrentConfig] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        fabricId: 'ivory-linen',
        fabricName: 'Ivory Linen',
        fabricColorHex: '#D9CFC0',
        woodFinishId: 'natural-oak',
        woodFinishName: 'Natural Oak',
        woodFinishColorHex: '#C4A882',
        widthCm: 248
    });
    const [activeSessionId, setActiveSessionId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(sessionId);
    const [showFabricDropdown, setShowFabricDropdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showWoodDropdown, setShowWoodDropdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [clientPulse, setClientPulse] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('Live'); // 'Live' or 'Sending...'
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('active');
    // Load session from API
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ArchitectScene.useEffect": ()=>{
            if (activeSessionId && activeSessionId !== 'default_arch_session') {
                fetch(`/api/architect/${activeSessionId}`).then({
                    "ArchitectScene.useEffect": (res)=>res.json()
                }["ArchitectScene.useEffect"]).then({
                    "ArchitectScene.useEffect": (res)=>{
                        if (res.success && res.data) {
                            setSession(res.data);
                            setCurrentConfig(res.data.currentConfig);
                            setStatus(res.data.status);
                        }
                    }
                }["ArchitectScene.useEffect"]).catch({
                    "ArchitectScene.useEffect": (err)=>console.error('Failed to load architect session:', err)
                }["ArchitectScene.useEffect"]);
            }
        }
    }["ArchitectScene.useEffect"], [
        activeSessionId
    ]);
    // Initial Session Creator if not initialized
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ArchitectScene.useEffect": ()=>{
            if (activeSessionId === 'default_arch_session') {
                // Auto create a real persistent session behind the scenes so the database is seeded and verified!
                fetch('/api/architect', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        architectName: 'Studio Hans',
                        architectEmail: 'hans@studiohans.com',
                        clientName: 'Novelle Marylebone Client',
                        clientEmail: 'marylebone@client.com',
                        productSlug: 'meridian-sofa',
                        config: currentConfig
                    })
                }).then({
                    "ArchitectScene.useEffect": (res)=>res.json()
                }["ArchitectScene.useEffect"]).then({
                    "ArchitectScene.useEffect": (res)=>{
                        if (res.success && res.data) {
                            setActiveSessionId(res.data.sessionId);
                        }
                    }
                }["ArchitectScene.useEffect"]).catch({
                    "ArchitectScene.useEffect": (err)=>console.error('Failed to auto-provision architect pilot:', err)
                }["ArchitectScene.useEffect"]);
            }
        }
    }["ArchitectScene.useEffect"], []);
    const handleUpdateConfig = async (fields)=>{
        if (status === 'finalised') return;
        const newConfig = {
            ...currentConfig,
            ...fields
        };
        setCurrentConfig(newConfig);
        setClientPulse('Sending...');
        // Call API to persist changes
        try {
            const res = await fetch(`/api/architect/${activeSessionId}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...newConfig,
                    changedBy: 'architect'
                })
            });
            const data = await res.json();
            if (data.success) {
                setTimeout(()=>setClientPulse('Live'), 600);
            }
        } catch (err) {
            console.error('Failed to sync architect selection:', err);
            setClientPulse('Live');
        }
    };
    const handleFinalise = async ()=>{
        if (status === 'finalised') return;
        try {
            const res = await fetch(`/api/architect/${activeSessionId}/finalise`, {
                method: 'POST'
            });
            const data = await res.json();
            if (data.success) {
                setStatus('finalised');
            }
        } catch (err) {
            console.error('Failed to finalise architect blueprint specs:', err);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SceneWrapper"], {
        theme: "light",
        className: "min-h-screen p-6 md:p-12 lg:p-16 flex flex-col justify-between bg-[#fafaf9]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-between items-center border-b-2 border-[#1a1a1a] pb-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase block font-black",
                                children: "ARCHITECT & DESIGN PROFESSIONAL MODULE"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-3xl font-display font-black text-[#1a1a1a] uppercase tracking-tighter mt-1",
                                children: "The Meridian · Specifications Board"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                lineNumber: 137,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/ArchitectScene.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "w-2.5 h-2.5 rounded-full bg-[#ea580c] animate-pulse"
                                }, void 0, false, {
                                    fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                    lineNumber: 144,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[10px] font-mono font-black uppercase tracking-widest text-[#1a1a1a]",
                                    children: [
                                        "Sync Status: ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            className: "font-black text-[#ea580c]",
                                            children: clientPulse
                                        }, void 0, false, {
                                            fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                            lineNumber: 146,
                                            columnNumber: 28
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                    lineNumber: 145,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/scenes/ArchitectScene.tsx",
                            lineNumber: 143,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/ArchitectScene.tsx",
                        lineNumber: 141,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/ArchitectScene.tsx",
                lineNumber: 132,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 lg:gap-16 my-8 items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-full h-[280px] md:h-[400px]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$ProductViewer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ProductViewer"], {
                                    fabricColorHex: currentConfig.fabricColorHex,
                                    woodColorHex: currentConfig.woodFinishColorHex,
                                    widthCm: currentConfig.widthCm
                                }, void 0, false, {
                                    fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                    lineNumber: 158,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                lineNumber: 157,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[11px] font-sans font-semibold text-[#787878] mt-3 uppercase tracking-widest text-center",
                                children: "Active session orbit rotation: 0.003 rad/frame. ContactShadows applied."
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                lineNumber: 164,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/ArchitectScene.tsx",
                        lineNumber: 156,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-[#fafaf9] border-2 border-[#1a1a1a] p-6 rounded-[2px] space-y-6 relative",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2 relative",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "block text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black",
                                            children: "FABRIC SPECIFICATION"
                                        }, void 0, false, {
                                            fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                            lineNumber: 175,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            disabled: status === 'finalised',
                                            onClick: ()=>setShowFabricDropdown(!showFabricDropdown),
                                            className: "w-full text-left font-display font-black text-sm uppercase tracking-wider border-b-2 border-[#1a1a1a] pb-2 text-[#1a1a1a] hover:border-[#ea580c] transition-colors focus:outline-none flex justify-between items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: currentConfig.fabricName
                                                }, void 0, false, {
                                                    fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                                    lineNumber: 185,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs text-[#ea580c] font-black",
                                                    children: "▼"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                                    lineNumber: 186,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                            lineNumber: 180,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                            children: showFabricDropdown && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                                initial: {
                                                    height: 0,
                                                    opacity: 0
                                                },
                                                animate: {
                                                    height: 'auto',
                                                    opacity: 1
                                                },
                                                exit: {
                                                    height: 0,
                                                    opacity: 0
                                                },
                                                className: "absolute left-0 right-0 bg-white border-2 border-[#1a1a1a] shadow-lg z-30 mt-1 rounded-[2px] overflow-hidden",
                                                children: ARCHITECT_FABRICS.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>{
                                                            handleUpdateConfig({
                                                                fabricId: f.id,
                                                                fabricName: f.name,
                                                                fabricColorHex: f.colorHex
                                                            });
                                                            setShowFabricDropdown(false);
                                                        },
                                                        className: "w-full text-left text-xs px-4 py-3 hover:bg-neutral-50 transition-colors font-display font-black uppercase tracking-wider border-b border-neutral-100 last:border-none",
                                                        children: f.name
                                                    }, f.id, false, {
                                                        fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                                        lineNumber: 198,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                                lineNumber: 191,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                            lineNumber: 189,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                    lineNumber: 174,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2 relative",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "block text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black",
                                            children: "WOOD LEGS SPECIFICATION"
                                        }, void 0, false, {
                                            fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                            lineNumber: 220,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            disabled: status === 'finalised',
                                            onClick: ()=>setShowWoodDropdown(!showWoodDropdown),
                                            className: "w-full text-left font-display font-black text-sm uppercase tracking-wider border-b-2 border-[#1a1a1a] pb-2 text-[#1a1a1a] hover:border-[#ea580c] transition-colors focus:outline-none flex justify-between items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: currentConfig.woodFinishName
                                                }, void 0, false, {
                                                    fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                                    lineNumber: 230,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs text-[#ea580c] font-black",
                                                    children: "▼"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                                    lineNumber: 231,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                            lineNumber: 225,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                            children: showWoodDropdown && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                                initial: {
                                                    height: 0,
                                                    opacity: 0
                                                },
                                                animate: {
                                                    height: 'auto',
                                                    opacity: 1
                                                },
                                                exit: {
                                                    height: 0,
                                                    opacity: 0
                                                },
                                                className: "absolute left-0 right-0 bg-white border-2 border-[#1a1a1a] shadow-lg z-30 mt-1 rounded-[2px] overflow-hidden",
                                                children: ARCHITECT_WOODS.map((w)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>{
                                                            handleUpdateConfig({
                                                                woodFinishId: w.id,
                                                                woodFinishName: w.name,
                                                                woodFinishColorHex: w.colorHex
                                                            });
                                                            setShowWoodDropdown(false);
                                                        },
                                                        className: "w-full text-left text-xs px-4 py-3 hover:bg-neutral-50 transition-colors font-display font-black uppercase tracking-wider border-b border-neutral-100 last:border-none",
                                                        children: w.name
                                                    }, w.id, false, {
                                                        fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                                        lineNumber: 243,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                                lineNumber: 236,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                            lineNumber: 234,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                    lineNumber: 219,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between items-center text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "SPECIFIED WIDTH"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                                    lineNumber: 266,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[#1a1a1a] font-black font-mono text-base",
                                                    children: [
                                                        currentConfig.widthCm,
                                                        " CM"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                                    lineNumber: 267,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                            lineNumber: 265,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "range",
                                            min: "180",
                                            max: "320",
                                            disabled: status === 'finalised',
                                            value: currentConfig.widthCm,
                                            onChange: (e)=>handleUpdateConfig({
                                                    widthCm: parseInt(e.target.value, 10)
                                                }),
                                            className: "w-full mt-2 cursor-ew-resize accent-[#ea580c]"
                                        }, void 0, false, {
                                            fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                            lineNumber: 269,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                    lineNumber: 264,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pt-4",
                                    children: status === 'finalised' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 text-emerald-600",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm font-black",
                                                        children: "✓"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                                        lineNumber: 285,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-display font-black text-base uppercase tracking-tight text-emerald-600",
                                                        children: "SPECIFICATION LOCKED"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                                        lineNumber: 286,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                                lineNumber: 284,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "h-[2px] bg-[#1a1a1a] w-full"
                                            }, void 0, false, {
                                                fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                                lineNumber: 288,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[11px] text-[#787878] font-sans font-semibold uppercase tracking-wider leading-relaxed",
                                                children: "The specification is locked and has been forwarded directly to the Novelle showroom concierge for ordering."
                                            }, void 0, false, {
                                                fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                                lineNumber: 289,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                        lineNumber: 283,
                                        columnNumber: 17
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleFinalise,
                                        className: "w-full bg-[#1a1a1a] hover:bg-black text-white px-6 py-3.5 rounded-[2px] font-display font-black text-xs tracking-[0.2em] uppercase text-center transition-colors focus:outline-none",
                                        children: "LOCK SPECIFICATION & ORDER"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                        lineNumber: 294,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                    lineNumber: 281,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/scenes/ArchitectScene.tsx",
                            lineNumber: 171,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/ArchitectScene.tsx",
                        lineNumber: 170,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/ArchitectScene.tsx",
                lineNumber: 153,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col md:flex-row gap-4 justify-between items-center border-t-2 border-[#1a1a1a] pt-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[10px] font-sans font-semibold text-[#787878] uppercase tracking-widest",
                            children: "Showroom: London Marylebone · Client: Marylebone Private Client"
                        }, void 0, false, {
                            fileName: "[project]/components/scenes/ArchitectScene.tsx",
                            lineNumber: 311,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/ArchitectScene.tsx",
                        lineNumber: 310,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onPrev,
                                className: "text-xs uppercase tracking-[0.25em] font-black text-[#787878] hover:text-[#1a1a1a] transition-colors py-3 focus:outline-none",
                                children: "← Back to Showroom"
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                lineNumber: 317,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onNext,
                                className: "flex items-center gap-3 bg-[#ea580c] hover:bg-[#c2410c] text-white px-8 py-4 rounded-[2px] transition-all duration-300 font-display font-black text-xs tracking-[0.2em] uppercase",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Proceed to Closing"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                        lineNumber: 328,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm font-black",
                                        children: "→"
                                    }, void 0, false, {
                                        fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                        lineNumber: 329,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/scenes/ArchitectScene.tsx",
                                lineNumber: 324,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/ArchitectScene.tsx",
                        lineNumber: 316,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/ArchitectScene.tsx",
                lineNumber: 309,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/scenes/ArchitectScene.tsx",
        lineNumber: 129,
        columnNumber: 5
    }, this);
}
_s(ArchitectScene, "mvWcohapSJMWmGfwMvPi7nsxiSQ=");
_c = ArchitectScene;
var _c;
__turbopack_context__.k.register(_c, "ArchitectScene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/scenes/ClosingScene.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ClosingScene",
    ()=>ClosingScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/SceneWrapper.tsx [client] (ecmascript)");
;
;
;
function ClosingScene({ onRestart }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$SceneWrapper$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SceneWrapper"], {
        theme: "dark",
        className: "min-h-screen p-8 md:p-16 flex flex-col justify-between relative bg-[#1a1a1a]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-start",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].p, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 0.8
                    },
                    transition: {
                        duration: 1.2,
                        delay: 0.4
                    },
                    className: "font-display tracking-[0.3em] text-[#ea580c] uppercase font-black text-xs",
                    children: "Novelle Home Couture Pilot Wrap-up"
                }, void 0, false, {
                    fileName: "[project]/components/scenes/ClosingScene.tsx",
                    lineNumber: 14,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/scenes/ClosingScene.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col items-center justify-center text-center space-y-6 max-w-xl mx-auto py-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].h2, {
                        initial: {
                            opacity: 0,
                            y: 8
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: 1.4,
                            delay: 0.6,
                            ease: [
                                0.25,
                                0.1,
                                0,
                                1
                            ]
                        },
                        className: "font-display font-black text-5xl uppercase tracking-tighter text-[#fafaf9]",
                        children: "Thank you for your time."
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/ClosingScene.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                        initial: {
                            width: 0
                        },
                        animate: {
                            width: 80
                        },
                        transition: {
                            duration: 0.6,
                            delay: 2.4,
                            ease: 'easeOut'
                        },
                        className: "h-[2px] bg-[#ea580c] mx-auto"
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/ClosingScene.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3 pt-2",
                        children: [
                            'If this direction resonates with your team,',
                            "I'd love to explore a pilot experience",
                            'for one flagship collection.'
                        ].map((line, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].p, {
                                initial: {
                                    opacity: 0,
                                    y: 8
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 1.2,
                                    delay: 3.0 + idx * 0.15,
                                    ease: 'easeOut'
                                },
                                className: "font-sans font-semibold text-xs tracking-widest text-[#787878] uppercase text-center leading-relaxed",
                                children: line
                            }, idx, false, {
                                fileName: "[project]/components/scenes/ClosingScene.tsx",
                                lineNumber: 52,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/ClosingScene.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full flex justify-end pr-4 pt-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: 0.9
                            },
                            transition: {
                                duration: 0.8,
                                delay: 4.8
                            },
                            className: "font-display font-black text-xs text-[#ea580c] tracking-[0.25em] uppercase",
                            children: "— Mehmood Khan"
                        }, void 0, false, {
                            fileName: "[project]/components/scenes/ClosingScene.tsx",
                            lineNumber: 66,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/ClosingScene.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/ClosingScene.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col md:flex-row gap-4 justify-between items-end border-t-2 border-[#fafaf9] pt-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-left space-y-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].p, {
                                initial: {
                                    opacity: 0
                                },
                                animate: {
                                    opacity: 0.5
                                },
                                transition: {
                                    delay: 5.8
                                },
                                className: "font-sans text-[9px] text-[#787878] uppercase tracking-[0.15em] font-black leading-normal",
                                children: "Furniture model used for concept demonstration only."
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ClosingScene.tsx",
                                lineNumber: 83,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].p, {
                                initial: {
                                    opacity: 0
                                },
                                animate: {
                                    opacity: 0.5
                                },
                                transition: {
                                    delay: 5.8
                                },
                                className: "font-sans text-[9px] text-[#787878] uppercase tracking-[0.15em] font-black leading-normal",
                                children: "Prepared for Novelle Home Couture."
                            }, void 0, false, {
                                fileName: "[project]/components/scenes/ClosingScene.tsx",
                                lineNumber: 91,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/scenes/ClosingScene.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onRestart,
                            className: "text-xs uppercase tracking-[0.25em] font-black text-[#fafaf9] hover:bg-[#ea580c] transition-all py-3.5 px-6 border-2 border-[#fafaf9] hover:border-[#ea580c] rounded-[2px] focus:outline-none bg-transparent cursor-pointer",
                            children: "Restart Pilot"
                        }, void 0, false, {
                            fileName: "[project]/components/scenes/ClosingScene.tsx",
                            lineNumber: 103,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/scenes/ClosingScene.tsx",
                        lineNumber: 102,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/scenes/ClosingScene.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/scenes/ClosingScene.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_c = ClosingScene;
var _c;
__turbopack_context__.k.register(_c, "ClosingScene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/AdminPanel.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AdminPanel",
    ()=>AdminPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/stores/configStore.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.js [client] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/settings.js [client] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/image.js [client] (ecmascript) <export default as Image>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$box$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/box.js [client] (ecmascript) <export default as Box>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/tag.js [client] (ecmascript) <export default as Tag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trash-2.js [client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.js [client] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/refresh-cw.js [client] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-alert.js [client] (ecmascript) <export default as ShieldAlert>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/upload.js [client] (ecmascript) <export default as Upload>");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
function AdminPanel({ isOpen, onClose }) {
    _s();
    const { adminSettings, productData, fetchAdminSettings, fetchProductData, setAdminSettings, setProductData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfigStore"])();
    const [isAuthenticated, setIsAuthenticated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('admin@novelle.com');
    const [password, setPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [authError, setAuthError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [authLoading, setAuthLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Tabs: 'background' | 'model' | 'product' | 'account'
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('background');
    // Account settings state
    const [adminEmail, setAdminEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('admin@novelle.com');
    const [newPassword, setNewPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [accountSuccess, setAccountSuccess] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [accountLoading, setAccountLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Background state
    const [bgUrl, setBgUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [bgSuccess, setBgSuccess] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [bgLoading, setBgLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isDraggingBg, setIsDraggingBg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [bgUploadError, setBgUploadError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const bgFileInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Model parameters state
    const [cushionCount, setCushionCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(3);
    const [legThickness, setLegThickness] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0.06);
    const [legHeight, setLegHeight] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0.24);
    const [modelScale, setModelScale] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(1.0);
    const [modelSuccess, setModelSuccess] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [modelLoading, setModelLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Product specs state
    const [pName, setPName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [pCollection, setPCollection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [pTagline, setPTagline] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [pPrice, setPPrice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(12400);
    const [pDesc, setPDesc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [pFabrics, setPFabrics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [pWoodFinishes, setPWoodFinishes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [pImage, setPImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [productSuccess, setProductSuccess] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [productLoading, setProductLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isDraggingProduct, setIsDraggingProduct] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [productUploadError, setProductUploadError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const productFileInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Add material temporary state
    const [newFabricName, setNewFabricName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [newFabricColor, setNewFabricColor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('#ABCDEF');
    const [newWoodName, setNewWoodName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [newWoodColor, setNewWoodColor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('#8B5E4A');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminPanel.useEffect": ()=>{
            if (isOpen) {
                fetchAdminSettings();
                fetchProductData();
                // Check if logged in in this browser session
                const sess = sessionStorage.getItem('novelle_admin_logged');
                if (sess === 'true') {
                    setIsAuthenticated(true);
                }
            }
        }
    }["AdminPanel.useEffect"], [
        isOpen
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminPanel.useEffect": ()=>{
            if (adminSettings) {
                setBgUrl(adminSettings.arBgUrl || '');
                setCushionCount(adminSettings.cushionCount || 3);
                setLegThickness(adminSettings.legThickness || 0.06);
                setLegHeight(adminSettings.legHeight || 0.24);
                setModelScale(adminSettings.modelScale || 1.0);
            }
        }
    }["AdminPanel.useEffect"], [
        adminSettings
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminPanel.useEffect": ()=>{
            if (productData) {
                setPName(productData.name || '');
                setPCollection(productData.collection || '');
                setPTagline(productData.tagline || '');
                setPPrice(productData.startingPrice || 12400);
                setPDesc(productData.description || '');
                setPFabrics(productData.fabrics || []);
                setPWoodFinishes(productData.woodFinishes || []);
                setPImage(productData.images && productData.images[0] || '');
            }
        }
    }["AdminPanel.useEffect"], [
        productData
    ]);
    const handleLogin = async (e)=>{
        e.preventDefault();
        setAuthLoading(true);
        setAuthError('');
        try {
            const res = await fetch('/api/admin/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });
            const data = await res.json();
            if (data.success) {
                setIsAuthenticated(true);
                sessionStorage.setItem('novelle_admin_logged', 'true');
            } else {
                setAuthError(data.error || 'Invalid credentials');
            }
        } catch (err) {
            setAuthError('Connection error to administration backend');
        } finally{
            setAuthLoading(false);
        }
    };
    const handleLogout = ()=>{
        setIsAuthenticated(false);
        sessionStorage.removeItem('novelle_admin_logged');
        setPassword('');
    };
    const handleSaveBackground = async ()=>{
        setBgLoading(true);
        setBgSuccess('');
        try {
            const res = await fetch('/api/admin/settings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    arBgUrl: bgUrl
                })
            });
            const data = await res.json();
            if (data.success) {
                setAdminSettings(data.data);
                setBgSuccess('Room background updated successfully');
                setTimeout(()=>setBgSuccess(''), 3000);
            }
        } catch (e) {
            console.error(e);
        } finally{
            setBgLoading(false);
        }
    };
    const handleSaveModel = async ()=>{
        setModelLoading(true);
        setModelSuccess('');
        try {
            const res = await fetch('/api/admin/settings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    cushionCount,
                    legThickness,
                    legHeight,
                    modelScale
                })
            });
            const data = await res.json();
            if (data.success) {
                setAdminSettings(data.data);
                setModelSuccess('3D Model specs updated successfully');
                setTimeout(()=>setModelSuccess(''), 3000);
            }
        } catch (e) {
            console.error(e);
        } finally{
            setModelLoading(false);
        }
    };
    const handleSaveAccount = async ()=>{
        setAccountLoading(true);
        setAccountSuccess('');
        try {
            const res = await fetch('/api/admin/change-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: adminEmail,
                    newPassword
                })
            });
            const data = await res.json();
            if (data.success) {
                setAccountSuccess('Security settings updated successfully');
                setNewPassword('');
                setTimeout(()=>setAccountSuccess(''), 3000);
            }
        } catch (e) {
            console.error(e);
        } finally{
            setAccountLoading(false);
        }
    };
    const handleSaveProduct = async ()=>{
        setProductLoading(true);
        setProductSuccess('');
        try {
            const res = await fetch('/api/admin/products/meridian-sofa', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: pName,
                    collection: pCollection,
                    tagline: pTagline,
                    startingPrice: pPrice,
                    description: pDesc,
                    fabrics: pFabrics,
                    woodFinishes: pWoodFinishes,
                    images: pImage ? [
                        pImage
                    ] : []
                })
            });
            const data = await res.json();
            if (data.success) {
                setProductData(data.data);
                setProductSuccess('Product copy and materials updated live!');
                setTimeout(()=>setProductSuccess(''), 3000);
            }
        } catch (e) {
            console.error(e);
        } finally{
            setProductLoading(false);
        }
    };
    const handleBgFileChange = (e)=>{
        const file = e.target.files?.[0];
        if (file) {
            processBgFile(file);
        }
    };
    const processBgFile = (file)=>{
        setBgUploadError('');
        if (!file.type.startsWith('image/')) {
            setBgUploadError('Invalid file format. Please select an image (JPEG, PNG, WEBP, etc.)');
            return;
        }
        if (file.size > 10 * 1024 * 1024) {
            setBgUploadError('Image exceeds the 10MB size limit. Please select a compressed file.');
            return;
        }
        const reader = new FileReader();
        reader.onload = (event)=>{
            const result = event.target?.result;
            if (result) {
                setBgUrl(result);
            }
        };
        reader.onerror = ()=>{
            setBgUploadError('Could not process local image.');
        };
        reader.readAsDataURL(file);
    };
    const handleProductFileChange = (e)=>{
        const file = e.target.files?.[0];
        if (file) {
            processProductFile(file);
        }
    };
    const processProductFile = (file)=>{
        setProductUploadError('');
        if (!file.type.startsWith('image/')) {
            setProductUploadError('Invalid file format. Please select an image.');
            return;
        }
        if (file.size > 10 * 1024 * 1024) {
            setProductUploadError('Image exceeds the 10MB size limit.');
            return;
        }
        const reader = new FileReader();
        reader.onload = (event)=>{
            const result = event.target?.result;
            if (result) {
                setPImage(result);
            }
        };
        reader.onerror = ()=>{
            setProductUploadError('Could not process local image.');
        };
        reader.readAsDataURL(file);
    };
    const addFabric = ()=>{
        if (!newFabricName) return;
        const id = newFabricName.toLowerCase().replace(/\s+/g, '-');
        if (pFabrics.some((f)=>f.id === id)) return;
        const newFab = {
            id,
            name: newFabricName,
            colorHex: newFabricColor,
            isDefault: pFabrics.length === 0
        };
        setPFabrics([
            ...pFabrics,
            newFab
        ]);
        setNewFabricName('');
    };
    const removeFabric = (id)=>{
        setPFabrics(pFabrics.filter((f)=>f.id !== id));
    };
    const addWood = ()=>{
        if (!newWoodName) return;
        const id = newWoodName.toLowerCase().replace(/\s+/g, '-');
        if (pWoodFinishes.some((w)=>w.id === id)) return;
        const newW = {
            id,
            name: newWoodName,
            colorHex: newWoodColor,
            isDefault: pWoodFinishes.length === 0
        };
        setPWoodFinishes([
            ...pWoodFinishes,
            newW
        ]);
        setNewWoodName('');
    };
    const removeWood = (id)=>{
        setPWoodFinishes(pWoodFinishes.filter((w)=>w.id !== id));
    };
    if (!isOpen) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-[#0c0c0c]/80 backdrop-blur-md z-[999] flex items-center justify-center p-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-[#ffffff] text-[#121212] w-full max-w-4xl h-[85vh] flex flex-col rounded-[2px] border-2 border-neutral-800 shadow-2xl overflow-hidden relative",
            id: "admin-console-window",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "border-b-2 border-neutral-800 px-6 py-4 flex justify-between items-center bg-neutral-900 text-white",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"], {
                                    className: "w-5 h-5 text-[#ea580c] animate-spin-slow"
                                }, void 0, false, {
                                    fileName: "[project]/components/AdminPanel.tsx",
                                    lineNumber: 349,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-display uppercase tracking-[0.18em] text-[13px] font-black",
                                    children: "Novelle Co-creation Hub // Administration Workspace"
                                }, void 0, false, {
                                    fileName: "[project]/components/AdminPanel.tsx",
                                    lineNumber: 350,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/AdminPanel.tsx",
                            lineNumber: 348,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onClose,
                            className: "p-1 hover:bg-neutral-800 text-neutral-400 hover:text-white rounded transition-colors",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/components/AdminPanel.tsx",
                                lineNumber: 358,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/AdminPanel.tsx",
                            lineNumber: 354,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/AdminPanel.tsx",
                    lineNumber: 347,
                    columnNumber: 9
                }, this),
                !isAuthenticated ? /* Login View */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 flex flex-col items-center justify-center bg-neutral-50 px-6 py-12",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full max-w-md bg-white p-8 border border-neutral-300 shadow-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col items-center mb-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-12 h-12 rounded bg-neutral-900 flex items-center justify-center text-white mb-3 shadow",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                            className: "w-5 h-5 text-[#ea580c]"
                                        }, void 0, false, {
                                            fileName: "[project]/components/AdminPanel.tsx",
                                            lineNumber: 368,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/AdminPanel.tsx",
                                        lineNumber: 367,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-lg font-display uppercase tracking-wider font-bold text-neutral-900",
                                        children: "Secure Admin Login"
                                    }, void 0, false, {
                                        fileName: "[project]/components/AdminPanel.tsx",
                                        lineNumber: 370,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-neutral-500 font-mono mt-1 text-center",
                                        children: "Verify credential pair for showroom & catalog settings."
                                    }, void 0, false, {
                                        fileName: "[project]/components/AdminPanel.tsx",
                                        lineNumber: 373,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/AdminPanel.tsx",
                                lineNumber: 366,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleLogin,
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1",
                                                children: "System Username (Email)"
                                            }, void 0, false, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 380,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "email",
                                                value: email,
                                                onChange: (e)=>setEmail(e.target.value),
                                                required: true,
                                                className: "w-full p-2.5 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white",
                                                placeholder: "admin@novelle.com"
                                            }, void 0, false, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 383,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/AdminPanel.tsx",
                                        lineNumber: 379,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1",
                                                children: "Security Passcode"
                                            }, void 0, false, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 394,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "password",
                                                value: password,
                                                onChange: (e)=>setPassword(e.target.value),
                                                required: true,
                                                className: "w-full p-2.5 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white",
                                                placeholder: "••••••••"
                                            }, void 0, false, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 397,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/AdminPanel.tsx",
                                        lineNumber: 393,
                                        columnNumber: 17
                                    }, this),
                                    authError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-mono flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__["ShieldAlert"], {
                                                className: "w-4 h-4 shrink-0"
                                            }, void 0, false, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 409,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: authError
                                            }, void 0, false, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 410,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/AdminPanel.tsx",
                                        lineNumber: 408,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "submit",
                                        disabled: authLoading,
                                        className: "w-full py-3 bg-neutral-900 hover:bg-[#ea580c] text-white font-display uppercase tracking-widest text-xs font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2",
                                        children: authLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                    className: "w-4 h-4 animate-spin"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                    lineNumber: 421,
                                                    columnNumber: 23
                                                }, this),
                                                "Authenticating..."
                                            ]
                                        }, void 0, true) : 'Verify Credentials'
                                    }, void 0, false, {
                                        fileName: "[project]/components/AdminPanel.tsx",
                                        lineNumber: 414,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/AdminPanel.tsx",
                                lineNumber: 378,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-6 pt-4 border-t border-neutral-200 text-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[10px] font-mono text-neutral-400",
                                    children: [
                                        "Demo Passcode: ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-bold text-neutral-600",
                                            children: "password123"
                                        }, void 0, false, {
                                            fileName: "[project]/components/AdminPanel.tsx",
                                            lineNumber: 432,
                                            columnNumber: 34
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/AdminPanel.tsx",
                                    lineNumber: 431,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/AdminPanel.tsx",
                                lineNumber: 430,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/AdminPanel.tsx",
                        lineNumber: 365,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/AdminPanel.tsx",
                    lineNumber: 364,
                    columnNumber: 11
                }, this) : /* Logged In Dashboard */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 flex overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-[240px] border-r-2 border-neutral-800 bg-neutral-50 flex flex-col justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-3 space-y-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "px-3 py-2 mb-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[9px] font-mono tracking-[0.2em] text-[#ea580c] uppercase font-bold block",
                                                    children: "Control Console"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                    lineNumber: 444,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs font-bold text-neutral-700 block mt-0.5",
                                                    children: "Workspace Options"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                    lineNumber: 447,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/AdminPanel.tsx",
                                            lineNumber: 443,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setActiveTab('background'),
                                            className: `w-full text-left px-3 py-2.5 text-xs font-mono uppercase tracking-wider flex items-center gap-2.5 rounded transition-all ${activeTab === 'background' ? 'bg-neutral-900 text-white font-bold' : 'text-neutral-600 hover:bg-neutral-200 hover:text-neutral-950'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__["Image"], {
                                                    className: "w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                    lineNumber: 460,
                                                    columnNumber: 19
                                                }, this),
                                                "Room Background"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/AdminPanel.tsx",
                                            lineNumber: 452,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setActiveTab('model'),
                                            className: `w-full text-left px-3 py-2.5 text-xs font-mono uppercase tracking-wider flex items-center gap-2.5 rounded transition-all ${activeTab === 'model' ? 'bg-neutral-900 text-white font-bold' : 'text-neutral-600 hover:bg-neutral-200 hover:text-neutral-950'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$box$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                    className: "w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                    lineNumber: 472,
                                                    columnNumber: 19
                                                }, this),
                                                "3D Model Geometry"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/AdminPanel.tsx",
                                            lineNumber: 464,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setActiveTab('product'),
                                            className: `w-full text-left px-3 py-2.5 text-xs font-mono uppercase tracking-wider flex items-center gap-2.5 rounded transition-all ${activeTab === 'product' ? 'bg-neutral-900 text-white font-bold' : 'text-neutral-600 hover:bg-neutral-200 hover:text-neutral-950'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__["Tag"], {
                                                    className: "w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                    lineNumber: 484,
                                                    columnNumber: 19
                                                }, this),
                                                "Product Copy & Swatches"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/AdminPanel.tsx",
                                            lineNumber: 476,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setActiveTab('account'),
                                            className: `w-full text-left px-3 py-2.5 text-xs font-mono uppercase tracking-wider flex items-center gap-2.5 rounded transition-all ${activeTab === 'account' ? 'bg-neutral-900 text-white font-bold' : 'text-neutral-600 hover:bg-neutral-200 hover:text-neutral-950'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                                    className: "w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                    lineNumber: 496,
                                                    columnNumber: 19
                                                }, this),
                                                "Admin Passcode"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/AdminPanel.tsx",
                                            lineNumber: 488,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/AdminPanel.tsx",
                                    lineNumber: 442,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-4 border-t border-neutral-200 bg-neutral-100 flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "truncate pr-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[9px] font-mono text-neutral-400 block uppercase",
                                                    children: "Operator Session"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                    lineNumber: 504,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs font-bold text-neutral-700 truncate block",
                                                    children: email
                                                }, void 0, false, {
                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                    lineNumber: 507,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/AdminPanel.tsx",
                                            lineNumber: 503,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: handleLogout,
                                            title: "Logout Session",
                                            className: "p-2 hover:bg-red-50 hover:text-red-600 text-neutral-500 rounded border border-neutral-300 hover:border-red-200 transition-colors",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 516,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/AdminPanel.tsx",
                                            lineNumber: 511,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/AdminPanel.tsx",
                                    lineNumber: 502,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/AdminPanel.tsx",
                            lineNumber: 441,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 bg-white overflow-y-auto p-8",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                mode: "wait",
                                children: [
                                    activeTab === 'background' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                        initial: {
                                            opacity: 0,
                                            y: 10
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        exit: {
                                            opacity: 0,
                                            y: -10
                                        },
                                        transition: {
                                            duration: 0.2
                                        },
                                        className: "space-y-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "text-xl font-display uppercase tracking-wider font-extrabold text-neutral-900",
                                                    children: "Room Background Configuration"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                    lineNumber: 535,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-neutral-500 font-sans mt-1",
                                                    children: "Configure the environmental room image where customer sofa configurations will render in the Spatial AR viewer."
                                                }, void 0, false, {
                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                    lineNumber: 538,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1",
                                                                    children: "Room Image URL (Unsplash or direct asset)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                    lineNumber: 543,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                            type: "text",
                                                                            value: bgUrl,
                                                                            onChange: (e)=>{
                                                                                setBgUrl(e.target.value);
                                                                                setBgUploadError('');
                                                                            },
                                                                            className: "flex-1 p-2.5 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white",
                                                                            placeholder: "https://images.unsplash.com/..."
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                                            lineNumber: 547,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            onClick: ()=>{
                                                                                setBgUrl('https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200');
                                                                                setBgUploadError('');
                                                                            },
                                                                            className: "px-3 border border-neutral-300 hover:bg-neutral-100 text-neutral-600 text-xs font-mono flex items-center gap-1",
                                                                            title: "Reset to classic parquet room",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                                                    className: "w-3 h-3"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                                    lineNumber: 565,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                "Default"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                                            lineNumber: 557,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                    lineNumber: 546,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                            lineNumber: 542,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1.5",
                                                                    children: "Room Photo Upload (Drag & Drop or Click)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                    lineNumber: 573,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: `h-[200px] border-2 border-dashed rounded overflow-hidden relative flex flex-col items-center justify-center cursor-pointer transition-all ${isDraggingBg ? 'border-[#ea580c] bg-[#ea580c]/5 scale-[1.01]' : bgUrl ? 'border-neutral-300 hover:border-neutral-800 bg-neutral-900' : 'border-neutral-300 hover:border-neutral-800 bg-neutral-50'}`,
                                                                    onDragOver: (e)=>{
                                                                        e.preventDefault();
                                                                        setIsDraggingBg(true);
                                                                    },
                                                                    onDragLeave: ()=>setIsDraggingBg(false),
                                                                    onDrop: (e)=>{
                                                                        e.preventDefault();
                                                                        setIsDraggingBg(false);
                                                                        const file = e.dataTransfer.files?.[0];
                                                                        if (file) processBgFile(file);
                                                                    },
                                                                    onClick: ()=>bgFileInputRef.current?.click(),
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                            type: "file",
                                                                            ref: bgFileInputRef,
                                                                            onChange: handleBgFileChange,
                                                                            accept: "image/*",
                                                                            className: "hidden"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                                            lineNumber: 597,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        bgUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                                    src: bgUrl,
                                                                                    alt: "Live Room background preview",
                                                                                    className: "w-full h-full object-cover opacity-85",
                                                                                    onError: (e)=>{
                                                                                        e.target.src = '';
                                                                                        e.target.style.display = 'none';
                                                                                    }
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                                    lineNumber: 607,
                                                                                    columnNumber: 31
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: "absolute inset-0 bg-neutral-900/40 hover:bg-neutral-900/60 transition-colors flex flex-col items-center justify-center text-white text-center p-4",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                                                                            className: "w-6 h-6 mb-1.5 text-[#ea580c]"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                                                            lineNumber: 617,
                                                                                            columnNumber: 33
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: "text-xs font-bold font-sans",
                                                                                            children: "Click or Drag & Drop to Replace Room Photo"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                                                            lineNumber: 618,
                                                                                            columnNumber: 33
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: "text-[10px] font-mono text-neutral-300 mt-0.5",
                                                                                            children: "JPG, PNG, WEBP, SVG"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                                                            lineNumber: 619,
                                                                                            columnNumber: 33
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                                    lineNumber: 616,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex flex-col items-center justify-center p-6 text-center",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                                                                    className: "w-8 h-8 text-neutral-400 mb-2"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                                    lineNumber: 624,
                                                                                    columnNumber: 31
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "text-xs font-bold text-neutral-700 font-sans",
                                                                                    children: "Drag & drop room image here"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                                    lineNumber: 625,
                                                                                    columnNumber: 31
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "text-[10px] text-neutral-500 font-mono mt-1",
                                                                                    children: "Or click to browse files"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                                    lineNumber: 626,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                                            lineNumber: 623,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "absolute bottom-2 right-2 bg-neutral-900/80 text-white text-[9px] font-mono uppercase px-2 py-1 tracking-wider pointer-events-none",
                                                                            children: "AR Floor Stage"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                                            lineNumber: 630,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                    lineNumber: 576,
                                                                    columnNumber: 25
                                                                }, this),
                                                                bgUploadError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[11px] font-mono text-red-600 mt-1.5 bg-red-50 p-2 border-l-2 border-red-500",
                                                                    children: bgUploadError
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                    lineNumber: 636,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                            lineNumber: 572,
                                                            columnNumber: 23
                                                        }, this),
                                                        "          "
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                    lineNumber: 541,
                                                    columnNumber: 34
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1.5",
                                                            children: "Environmental Presets"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                            lineNumber: 644,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "grid grid-cols-3 gap-3",
                                                            children: [
                                                                {
                                                                    name: 'Warm Parquet Salon',
                                                                    url: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200'
                                                                },
                                                                {
                                                                    name: 'Concrete Brutalist Loft',
                                                                    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200'
                                                                },
                                                                {
                                                                    name: 'Sleek Penthouse Studio',
                                                                    url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200'
                                                                }
                                                            ].map((preset, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    onClick: ()=>setBgUrl(preset.url),
                                                                    className: "p-3 border border-neutral-300 hover:border-neutral-800 text-left rounded hover:bg-neutral-50 group transition-all",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "block text-xs font-bold text-neutral-800 group-hover:text-[#ea580c]",
                                                                            children: preset.name
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                                            lineNumber: 658,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "block text-[9px] font-mono text-neutral-400 mt-1 truncate",
                                                                            children: preset.url
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                                            lineNumber: 661,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, idx, true, {
                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                    lineNumber: 653,
                                                                    columnNumber: 29
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                            lineNumber: 647,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                    lineNumber: 643,
                                                    columnNumber: 23
                                                }, this),
                                                bgSuccess && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "p-3 bg-green-50 border-l-4 border-green-500 text-green-700 text-xs font-mono flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                            className: "w-4 h-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                            lineNumber: 671,
                                                            columnNumber: 27
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: bgSuccess
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                            lineNumber: 672,
                                                            columnNumber: 27
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                    lineNumber: 670,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: handleSaveBackground,
                                                    disabled: bgLoading,
                                                    className: "px-6 py-3 bg-neutral-900 hover:bg-[#ea580c] text-white font-display uppercase tracking-widest text-xs font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2",
                                                    children: bgLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                                className: "w-4 h-4 animate-spin"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 683,
                                                                columnNumber: 29
                                                            }, this),
                                                            "Updating Room stage..."
                                                        ]
                                                    }, void 0, true) : 'Save Room Background'
                                                }, void 0, false, {
                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                    lineNumber: 676,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/AdminPanel.tsx",
                                            lineNumber: 534,
                                            columnNumber: 21
                                        }, this)
                                    }, "background", false, {
                                        fileName: "[project]/components/AdminPanel.tsx",
                                        lineNumber: 526,
                                        columnNumber: 19
                                    }, this),
                                    activeTab === 'model' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                        initial: {
                                            opacity: 0,
                                            y: 10
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        exit: {
                                            opacity: 0,
                                            y: -10
                                        },
                                        transition: {
                                            duration: 0.2
                                        },
                                        className: "space-y-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        className: "text-xl font-display uppercase tracking-wider font-extrabold text-neutral-900",
                                                        children: "3D Sofa Model Parameters"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 705,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-neutral-500 font-sans mt-1",
                                                        children: "Tweak the structural proportions, cushion segments, and scale of the procedural 3D model rendered across both product editor and AR viewports."
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 708,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 704,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-5 bg-neutral-50 p-6 border border-neutral-200",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between items-center",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                        className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500",
                                                                        children: "Cushions Segment Count (Backrest)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 717,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-xs font-mono font-bold bg-neutral-200 px-2 py-0.5 rounded",
                                                                        children: [
                                                                            cushionCount,
                                                                            " segments"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 720,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 716,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex gap-4",
                                                                children: [
                                                                    2,
                                                                    3,
                                                                    4
                                                                ].map((cnt)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        onClick: ()=>setCushionCount(cnt),
                                                                        className: `flex-1 py-2.5 border text-xs font-mono rounded ${cushionCount === cnt ? 'border-[#ea580c] bg-[#ea580c]/10 text-[#ea580c] font-bold' : 'border-neutral-300 hover:border-neutral-800 bg-white text-neutral-600'}`,
                                                                        children: [
                                                                            cnt,
                                                                            " Cushions"
                                                                        ]
                                                                    }, cnt, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 726,
                                                                        columnNumber: 29
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 724,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 715,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between items-center",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                        className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500",
                                                                        children: "Timber Leg Thickness (Meters)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 744,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-xs font-mono font-bold bg-neutral-200 px-2 py-0.5 rounded",
                                                                        children: [
                                                                            (legThickness * 100).toFixed(0),
                                                                            " cm"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 747,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 743,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "range",
                                                                min: "0.04",
                                                                max: "0.12",
                                                                step: "0.01",
                                                                value: legThickness,
                                                                onChange: (e)=>setLegThickness(Number(e.target.value)),
                                                                className: "w-full accent-[#ea580c]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 751,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between text-[9px] font-mono text-neutral-400",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: "Slender (4cm)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 761,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: "Chunky (12cm)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 762,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 760,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 742,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between items-center",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                        className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500",
                                                                        children: "Timber Leg Height (Meters)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 769,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-xs font-mono font-bold bg-neutral-200 px-2 py-0.5 rounded",
                                                                        children: [
                                                                            (legHeight * 100).toFixed(0),
                                                                            " cm"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 772,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 768,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "range",
                                                                min: "0.14",
                                                                max: "0.34",
                                                                step: "0.02",
                                                                value: legHeight,
                                                                onChange: (e)=>setLegHeight(Number(e.target.value)),
                                                                className: "w-full accent-[#ea580c]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 776,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between text-[9px] font-mono text-neutral-400",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: "Low seating (14cm)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 786,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: "High seating (34cm)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 787,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 785,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 767,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between items-center",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                        className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500",
                                                                        children: "Model Global Scale (Multiplier)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 794,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-xs font-mono font-bold bg-neutral-200 px-2 py-0.5 rounded",
                                                                        children: [
                                                                            (modelScale * 100).toFixed(0),
                                                                            "%"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 797,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 793,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "range",
                                                                min: "0.75",
                                                                max: "1.25",
                                                                step: "0.05",
                                                                value: modelScale,
                                                                onChange: (e)=>setModelScale(Number(e.target.value)),
                                                                className: "w-full accent-[#ea580c]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 801,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between text-[9px] font-mono text-neutral-400",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: "Compact Scale (75%)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 811,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: "Monumental Scale (125%)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 812,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 810,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 792,
                                                        columnNumber: 23
                                                    }, this),
                                                    modelSuccess && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "p-3 bg-green-50 border-l-4 border-green-500 text-green-700 text-xs font-mono flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "w-4 h-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 818,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: modelSuccess
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 819,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 817,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: handleSaveModel,
                                                        disabled: modelLoading,
                                                        className: "px-6 py-3 bg-neutral-900 hover:bg-[#ea580c] text-white font-display uppercase tracking-widest text-xs font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2 w-full mt-4",
                                                        children: modelLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                                    className: "w-4 h-4 animate-spin"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                    lineNumber: 830,
                                                                    columnNumber: 29
                                                                }, this),
                                                                "Recalculating vectors..."
                                                            ]
                                                        }, void 0, true) : 'Save 3D Model Parameters'
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 823,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 713,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, "model", true, {
                                        fileName: "[project]/components/AdminPanel.tsx",
                                        lineNumber: 696,
                                        columnNumber: 19
                                    }, this),
                                    activeTab === 'product' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                        initial: {
                                            opacity: 0,
                                            y: 10
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        exit: {
                                            opacity: 0,
                                            y: -10
                                        },
                                        transition: {
                                            duration: 0.2
                                        },
                                        className: "space-y-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        className: "text-xl font-display uppercase tracking-wider font-extrabold text-neutral-900",
                                                        children: "Product Details & curation (Page 2)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 852,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-neutral-500 font-sans mt-1",
                                                        children: "Edit names, prices, curations, upholstery options, and solid wood textures displayed on the gallery scene (Page 2)."
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 855,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 851,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-2 gap-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1",
                                                                children: "Product Name"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 862,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                value: pName,
                                                                onChange: (e)=>setPName(e.target.value),
                                                                className: "w-full p-2 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 865,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 861,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1",
                                                                children: "Collection"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 874,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                value: pCollection,
                                                                onChange: (e)=>setPCollection(e.target.value),
                                                                className: "w-full p-2 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 877,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 873,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "col-span-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1",
                                                                children: "Editorial Tagline"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 886,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                value: pTagline,
                                                                onChange: (e)=>setPTagline(e.target.value),
                                                                className: "w-full p-2 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 889,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 885,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1",
                                                                children: "Starting Price (In Currency unit, e.g. GBP)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 898,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "number",
                                                                value: pPrice,
                                                                onChange: (e)=>setPPrice(Number(e.target.value)),
                                                                className: "w-full p-2 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 901,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 897,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "col-span-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1",
                                                                children: "Sofa Description"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 910,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                                rows: 3,
                                                                value: pDesc,
                                                                onChange: (e)=>setPDesc(e.target.value),
                                                                className: "w-full p-2 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white resize-none"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 913,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 909,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "col-span-2 space-y-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500",
                                                                children: "Product Showcase Image (Gallery Hero)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 922,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex gap-4 items-stretch",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex-1 flex flex-col justify-between space-y-3",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                value: pImage,
                                                                                onChange: (e)=>{
                                                                                    setPImage(e.target.value);
                                                                                    setProductUploadError('');
                                                                                },
                                                                                className: "w-full p-2.5 bg-neutral-50 text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c] focus:bg-white",
                                                                                placeholder: "Direct image URL or Base64 string..."
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 927,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "flex gap-2",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                        type: "file",
                                                                                        ref: productFileInputRef,
                                                                                        onChange: handleProductFileChange,
                                                                                        accept: "image/*",
                                                                                        className: "hidden"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                                        lineNumber: 939,
                                                                                        columnNumber: 31
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                        type: "button",
                                                                                        onClick: ()=>productFileInputRef.current?.click(),
                                                                                        className: "px-4 py-2 border border-neutral-300 hover:border-neutral-800 text-neutral-700 text-xs font-mono flex items-center gap-1.5 bg-white transition-all",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                                                                                className: "w-3.5 h-3.5"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                                lineNumber: 951,
                                                                                                columnNumber: 33
                                                                                            }, this),
                                                                                            "Browse local file"
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                                        lineNumber: 946,
                                                                                        columnNumber: 31
                                                                                    }, this),
                                                                                    pImage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                        type: "button",
                                                                                        onClick: ()=>{
                                                                                            setPImage('');
                                                                                            setProductUploadError('');
                                                                                        },
                                                                                        className: "px-4 py-2 border border-neutral-300 hover:text-red-600 text-neutral-500 text-xs font-mono flex items-center gap-1.5 bg-white transition-all",
                                                                                        children: "Clear Image"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                                        lineNumber: 955,
                                                                                        columnNumber: 33
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 938,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            productUploadError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-[11px] font-mono text-red-600 bg-red-50 p-2 border-l-2 border-red-500",
                                                                                children: productUploadError
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 969,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 926,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: `w-[160px] h-[110px] border-2 border-dashed rounded overflow-hidden relative flex flex-col items-center justify-center cursor-pointer shrink-0 transition-all ${isDraggingProduct ? 'border-[#ea580c] bg-[#ea580c]/5 scale-[1.02]' : pImage ? 'border-neutral-300 hover:border-neutral-800 bg-neutral-900' : 'border-neutral-300 hover:border-neutral-800 bg-neutral-50'}`,
                                                                        onDragOver: (e)=>{
                                                                            e.preventDefault();
                                                                            setIsDraggingProduct(true);
                                                                        },
                                                                        onDragLeave: ()=>setIsDraggingProduct(false),
                                                                        onDrop: (e)=>{
                                                                            e.preventDefault();
                                                                            setIsDraggingProduct(false);
                                                                            const file = e.dataTransfer.files?.[0];
                                                                            if (file) processProductFile(file);
                                                                        },
                                                                        onClick: ()=>productFileInputRef.current?.click(),
                                                                        title: "Drag and drop or click to upload hero photo",
                                                                        children: pImage ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                                    src: pImage,
                                                                                    className: "w-full h-full object-cover opacity-90",
                                                                                    alt: "Product thumbnail"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                                    lineNumber: 1000,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: "absolute inset-0 bg-neutral-900/30 hover:bg-neutral-900/50 transition-colors flex items-center justify-center text-white text-center p-2 opacity-0 hover:opacity-100",
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                                                                        className: "w-4 h-4 text-[#ea580c]"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                                        lineNumber: 1002,
                                                                                        columnNumber: 35
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                                    lineNumber: 1001,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex flex-col items-center justify-center text-center p-2",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                                                                    className: "w-5 h-5 text-neutral-400 mb-1"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                                    lineNumber: 1007,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "text-[9px] font-bold text-neutral-600 font-sans",
                                                                                    children: "Drag image"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                                    lineNumber: 1008,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "text-[8px] text-neutral-400 font-mono",
                                                                                    children: "Or click"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                                    lineNumber: 1009,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                                            lineNumber: 1006,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 976,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 925,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 921,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 860,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "border-t border-neutral-200 my-4 pt-4 space-y-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between items-center",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                        className: "text-xs uppercase font-mono font-bold tracking-wider text-neutral-700",
                                                                        children: "Manage Curated Fabrics"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 1021,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-[10px] font-mono text-neutral-400",
                                                                        children: [
                                                                            pFabrics.length,
                                                                            " options active"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 1024,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 1020,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex flex-wrap gap-2",
                                                                children: pFabrics.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "px-3 py-2 border border-neutral-300 bg-neutral-50 rounded flex items-center gap-2 text-xs font-mono text-neutral-800 shadow-sm",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "w-4 h-4 rounded-full border border-neutral-400",
                                                                                style: {
                                                                                    backgroundColor: f.colorHex
                                                                                }
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1036,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-bold",
                                                                                children: f.name
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1040,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-neutral-400",
                                                                                children: [
                                                                                    "(",
                                                                                    f.colorHex,
                                                                                    ")"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1041,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                onClick: ()=>removeFabric(f.id),
                                                                                className: "text-neutral-400 hover:text-red-600 transition-colors ml-1 p-0.5",
                                                                                title: "Remove Fabric",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                                                    className: "w-3.5 h-3.5"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                                    lineNumber: 1047,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1042,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, f.id, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 1032,
                                                                        columnNumber: 29
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 1030,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex gap-2 items-end bg-neutral-50 p-3 border border-neutral-200",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex-1",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                className: "block text-[8px] uppercase font-mono tracking-wider text-neutral-400 mb-0.5",
                                                                                children: "New Fabric Name"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1056,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                value: newFabricName,
                                                                                onChange: (e)=>setNewFabricName(e.target.value),
                                                                                placeholder: "e.g. Royal Emerald Velvet",
                                                                                className: "w-full p-1.5 bg-white text-neutral-800 border border-neutral-300 font-mono text-[11px] focus:outline-none"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1059,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 1055,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                className: "block text-[8px] uppercase font-mono tracking-wider text-neutral-400 mb-0.5",
                                                                                children: "Color Hex"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1068,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "flex gap-1.5 items-center",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                        type: "color",
                                                                                        value: newFabricColor,
                                                                                        onChange: (e)=>setNewFabricColor(e.target.value),
                                                                                        className: "w-7 h-7 p-0 border border-neutral-300 rounded cursor-pointer"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                                        lineNumber: 1072,
                                                                                        columnNumber: 31
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                        type: "text",
                                                                                        value: newFabricColor,
                                                                                        onChange: (e)=>setNewFabricColor(e.target.value),
                                                                                        placeholder: "#000000",
                                                                                        className: "w-16 p-1.5 bg-white text-neutral-800 border border-neutral-300 font-mono text-[11px] focus:outline-none"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                                        lineNumber: 1078,
                                                                                        columnNumber: 31
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1071,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 1067,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        onClick: addFabric,
                                                                        className: "px-3 py-2 bg-neutral-800 hover:bg-[#ea580c] text-white font-mono text-xs font-bold rounded flex items-center gap-1 shrink-0",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                className: "w-3.5 h-3.5"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1091,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            " Add"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 1087,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 1054,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 1019,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between items-center",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                        className: "text-xs uppercase font-mono font-bold tracking-wider text-neutral-700",
                                                                        children: "Manage Solid Leg Finishes"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 1099,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-[10px] font-mono text-neutral-400",
                                                                        children: [
                                                                            pWoodFinishes.length,
                                                                            " options active"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 1102,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 1098,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex flex-wrap gap-2",
                                                                children: pWoodFinishes.map((w, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "px-3 py-2 border border-neutral-300 bg-neutral-50 rounded flex items-center gap-2 text-xs font-mono text-neutral-800 shadow-sm",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "w-4 h-4 rounded-full border border-neutral-400",
                                                                                style: {
                                                                                    backgroundColor: w.colorHex
                                                                                }
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1114,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-bold",
                                                                                children: w.name
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1118,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-neutral-400",
                                                                                children: [
                                                                                    "(",
                                                                                    w.colorHex,
                                                                                    ")"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1119,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                onClick: ()=>removeWood(w.id),
                                                                                className: "text-neutral-400 hover:text-red-600 transition-colors ml-1 p-0.5",
                                                                                title: "Remove Leg Finish",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                                                    className: "w-3.5 h-3.5"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                                    lineNumber: 1125,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1120,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, w.id, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 1110,
                                                                        columnNumber: 29
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 1108,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex gap-2 items-end bg-neutral-50 p-3 border border-neutral-200",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex-1",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                className: "block text-[8px] uppercase font-mono tracking-wider text-neutral-400 mb-0.5",
                                                                                children: "Timber Leg Name"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1134,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                value: newWoodName,
                                                                                onChange: (e)=>setNewWoodName(e.target.value),
                                                                                placeholder: "e.g. Dark Ebony Wood",
                                                                                className: "w-full p-1.5 bg-white text-neutral-800 border border-neutral-300 font-mono text-[11px] focus:outline-none"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1137,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 1133,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                className: "block text-[8px] uppercase font-mono tracking-wider text-neutral-400 mb-0.5",
                                                                                children: "Color Hex"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1146,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "flex gap-1.5 items-center",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                        type: "color",
                                                                                        value: newWoodColor,
                                                                                        onChange: (e)=>setNewWoodColor(e.target.value),
                                                                                        className: "w-7 h-7 p-0 border border-neutral-300 rounded cursor-pointer"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                                        lineNumber: 1150,
                                                                                        columnNumber: 31
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                        type: "text",
                                                                                        value: newWoodColor,
                                                                                        onChange: (e)=>setNewWoodColor(e.target.value),
                                                                                        placeholder: "#000000",
                                                                                        className: "w-16 p-1.5 bg-white text-neutral-800 border border-neutral-300 font-mono text-[11px] focus:outline-none"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                                        lineNumber: 1156,
                                                                                        columnNumber: 31
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1149,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 1145,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        onClick: addWood,
                                                                        className: "px-3 py-2 bg-neutral-800 hover:bg-[#ea580c] text-white font-mono text-xs font-bold rounded flex items-center gap-1 shrink-0",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                className: "w-3.5 h-3.5"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                                lineNumber: 1169,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            " Add"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                                        lineNumber: 1165,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 1132,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 1097,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 1017,
                                                columnNumber: 21
                                            }, this),
                                            productSuccess && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-3 bg-green-50 border-l-4 border-green-500 text-green-700 text-xs font-mono flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                        className: "w-4 h-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 1177,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: productSuccess
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 1178,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 1176,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: handleSaveProduct,
                                                disabled: productLoading,
                                                className: "px-6 py-3 bg-neutral-900 hover:bg-[#ea580c] text-white font-display uppercase tracking-widest text-xs font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2 w-full",
                                                children: productLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                            className: "w-4 h-4 animate-spin"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/AdminPanel.tsx",
                                                            lineNumber: 1189,
                                                            columnNumber: 27
                                                        }, this),
                                                        "Publishing updates catalog..."
                                                    ]
                                                }, void 0, true) : 'Save and Publish Product Details (Page 2)'
                                            }, void 0, false, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 1182,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, "product", true, {
                                        fileName: "[project]/components/AdminPanel.tsx",
                                        lineNumber: 843,
                                        columnNumber: 19
                                    }, this),
                                    activeTab === 'account' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                        initial: {
                                            opacity: 0,
                                            y: 10
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        exit: {
                                            opacity: 0,
                                            y: -10
                                        },
                                        transition: {
                                            duration: 0.2
                                        },
                                        className: "space-y-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        className: "text-xl font-display uppercase tracking-wider font-extrabold text-neutral-900",
                                                        children: "Administration security Passcode"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 1210,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-neutral-500 font-sans mt-1",
                                                        children: "Change the passcode used to log in to this administration workspace. Keep your co-creator systems safe."
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 1213,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 1209,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-4 max-w-md bg-neutral-50 p-6 border border-neutral-200",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1",
                                                                children: "Current Email (Username)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 1220,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "email",
                                                                value: adminEmail,
                                                                onChange: (e)=>setAdminEmail(e.target.value),
                                                                className: "w-full p-2.5 bg-white text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 1223,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 1219,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-[10px] uppercase font-mono tracking-wider text-neutral-500 mb-1",
                                                                children: "New Passcode"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 1232,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "password",
                                                                value: newPassword,
                                                                onChange: (e)=>setNewPassword(e.target.value),
                                                                placeholder: "Type new administrative password",
                                                                className: "w-full p-2.5 bg-white text-neutral-800 border border-neutral-300 font-mono text-xs focus:outline-none focus:border-[#ea580c]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 1235,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 1231,
                                                        columnNumber: 23
                                                    }, this),
                                                    accountSuccess && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "p-3 bg-green-50 border-l-4 border-green-500 text-green-700 text-xs font-mono flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "w-4 h-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 1246,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: accountSuccess
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/AdminPanel.tsx",
                                                                lineNumber: 1247,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 1245,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: handleSaveAccount,
                                                        disabled: accountLoading,
                                                        className: "px-6 py-3 bg-neutral-900 hover:bg-[#ea580c] text-white font-display uppercase tracking-widest text-xs font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2",
                                                        children: accountLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                                    className: "w-4 h-4 animate-spin"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/AdminPanel.tsx",
                                                                    lineNumber: 1258,
                                                                    columnNumber: 29
                                                                }, this),
                                                                "Locking system parameters..."
                                                            ]
                                                        }, void 0, true) : 'Update Passcode Settings'
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/AdminPanel.tsx",
                                                        lineNumber: 1251,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/AdminPanel.tsx",
                                                lineNumber: 1218,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, "account", true, {
                                        fileName: "[project]/components/AdminPanel.tsx",
                                        lineNumber: 1201,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/AdminPanel.tsx",
                                lineNumber: 523,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/AdminPanel.tsx",
                            lineNumber: 522,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/AdminPanel.tsx",
                    lineNumber: 439,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/AdminPanel.tsx",
            lineNumber: 342,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/AdminPanel.tsx",
        lineNumber: 341,
        columnNumber: 5
    }, this);
}
_s(AdminPanel, "BbWarDxep2R/qH2oKTJIM9OXthk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfigStore"]
    ];
});
_c = AdminPanel;
var _c;
__turbopack_context__.k.register(_c, "AdminPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/App.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>App
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$OpeningScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/scenes/OpeningScene.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$ProductScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/scenes/ProductScene.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$ConfigureScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/scenes/ConfigureScene.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$ARScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/scenes/ARScene.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$CollaborationScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/scenes/CollaborationScene.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$ShowroomScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/scenes/ShowroomScene.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$ArchitectScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/scenes/ArchitectScene.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$ClosingScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/scenes/ClosingScene.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/stores/configStore.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$AdminPanel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/AdminPanel.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.js [client] (ecmascript) <export default as Lock>");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
;
;
;
;
;
;
const SCENES = [
    {
        name: 'Opening',
        label: '01'
    },
    {
        name: 'Product Reveal',
        label: '02'
    },
    {
        name: 'Bespoke Editor',
        label: '03'
    },
    {
        name: 'Spatial AR',
        label: '04'
    },
    {
        name: 'Co-creation Thread',
        label: '05'
    },
    {
        name: 'Showroom QR',
        label: '06'
    },
    {
        name: 'Architect Board',
        label: '07'
    },
    {
        name: 'Couture Outlook',
        label: '08'
    }
];
const VOICEOVER_TRACKS = {
    1: '“The Meridian Collection. Bespoke seating, designed to order.”',
    2: '“Every detail adjustable. Every choice reflected instantly.”',
    3: '“Place it in your home before it’s made.”',
    4: '“Share the experience. Decide together.”',
    5: '“The showroom journey continues beyond the showroom.”',
    6: '“For design professionals — a faster path to the final decision.”'
};
function App() {
    _s();
    const [activeIndex, setActiveIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [routeData, setRouteData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [isAdminOpen, setIsAdminOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const { setFabric, setWoodFinish, setWidth, setSavedConfigId, fetchAdminSettings, fetchProductData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfigStore"])();
    const [deepLinkStatus, setDeepLinkStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    // Fetch admin configurations and product details on startup
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "App.useEffect": ()=>{
            fetchAdminSettings();
            fetchProductData();
        }
    }["App.useEffect"], []);
    // Handle deep-linking routers on boot
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "App.useEffect": ()=>{
            const path = window.location.pathname;
            if (path.startsWith('/share/')) {
                const shareId = path.split('/share/')[1];
                if (shareId) {
                    setRouteData({
                        shareId
                    });
                    setActiveIndex(4); // Scene 5 is index 4
                    setDeepLinkStatus('Synchronizing co-creation share spec...');
                    setTimeout({
                        "App.useEffect": ()=>setDeepLinkStatus('')
                    }["App.useEffect"], 3000);
                }
            } else if (path.startsWith('/architect/')) {
                const sessionId = path.split('/architect/')[1];
                if (sessionId) {
                    setRouteData({
                        sessionId
                    });
                    setActiveIndex(6); // Scene 7 is index 6
                    setDeepLinkStatus('Retrieving architectural specification board...');
                    setTimeout({
                        "App.useEffect": ()=>setDeepLinkStatus('')
                    }["App.useEffect"], 3000);
                }
            } else if (path.startsWith('/showroom/scan/')) {
                const qrToken = path.split('/showroom/scan/')[1];
                if (qrToken) {
                    setDeepLinkStatus('Syncing bespoke config from Showroom scan...');
                    fetch(`/api/qr/${qrToken}`).then({
                        "App.useEffect": (res)=>res.json()
                    }["App.useEffect"]).then({
                        "App.useEffect": (res)=>{
                            if (res.success && res.data.configuration) {
                                const c = res.data.configuration;
                                setFabric(c.fabric);
                                setWoodFinish(c.woodFinish);
                                setWidth(c.widthCm);
                                setSavedConfigId(c.configId);
                                setActiveIndex(2); // Redirect straight to bespoke editor
                            }
                        }
                    }["App.useEffect"]).catch({
                        "App.useEffect": (err)=>console.error('Failed to resolve QR token:', err)
                    }["App.useEffect"]).finally({
                        "App.useEffect": ()=>{
                            setTimeout({
                                "App.useEffect": ()=>setDeepLinkStatus('')
                            }["App.useEffect"], 2000);
                        }
                    }["App.useEffect"]);
                }
            }
        }
    }["App.useEffect"], []);
    const handleNext = ()=>{
        if (activeIndex < SCENES.length - 1) {
            setActiveIndex(activeIndex + 1);
        }
    };
    const handlePrev = ()=>{
        if (activeIndex > 0) {
            setActiveIndex(activeIndex - 1);
        }
    };
    const handleJumpToScene = (index, extraData)=>{
        if (extraData) {
            setRouteData(extraData);
        }
        setActiveIndex(index);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-[#FAF8F4] flex flex-col justify-between selection:bg-[#C4A882] selection:text-white",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: deepLinkStatus && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                    initial: {
                        y: -50,
                        opacity: 0
                    },
                    animate: {
                        y: 0,
                        opacity: 1
                    },
                    exit: {
                        y: -50,
                        opacity: 0
                    },
                    className: "fixed top-4 inset-x-4 max-w-md mx-auto bg-neutral-900 text-white py-3 px-5 rounded-[4px] border border-neutral-800 text-xs text-center font-sans tracking-wider uppercase z-50 shadow-xl",
                    children: deepLinkStatus
                }, void 0, false, {
                    fileName: "[project]/src/App.tsx",
                    lineNumber: 124,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 122,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                    mode: "wait",
                    children: [
                        activeIndex === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$OpeningScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["OpeningScene"], {
                            onNext: handleNext
                        }, "scene-0", false, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 139,
                            columnNumber: 13
                        }, this),
                        activeIndex === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$ProductScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ProductScene"], {
                            onNext: handleNext
                        }, "scene-1", false, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 142,
                            columnNumber: 13
                        }, this),
                        activeIndex === 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$ConfigureScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ConfigureScene"], {
                            onNext: handleNext,
                            onJumpToScene: handleJumpToScene
                        }, "scene-2", false, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 145,
                            columnNumber: 13
                        }, this),
                        activeIndex === 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$ARScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ARScene"], {
                            onNext: handleNext,
                            onPrev: handlePrev
                        }, "scene-3", false, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 152,
                            columnNumber: 13
                        }, this),
                        activeIndex === 4 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$CollaborationScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CollaborationScene"], {
                            shareId: routeData.shareId,
                            onNext: handleNext,
                            onPrev: handlePrev
                        }, "scene-4", false, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 155,
                            columnNumber: 13
                        }, this),
                        activeIndex === 5 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$ShowroomScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ShowroomScene"], {
                            onNext: handleNext,
                            onPrev: handlePrev
                        }, "scene-5", false, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 163,
                            columnNumber: 13
                        }, this),
                        activeIndex === 6 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$ArchitectScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ArchitectScene"], {
                            sessionId: routeData.sessionId,
                            onNext: handleNext,
                            onPrev: handlePrev
                        }, "scene-6", false, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 166,
                            columnNumber: 13
                        }, this),
                        activeIndex === 7 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$scenes$2f$ClosingScene$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ClosingScene"], {
                            onRestart: ()=>setActiveIndex(0)
                        }, "scene-7", false, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 174,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/App.tsx",
                    lineNumber: 137,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 136,
                columnNumber: 7
            }, this),
            VOICEOVER_TRACKS[activeIndex] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed bottom-24 inset-x-6 flex justify-center pointer-events-none z-40",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        y: 15
                    },
                    animate: {
                        opacity: 0.85,
                        y: 0
                    },
                    exit: {
                        opacity: 0,
                        y: -10
                    },
                    transition: {
                        duration: 0.8
                    },
                    className: "bg-neutral-950/80 backdrop-blur-md text-white text-center text-xs md:text-sm font-serif-garamond italic px-6 py-2.5 rounded-full border border-neutral-800 pointer-events-auto",
                    children: VOICEOVER_TRACKS[activeIndex]
                }, activeIndex, false, {
                    fileName: "[project]/src/App.tsx",
                    lineNumber: 185,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 184,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#FAF8F4] border-t border-neutral-200 py-3 px-6 flex flex-wrap justify-between items-center gap-4 z-40 relative",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-1.5 h-1.5 rounded-full bg-[#1A1916]"
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 201,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[10px] uppercase font-sans tracking-[0.15em] text-neutral-400",
                                children: "Novelle Pilot Pitch Console"
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 202,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-neutral-300",
                                children: "|"
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 205,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setIsAdminOpen(true),
                                className: "text-[10px] uppercase font-mono tracking-wider text-[#ea580c] hover:underline flex items-center gap-1 cursor-pointer focus:outline-none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                        className: "w-3 h-3"
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.tsx",
                                        lineNumber: 210,
                                        columnNumber: 13
                                    }, this),
                                    "Admin Console"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 206,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/App.tsx",
                        lineNumber: 200,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2.5 md:gap-4 overflow-x-auto py-1",
                        children: SCENES.map((scene, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>handleJumpToScene(idx),
                                className: "flex items-center gap-1.5 group focus:outline-none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `text-[11px] font-sans transition-all duration-300 ${activeIndex === idx ? 'text-neutral-900 font-bold underline underline-offset-4' : 'text-neutral-400 group-hover:text-neutral-700'}`,
                                        children: scene.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.tsx",
                                        lineNumber: 223,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[10px] text-neutral-400 hidden md:inline opacity-0 group-hover:opacity-100 transition-opacity",
                                        children: scene.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.tsx",
                                        lineNumber: 232,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, idx, true, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 218,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/App.tsx",
                        lineNumber: 216,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handlePrev,
                                disabled: activeIndex === 0,
                                className: "text-[10px] uppercase tracking-wider text-neutral-400 hover:text-neutral-800 disabled:opacity-30 disabled:pointer-events-none transition-colors",
                                children: "Prev"
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 240,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-neutral-300",
                                children: "/"
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 247,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleNext,
                                disabled: activeIndex === SCENES.length - 1,
                                className: "text-[10px] uppercase tracking-wider text-neutral-400 hover:text-neutral-800 disabled:opacity-30 disabled:pointer-events-none transition-colors",
                                children: "Next"
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 248,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/App.tsx",
                        lineNumber: 239,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 199,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$AdminPanel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AdminPanel"], {
                isOpen: isAdminOpen,
                onClose: ()=>setIsAdminOpen(false)
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 258,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/App.tsx",
        lineNumber: 119,
        columnNumber: 5
    }, this);
}
_s(App, "/GyOR2FHKuLRS43YwtkGhg5r5hs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$stores$2f$configStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfigStore"]
    ];
});
_c = App;
var _c;
__turbopack_context__.k.register(_c, "App");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/App.tsx [client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/App.tsx [client] (ecmascript)"));
}),
]);

//# sourceMappingURL=_12cis1h._.js.map