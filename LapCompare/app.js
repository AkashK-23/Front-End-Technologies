
const h = React.createElement;

const laptops = [
    {
        id: "thinkpad",
        category: "work",
        name: "Lenovo ThinkPad E14",
        processor: "Intel Core i5-1335U",
        ram: 16,
        storage: 512,
        display: "14-inch FHD",
        graphics: "Intel Iris Xe",
        battery: 57,
        weight: 1.41,
        price: 68990,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
        summary: "Business laptop for productivity and office work"
    },
    {
        id: "pavilion",
        category: "work",
        name: "HP Pavilion Plus 14",
        processor: "Intel Core i5-1335U",
        ram: 16,
        storage: 512,
        display: "14-inch 2.2K",
        graphics: "Intel Iris Xe",
        battery: 51,
        weight: 1.45,
        price: 72990,
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800",
        summary: "Compact laptop for students and professionals"
    },
    {
        id: "vivobook",
        category: "work",
        name: "ASUS Vivobook 15",
        processor: "Intel Core i5-1235U",
        ram: 16,
        storage: 512,
        display: "15.6-inch FHD",
        graphics: "Intel Iris Xe",
        battery: 42,
        weight: 1.70,
        price: 52990,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
        summary: "Everyday laptop for multitasking"
    },
    {
        id: "inspiron",
        category: "work",
        name: "Dell Inspiron 14",
        processor: "Intel Core i5-1335U",
        ram: 8,
        storage: 512,
        display: "14-inch FHD+",
        graphics: "Intel Iris Xe",
        battery: 54,
        weight: 1.54,
        price: 58990,
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800",
        summary: "Portable laptop for work and learning"
    },
    {
        id: "tuf",
        category: "gaming",
        name: "ASUS TUF Gaming F15",
        processor: "Intel Core i7-12700H",
        ram: 16,
        storage: 512,
        display: "15.6-inch FHD 144Hz",
        graphics: "NVIDIA RTX 3050",
        gpuScore: 6,
        battery: 90,
        weight: 2.20,
        price: 89990,
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800",
        summary: "Gaming laptop with dedicated graphics"
    },
    {
        id: "loq",
        category: "gaming",
        name: "Lenovo LOQ 15",
        processor: "Intel Core i5-12450H",
        ram: 16,
        storage: 512,
        display: "15.6-inch FHD 144Hz",
        graphics: "NVIDIA RTX 3050",
        gpuScore: 6,
        battery: 60,
        weight: 2.40,
        price: 79990,
        
        summary: "Performance laptop for gaming"
    },
    {
        id: "nitro",
        category: "gaming",
        name: "Acer Nitro V 15",
        processor: "Intel Core i5-13420H",
        ram: 16,
        storage: 512,
        display: "15.6-inch FHD 144Hz",
        graphics: "NVIDIA RTX 4050",
        gpuScore: 8,
        battery: 57,
        weight: 2.10,
        price: 94990,
        summary: "Gaming laptop with stronger graphics"
    },
    {
        id: "victus",
        category: "gaming",
        name: "HP Victus 15",
        processor: "AMD Ryzen 5 8645HS",
        ram: 16,
        storage: 512,
        display: "15.6-inch FHD 144Hz",
        graphics: "NVIDIA RTX 3050",
        gpuScore: 6,
        battery: 70,
        weight: 2.29,
        price: 84990,

        summary: "Balanced entry-level gaming laptop"
    }
];

const features = [
    ["Processor", "processor"],
    ["RAM", "ram"],
    ["Storage", "storage"],
    ["Display", "display"],
    ["Graphics", "graphics"],
    ["Battery", "battery"],
    ["Weight", "weight"],
    ["Price", "price"]
];

function formatValue(key, value) {
    if (key === "price")
        return "₹" + value.toLocaleString("en-IN");

    if (key === "ram")
        return value + " GB";

    if (key === "storage")
        return value + " GB SSD";

    if (key === "battery")
        return value + " Wh";

    if (key === "weight")
        return value.toFixed(2) + " kg";

    return value;
}

// Conditional comparison logic
function compareFeature(key, first, second, category) {

    if (first[key] === second[key]) return "equal";

    if (key === "price" || key === "weight") {
        return first[key] < second[key] ? "left" : "right";
    }

    if (["ram", "storage", "battery"].includes(key)) {
        return first[key] > second[key] ? "left" : "right";
    }

    if (key === "graphics" && category === "gaming") {
        return (first.gpuScore || 0) > (second.gpuScore || 0)
            ? "left"
            : (first.gpuScore || 0) < (second.gpuScore || 0)
                ? "right"
                : "equal";
    }

    return "equal";
}

