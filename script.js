const outfitCollections = [
    {
        title: "Avatar Idea 1: Cyberpunk",
        items: [
            { name: "Neon Visor", link: "https://www.roblox.com/catalog/..." },
            { name: "Cyber Armor", link: "https://www.roblox.com/catalog/..." },
            { name: "Digital Cape", link: "https://www.roblox.com/catalog/..." }
        ]
    },
    {
        title: "Avatar Idea 2: Preppy",
        items: [
            { name: "Pastel Beanie", link: "https://www.roblox.com/catalog/..." },
            { name: "White Polo", link: "https://www.roblox.com/catalog/..." },
            { name: "Tennis Shoes", link: "https://www.roblox.com/catalog/..." }
        ]
    },
    {
        title: "Avatar Idea 3: Warrior",
        items: [
            { name: "Steel Helm", link: "https://www.roblox.com/catalog/..." },
            { name: "Heavy Pauldrons", link: "https://www.roblox.com/catalog/..." },
            { name: "Blade of Light", link: "https://www.roblox.com/catalog/..." }
        ]
    }
];

const mainContainer = document.getElementById('collections-container');

outfitCollections.forEach(collection => {
    // 1. Create the Section Title
    const title = document.createElement('h2');
    title.innerText = collection.title;
    mainContainer.appendChild(title);

    // 2. Create the Grid for this specific collection
    const grid = document.createElement('div');
    grid.className = 'grid-container';

    // 3. Create the square cards
    collection.items.forEach(item => {
        const card = document.createElement('a');
        card.href = item.link;
        card.target = "_blank";
        card.className = 'item-card';

        card.innerHTML = `
            <div class="item-name">${item.name}</div>
            <div class="view-text">Click to View</div>
        `;

        grid.appendChild(card);
    });

    mainContainer.appendChild(grid);
});