import "./RobloxProject.css";
import useRevealAnimation from "../../hooks/useRevealAnimation.js";
import ThemeToggle from "../ThemeToggle.jsx";
import heroImage from "./RobloxImages/Group 25.png";
import boatsInGame from "./RobloxImages/Screenshot_2026-05-05_at_2.41.04_PM 1.png";
import boatPrototype from "./RobloxImages/unfinishedBoat 1.png";
import sailingShip from "./RobloxImages/blenderCherry 1.png";
import boatHull from "./RobloxImages/image 4.png";
import whale from "./RobloxImages/WHALE 1.png";
import bigMouth from "./RobloxImages/bigmonster 1.png";
import monsterSide from "./RobloxImages/unfinishedMonster 3.png";
import monsterFront from "./RobloxImages/unfinishedMonster2 1.png";
import startingIsland from "./RobloxImages/Screenshot 2026-09-15 205208 1.png";
import waterfallApproach from "./RobloxImages/Screenshot 2026-09-15 204838 1.png";
import waterfallCloseUp from "./RobloxImages/Screenshot 2026-09-15 204846 1.png";
import waterfallDistance from "./RobloxImages/Screenshot 2026-09-15 204831 1.png";
import turbulentNight from "./RobloxImages/Screenshot_2026-03-12_at_1.52.53_PM 1.png";
import turbulentDay from "./RobloxImages/foggyWater 1.png";
import arcticCloseUp from "./RobloxImages/01-arctic-boat-close-up.png";
import arcticOverview from "./RobloxImages/02-arctic-ocean-overview.png";
import arcticCanyon from "./RobloxImages/06-arctic-ice-canyon.png";
import swampNight from "./RobloxImages/03-swamp-at-night.png";
import swampSunlight from "./RobloxImages/04-swamp-sunlight.png";
import swampOverview from "./RobloxImages/05-swamp-boat-overview.png";

