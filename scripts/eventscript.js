const bodyPartDetails = {
    head: {
        title: "The Brain",
        description: "The brain is the control center of the body, responsible for processing information and coordinating actions.",
        facts: ["The brain is the control center of the body", "It processes information from the senses", "It coordinates movement and behavior"]
    },
    chest: {
        title: "The Heart and Lungs",
        description: "The heart pumps blood throughout the body, while the lungs facilitate breathing.",
        facts: ["The heart is a muscular organ that pumps blood", "The lungs are responsible for gas exchange", "They work together to maintain oxygen levels in the body"]
    },
    abdomen: {
        title: "The Digestive System",
        description: "The digestive system breaks down food and absorbs nutrients.",
        facts: ["The stomach acid helps break down food", "The intestines absorb nutrients from digested food", "The liver processes nutrients and detoxifies the body"]
    }
};

const layerToggle = document.getElementById("layerToggle");
const layerMenu = document.getElementById("layerMenu");

document.querySelectorAll(".body-marker").forEach((marker) => {
    marker.addEventListener("click", () => {
        const details = bodyPartDetails[marker.dataset.part];
        document.getElementById("bodypart_Title").textContent = details.title;
        document.getElementById("bodypart_Description").textContent = details.description;
        document.getElementById("bodypart_Facts").replaceChildren(
            ...details.facts.map((fact) => {
                const item = document.createElement("li");
                item.textContent = fact;
                return item;
            })
        );
    });
});

layerToggle.addEventListener("click", () => {
    const isExpanded = layerToggle.getAttribute("aria-expanded") === "true";
    layerToggle.setAttribute("aria-expanded", String(!isExpanded));
    layerMenu.hidden = isExpanded;
});

document.addEventListener("click", (event) => {
    if (!event.target.closest(".layer-control")) {
        layerMenu.hidden = true;
        layerToggle.setAttribute("aria-expanded", "false");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        layerMenu.hidden = true;
        layerToggle.setAttribute("aria-expanded", "false");
    }
});