function App() {
    const [message, setMessage] = React.useState("");

    const [category, setCategory] = React.useState("work");
    const [firstId, setFirstId] = React.useState("");
    const [secondId, setSecondId] = React.useState("");
    const [compared, setCompared] = React.useState(false);

    const available = laptops.filter(
        laptop => laptop.category === category
    );

    const first = laptops.find(
        laptop => laptop.id === firstId
    );

    const second = laptops.find(
        laptop => laptop.id === secondId
    );

    function changeCategory(value) {
        setCategory(value);
        setFirstId("");
        setSecondId("");
        setCompared(false);
    }

   function handleCompare(event) {
    event.preventDefault();

    if (!firstId || !secondId) {
        setMessage("Please select both laptops.");
        setCompared(false);
        return;
    }

    if (firstId === secondId) {
        setMessage("Please choose two different laptops!");
        setCompared(false);
        return;
    }

    setMessage("");
    setCompared(true);
}

    function swapLaptops() {
        if (!firstId || !secondId) return;

        setFirstId(secondId);
        setSecondId(firstId);
        setCompared(false);
    }

    function resetComparison() {
        setFirstId("");
        setSecondId("");
        setCompared(false);
    }

    const leftWins = compared
        ? features.filter(([, key]) =>
            compareFeature(key, first, second, category) === "left"
        ).length
        : 0;

    const rightWins = compared
        ? features.filter(([, key]) =>
            compareFeature(key, first, second, category) === "right"
        ).length
        : 0;

    let verdict = "";

    if (compared) {
        if (leftWins > rightWins) {
            verdict = first.name + " leads in more selected categories.";
        } else if (rightWins > leftWins) {
            verdict = second.name + " leads in more selected categories.";
        } else {
            verdict = "Both laptops are balanced across these features.";
        }
    }

    // Dropdown options
    function laptopOptions() {
        return [
            h("option", {
                key: "placeholder",
                value: "",
                disabled: true
            }, "Choose the laptop you wish to compare"),

            ...available.map(laptop =>
                h("option", {
                    key: laptop.id,
                    value: laptop.id
                }, laptop.name)
            )
        ];
    }


    // Dynamically generate comparison rows
    function comparisonRows() {
        return features.map(([label, key]) => {

            const result = compareFeature(
                key, first, second, category
            );

            return h("tr", { key: key },

                h("td", { className: "feature" }, label),

                h("td", {
                    className: result === "left" ? "better" : "equal"
                }, formatValue(key, first[key])),

                h("td", {
                    className: result === "right" ? "better" : "equal"
                }, formatValue(key, second[key]))
            );
        });
    }

    return h("main", { className: "page" },

        // Header
        h("header", { className: "topbar" },
            h("div", { className: "brand" },
                "Lap",
                h("span", null, "Compare"),
                "."
            ),
            h("div", { className: "tag" },
                "Choose clearly. Compare confidently."
            )
        ),

        // Hero section
        h("section", { className: "hero" },
            h("div", { className: "eyebrow" },
                "Laptop finder · Comparison tool"
            ),
            h("h1", null,
                "Find the right laptop for your needs."
            ),
            h("p", null,
                "Choose a category, select two models and compare their specifications side by side."
            )
        ),

        // Selection panel
        h("section", { className: "panel" },

            h("p", { className: "section-label" },
                "1. Choose your laptop category"
            ),

            h("div", { className: "category-tabs" },

                h("button", {
                    type: "button",
                    className: category === "work" ? "tab active" : "tab",
                    onClick: () => changeCategory("work")
                }, "Work / Business"),

                h("button", {
                    type: "button",
                    className: category === "gaming" ? "tab active" : "tab",
                    onClick: () => changeCategory("gaming")
                }, "Gaming")
            ),

            h("form", { onSubmit: handleCompare },

                h("p", { className: "section-label" },
                    "2. Select two laptops to compare"
                ),

                h("div", { className: "select-grid" },

                    h("div", { className: "field" },
                        h("label", { htmlFor: "laptop-one" }, "Laptop 01"),

                        h("select", {
                            id: "laptop-one",
                            value: firstId,
                            onChange: event => {
                                setFirstId(event.target.value);
                                setCompared(false);
                            }
                        }, laptopOptions())
                    ),

                    h("div", { className: "field" },
                        h("label", { htmlFor: "laptop-two" }, "Laptop 02"),

                        h("select", {
                            id: "laptop-two",
                            value: secondId,
                            onChange: event => {
                                setSecondId(event.target.value);
                                setCompared(false);
                            }
                        }, laptopOptions())
                    )
                ),
                // Buttons
                h("div", { className: "actions" },

                    h("button", {
                        className: "primary",
                        type: "submit"
                    }, "Compare laptops"),

                    h("button", {
                        className: "secondary",
                        type: "button",
                        onClick: swapLaptops
                    }, "Swap"),

                    h("button", {
                        className: "secondary",
                        type: "button",
                        onClick: resetComparison
                    }, "Reset")
                ),

                h("p", { className: "hint" },
                    "Specifications and prices are sample project data."
                )
            )
        ),
        message
    ? h("p", {
        className: "error-message",
        role: "alert"
    }, message)
    : null,

        // Results section
        h("section", { className: "result" },

            h("div", { className: "result-head" },

                h("div", null,
                    h("h2", null, "Comparison result"),

                    h("p", null,
                        compared
                            ? "Highlighted cells indicate the stronger value for that feature."
                            : "Select two laptops and click Compare laptops to see the results."
                    )
                ),

                compared
                    ? h("div", { className: "verdict" },
                        leftWins + " : " + rightWins + " category lead"
                    )
                    : null
            ),

            // Table or default message
            compared && first && second
                ? h("div", { className: "table-wrap" },

                    h("table", null,

                        h("thead", null,
                            h("tr", null,
                                h("th", null, "Feature"),
                                h("th", null, first.name),
                                h("th", null, second.name)
                            )
                        ),

                        h("tbody", null, ...comparisonRows())
                    )
                )

                : h("div", { className: "empty" },
                    "Choose two laptops from the dropdown menus, then click Compare laptops. Your comparison will appear here."
                ),

            // Summary
            compared
                ? h("div", {
                    className: "result-card",
                    style: { marginTop: "14px" }
                },
                    h("strong", null, "Quick comparison summary"),
                    h("p", {
                        style: {
                            color: "var(--muted)",
                            fontSize: "13px",
                            lineHeight: "1.6"
                        }
                    }, verdict)
                )
                : null
        ),

        // Footer
        h("footer", { className: "footer" },
            "LAPCOMPARE · HTML · CSS · JAVASCRIPT · REACT"
        )
    );
}

// Render application
const root = ReactDOM.createRoot(
    document.getElementById("root")
);

root.render(h(App));