const galleries = [
    {
        id: "boats", title: "BOAT MODELS", category: "DESIGN / DEVELOPMENT",
        description: "After years of developing on Roblox, this became my most ambitious game project.\n                            It began as a backup idea after a different game my friends and I were building fell through.\n                            With only about a month of summer left, we pivoted to what we thought would be a simpler concept: a roguelike endless-boating game.\n                            Players would sail across an infinite ocean and encounter procedurally generated islands along the way.",
        stacked: false,
        images: [
        { src: boatsInGame, caption: "BOATS / IN GAME", alt: "A collection of boat models docked beside the starting island", width: 334, height: 257 },
        { src: boatPrototype, caption: "BOAT / WORK IN PROGRESS", alt: "Unfinished boat model with two hulls and a wooden deck", width: 357, height: 244 },
        { src: sailingShip, caption: "SAILING SHIP / BLENDER MODEL", alt: "Sailing ship model in Blender alongside illustrated references", width: 718, height: 296 },
        { src: boatHull, caption: "BOAT / HULL BLOCKOUT", alt: "Early untextured boat hull model in Blender", width: 386, height: 340 }
        ]
    },
    {
        id: "creatures", title: "CREATURE MODELS", category: "DESIGN / DEVELOPMENT",
        description: "As development continued, we realized the game wasn’t as fun as we had expected. We kept adding features to make it more engaging, but each addition pushed the finish line further away, and eventually the team stepped away from the project.\n                            After taking a break to focus on school, I returned with even more ambition. Reassembling the team was difficult, and as a 3D modeller I knew I couldn’t carry every part of the project alone. We managed to release a few more updates before progress slowed again.\n                            This time, I kept going independently. I taught myself UI design, Blender animation, and more programming so I could continue building the game. Because I already had programming experience but was new to Lua, I also used ChatGPT to accelerate parts of the development process while I learned. I reviewed the generated code, tested it repeatedly, and worked to understand the logic behind it rather than simply dropping it into the project.\n                            Eventually, other priorities took over. The game is now at a point where most of its major systems are complete and mainly need polishing. I hope to return to it someday, and I’m proud of how much I learned by pushing the project as far as I did.",
        stacked: false,
        images: [
        { src: whale, caption: "WHALE / SIDE VIEW", alt: "Dark blue whale model shown from the side", width: 347, height: 185 },
        { src: bigMouth, caption: "BIG MOUTH / COLOUR STUDY", alt: "Coloured creature model with horns and an oversized toothed mouth", width: 343, height: 229 },
        { src: monsterSide, caption: "MONSTER / SIDE VIEW", alt: "Untextured monster model showing its open jaws from the side", width: 384, height: 276 },
        { src: monsterFront, caption: "MONSTER / FRONT VIEW", alt: "Untextured monster model with open jaws viewed from the front", width: 284, height: 255 }
        ]
    },
    {
        id: "starting-island", title: "STARTING ISLAND", category: "WORLD / ISLANDS",
        stacked: false,
        images: [
        { src: startingIsland, caption: "STARTING ISLAND / NIGHT", alt: "Starting island at night with a lighthouse, village, and docks", width: 491, height: 242 }
        ]
    },
    {
        id: "waterfall-island", title: "WATERFALL ISLAND", category: "WORLD / ISLANDS",
        stacked: false,
        images: [
        { src: waterfallApproach, caption: "WATERFALL ISLAND / APPROACH", alt: "Boat approaching the tall stone arch of Waterfall Island", width: 571, height: 242 },
        { src: waterfallCloseUp, caption: "WATERFALL ISLAND / CLOSE UP", alt: "Closer view of Waterfall Island and the boat in the foreground", width: 1102, height: 446 },
        { src: waterfallDistance, caption: "OPEN OCEAN", alt: "Distant island silhouettes across the open ocean", width: 383, height: 159 }
        ]
    },
    {
        id: "turbulent-water", title: "TURBULENT WATER", category: "BIOME / IN GAME",
        stacked: true,
        images: [
        { src: turbulentNight, caption: "TURBULENT WATER / NIGHT", alt: "Moonlit rocky coastline surrounded by fog and jagged formations", width: 1087, height: 467 },
        { src: turbulentDay, caption: "TURBULENT WATER / OPEN WATER", alt: "Boat navigating misty water between jagged rock formations", width: 1163, height: 485 }
        ]
    },
    {
        id: "arctic", title: "ARCTIC", category: "BIOME / IN GAME",
        stacked: false,
        images: [
        { src: arcticCloseUp, caption: "ARCTIC / CLOSE UP", alt: "Boat surrounded by snow and icebergs in the arctic ocean", width: 1342, height: 580 },
        { src: arcticOverview, caption: "ARCTIC / OPEN WATER", alt: "Elevated view of the boat navigating between icebergs", width: 1361, height: 591 },
        { src: arcticCanyon, caption: "ARCTIC / ICE CANYON", alt: "Boat sailing through a narrow passage between tall ice formations", width: 1355, height: 596 }
        ]
    },
    {
        id: "swamp", title: "SWAMP", category: "BIOME / IN GAME",
        stacked: false,
        images: [
        { src: swampNight, caption: "SWAMP / NIGHT", alt: "Boat passing through a moonlit swamp surrounded by trees and reeds", width: 1350, height: 580 },
        { src: swampSunlight, caption: "SWAMP / SUNLIGHT", alt: "Sunlight filtering through swamp trees and reeds onto the water", width: 1326, height: 569 },
        { src: swampOverview, caption: "SWAMP / OPEN WATER", alt: "Boat exploring a misty swamp with lily pads and fallen logs", width: 1338, height: 574 }
        ]
    }
];

function RobloxProject({ goBack, darkMode = true, setDarkMode }) {
    const scope = useRevealAnimation();

    return (
        <section className={darkMode ? "roblox-project dark-mode" : "roblox-project light-mode"} ref={scope}>
            {setDarkMode && <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />}
            <button className="roblox-back-button" onClick={goBack}>BACK</button>

            <div className="roblox-hero reveal">
                <img src={heroImage} alt="Roblox game" />
                <h1>ROBLOX GAME</h1>
            </div>

            <div className="roblox-content">
                {galleries.map(({ id, title, category, description, stacked, images }) => (
                    <section className="roblox-gallery-section" data-gallery={id} aria-labelledby={id + "-title"} key={id}>
                        <header className="roblox-environments-heading reveal">
                            <p>{category}</p>
                            <h2 id={id + "-title"}>{title}</h2>
                        </header>
                        {description && (
                            <div className="roblox-description reveal"><p>{description}</p></div>
                        )}
                        <div className={stacked ? "roblox-screenshot-grid roblox-screenshot-grid-stacked" : "roblox-screenshot-grid"}>
                            {images.map(({ src, caption, alt, width, height }) => (
                                <figure className="roblox-screenshot reveal" key={src}>
                                    <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
                                    <figcaption>{caption}</figcaption>
                                </figure>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </section>
    );
}

export default RobloxProject;
