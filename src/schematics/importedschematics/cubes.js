export function constructSpecialSeedDefinition(data) {
    return {
        idx: data.idx ?? [],
        multi: data.multi ?? 1,
        name: data.name ?? ""
    };
}
// \n        "authorNames": \[((.|\n)+?)\](,?)
export function constructCubeDefinition(data) {
    return {
        author: data.author ?? "Unknown Author",
        name: data.name ?? "Cube Name",
        description: data.description ?? "Cube Description",
        elements: data.elements ?? [],
        rarity: data.rarity ?? "common",
        price: data.price ?? 1,
        quarkPrice: data.quarkPrice ?? 0,
        properName: data.properName ?? false,
        specialSeeds: data.specialSeeds ?? [],
        seededIcon: data.seededIcon ?? false,
        excludedFromCompletion: data.excludedFromCompletion ?? false
    };
}
const characterCollectionCubePrice = 850;
const characterCollectionPrimaryRarity = "common";
const characterCollectionSecondaryRarity = "rare";
const cubicSmallQuarkValue = 4;
const ultMatQuarkValue = 146;
const ultMatRarity = "exotic";
const infusionExoticQuarkPrice = 1000;
const halloweenCubePrice = 500_000;
export const cubeSchema = {
    "unrealgreen": constructCubeDefinition({
        author: "The Gods",
        name: "Unreal Green Cube",
        description: "It's... the most perfect green cube in existence... the beauty is truly staggering... It's the quintessential cube of the first generation.",
        elements: [
            "Plastic",
            "Plastic",
            "Shiny",
            "Shiny"
        ],
        rarity: "unreal",
        excludedFromCompletion: true,
        price: 4_544_965_851,
        quarkPrice: 66278
    }),
    "plaguecapsule": constructCubeDefinition({
        author: "Aspect?",
        name: "Plague Capsule Cube",
        description: "Twist lid for epidemic.",
        elements: [
            "Heavy",
            "Poisonous",
            "Poisonous",
            "Organic"
        ],
        rarity: "unreal",
        excludedFromCompletion: true,
        price: 4_313_256_153,
        quarkPrice: 56479,
        properName: true
    }),
    "sublime": constructCubeDefinition({
        author: "The Gods",
        name: "Sublime Cube",
        properName: true,
        description: "Changing Forms...",
        elements: [
            "Hot",
            "Cold",
            "Heavy"
        ],
        rarity: "unreal",
        excludedFromCompletion: true,
        price: 4_303_648_272,
        quarkPrice: 69072
    }),
    "glacial": constructCubeDefinition({
        author: "AspectQuote",
        name: "Glacial Cube",
        description: "Moving ever so slowly...",
        elements: [
            "Cold",
            "Cold",
            "Heavy",
            "Heavy"
        ],
        rarity: "unreal",
        excludedFromCompletion: true,
        price: 4_241_041_022,
        quarkPrice: 63119
    }),
    "oddmush": constructCubeDefinition({
        author: "AspectQuote",
        name: "Odd Mushroom Cube",
        description: "Woah... Weird.",
        elements: [
            "Edible",
            "Poisonous",
            "Poisonous",
            "Poisonous"
        ],
        rarity: "unreal",
        excludedFromCompletion: true,
        price: 4_328_411_275,
        quarkPrice: 60238
    }),
    "weirdearth": constructCubeDefinition({
        author: "AspectQuote",
        name: "Weird Earth",
        description: "An odd bisection of the earth's crust with an RGB effect going on.",
        elements: [
            "Hot",
            "Cold",
            "Magnetic",
            "Organic"
        ],
        rarity: "gold",
        price: 2038822,
        quarkPrice: 547
    }),
    "truerelic": constructCubeDefinition({
        author: "AspectQuote",
        name: "True Relic",
        properName: true,
        description: "Quite dense for a small cube, The True Relic is a very odd cube with philosopher's stone-like properties.",
        elements: [
            "Heavy",
            "Shiny"
        ],
        rarity: "gold",
        price: 1775023,
        quarkPrice: 501
    }),
    "brimstone": constructCubeDefinition({
        author: "AspectQuote",
        name: "Brimstone Cube",
        description: "From the fiery depths of hell, this cube has returned. Branded with the symbol of brimstone, this cube will never cool off.",
        elements: [
            "Hot",
            "Glass"
        ],
        rarity: "gold",
        price: 2461722,
        quarkPrice: 468
    }),
    "ruby": constructCubeDefinition({
        author: "AspectQuote",
        name: "Ruby Cube",
        description: "It's a special cube made entirely of ruby with special symbols engraved onto all of its faces.",
        elements: [
            "Shiny",
            "Hard",
            "Pure"
        ],
        rarity: "gold",
        price: 2093727,
        quarkPrice: 442
    }),
    "kyanite": constructCubeDefinition({
        author: "AspectQuote",
        name: "Kyanite Cube",
        description: "A mineral well known for being both a source of power and a great light source, kyanite is very sought-after.",
        elements: [
            "Light-Emitting",
            "Shiny",
            "Hard",
            "Pure"
        ],
        rarity: "cubic",
        price: 149020,
        quarkPrice: cubicSmallQuarkValue
    }),
    "illuminati": constructCubeDefinition({
        author: "AspectQuote",
        name: "Illuminati Cube",
        description: "Always Watching You... ALWAYS",
        elements: [
            "Electronic",
            "Shiny"
        ],
        rarity: "gold",
        price: 2172502,
        quarkPrice: 652
    }),
    "eventhorizon": constructCubeDefinition({
        author: "Arachnix",
        name: "Event Horizon",
        description: "You can feel an inescapable force pulling you in.",
        elements: [
            "Heavy",
            "Hot"
        ],
        rarity: "gold",
        price: 2623495,
        quarkPrice: 247
    }),
    "impossible": constructCubeDefinition({
        author: "AspectQuote",
        name: "Impossible Cube",
        properName: true,
        description: "Impossible! This isn't a cube!",
        elements: [
            "Shiny",
            "Magnetic"
        ],
        rarity: "gold",
        price: 2072964,
        quarkPrice: 820
    }),
    "rgb": constructCubeDefinition({
        author: "AspectQuote",
        name: "RGB Cube",
        description: "Man that hurts my eyes.",
        elements: [
            "Light-Emitting",
            "Pure"
        ],
        rarity: "gold",
        price: 1915720,
        quarkPrice: 499
    }),
    "octacube": constructCubeDefinition({
        author: "AspectQuote",
        name: "Octacube",
        properName: true,
        description: "8 Cubes in one place!?! HOW!",
        elements: [
            "Plastic",
            "Haunted",
            "Shiny"
        ],
        rarity: "gold",
        price: 2126125,
        quarkPrice: 593
    }),
    "aspects": constructCubeDefinition({
        author: "Aspect, duh",
        name: "Aspect's Cube",
        description: "Aspect's Cube, one of the first cubes from cube collector classic.",
        elements: [
            "Heavy",
            "Cold",
            "Magnetic"
        ],
        rarity: "cubic",
        price: 173422
    }),
    "crust": constructCubeDefinition({
        author: "AspectQuote",
        name: "Crust Cube",
        description: "A piece of lava that seems to be frozen in time; a very odd piece.",
        elements: [
            "Hot",
            "Hard"
        ],
        rarity: "cubic",
        price: 151022
    }),
    "binary": constructCubeDefinition({
        author: "AspectQuote",
        name: "Binary Cube",
        description: "This cube is mostly transparent, and there are little 1's and 0's floating around inside of it.",
        elements: [
            "Light-Emitting"
        ],
        rarity: "cubic",
        price: 110324,
        quarkPrice: cubicSmallQuarkValue
    }),
    "mutes": constructCubeDefinition({
        author: "MUTE",
        name: "Mute's Cube",
        description: "Mute's Cube. One of the first black items from Cube Collector Classic, it is very rare and sought after.",
        elements: [
            "Glass",
            "Electronic",
            "Hard"
        ],
        rarity: "cubic",
        price: 123023
    }),
    "plastique": constructCubeDefinition({
        author: "AspectQuote",
        name: "Plastique Cube",
        description: "A cube that has been stylized to look like circuitry on a motherboard. It is quite light, and there are several exposed wires.",
        elements: [
            "Plastic",
            "Electronic",
            "Light"
        ],
        rarity: "cubic",
        price: 140230
    }),
    "buddy": constructCubeDefinition({
        author: "AspectQuote",
        name: "Buddy Cube",
        description: "Just as advertised: He talks to you!",
        elements: [
            "Haunted",
            "Fabric"
        ],
        rarity: "cubic",
        price: 123840,
        quarkPrice: cubicSmallQuarkValue
    }),
    "cubeonastick": constructCubeDefinition({
        author: "Epitaxia",
        name: "Cube-On-A-Stick",
        description: "Mbggmbnmnmgnmhn Cumbe on a stimk",
        elements: [
            "Edible",
            "Plastic",
            "Fresh"
        ],
        rarity: "cubic",
        price: 120843
    }),
    "cake": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cake Cube",
        description: "An infinitely regenerating cake. It could solve world hunger if there wasn't a total monopoly on it.",
        elements: [
            "Haunted",
            "Edible"
        ],
        rarity: "cubic",
        price: 106428
    }),
    "adamantium": constructCubeDefinition({
        author: "AspectQuote",
        name: "Adamantium Cube",
        description: "A legendary metal known for being comically durable and extremely dense.",
        elements: [
            "Shiny",
            "Magnetic"
        ],
        rarity: "cubic",
        price: 143246,
        quarkPrice: cubicSmallQuarkValue
    }),
    "delusional": constructCubeDefinition({
        author: "AspectQuote",
        name: "Delusional Cube",
        description: "It keeps talking about blowing up synapses and making the world vanish...",
        elements: [
            "Haunted",
            "Organic",
            "Fabric"
        ],
        rarity: "cubic",
        price: 138256
    }),
    "durasteel": constructCubeDefinition({
        author: "AspectQuote",
        name: "Durasteel Cube",
        description: "It's a super hard and rare metal... why it's wasted on a cube? I'm not sure.",
        elements: [
            "Magnetic",
            "Shiny",
            "Dull"
        ],
        rarity: "cubic",
        price: 125615
    }),
    "neonoir": constructCubeDefinition({
        author: "AspectQuote",
        name: "Neo-Noir Cube",
        description: "It comes from a different future.",
        elements: [
            "Magnetic",
            "Light-Emitting",
            "Heavy"
        ],
        rarity: "cubic",
        price: 156520
    }),
    "psychedelic": constructCubeDefinition({
        author: "AspectQuote",
        name: "Color Wheel Cube",
        description: "It's the color wheel, but it looks more like tie-dye because their saturation and vibrance isn't equal.",
        elements: [
            "Light-Emitting",
            "Painted"
        ],
        rarity: "cubic",
        price: 141727
    }),
    "deathly": constructCubeDefinition({
        author: "AspectQuote",
        name: "Deathly Cube",
        description: "It hates that it's not symmetrical.",
        elements: [
            "Haunted",
            "Pure"
        ],
        rarity: "cubic",
        price: 119856
    }),
    "cardboardbox": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cardboard Box Cube",
        description: "It's a cardboard box... I wonder what could be inside?",
        elements: [
            "Glass",
            "Shiny",
            "Heavy"
        ],
        rarity: "cubic",
        price: 115872
    }),
    "fade": constructCubeDefinition({
        author: "AspectQuote",
        name: "Anodized Cube",
        description: "A metal cube that has been anodized to have a neon color fade.",
        elements: [
            "Magnetic",
            "Shiny"
        ],
        rarity: "cubic",
        price: 149735,
        quarkPrice: cubicSmallQuarkValue
    }),
    "synthesizing": constructCubeDefinition({
        author: "AspectQuote",
        name: "Synthesizing Cube",
        description: "It keeps making random beeps like it's creating something.",
        elements: [
            "Makes-Noise",
            "Heavy",
            "Magnetic"
        ],
        rarity: "cubic",
        price: 150373
    }),
    "shimmering": constructCubeDefinition({
        author: "AspectQuote",
        name: "Shimmering Cube",
        description: "It's shining and shimmering so much...",
        elements: [
            "Shiny",
            "Light-Emitting"
        ],
        rarity: "cubic",
        price: 174472
    }),
    "working": constructCubeDefinition({
        author: "AspectQuote",
        name: "Working Cube",
        description: "It's at work!(!)",
        elements: [
            "Organic",
            "Wet",
            "Dull"
        ],
        rarity: "cubic",
        price: 148225,
        quarkPrice: cubicSmallQuarkValue
    }),
    "polyphemus": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube of Polyphemus",
        description: "It abounds in songs and legend.",
        elements: [
            "Wet",
            "Ancient",
            "Organic",
            "Makes-Noise"
        ],
        rarity: "cubic",
        price: 140092
    }),
    "cautionary": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cautionary Cube",
        description: "It's the scene of a crime! DO NOT ENTER",
        elements: [
            "Plastic",
            "Shiny"
        ],
        rarity: "cubic",
        price: 164803
    }),
    "cubeswarm": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube Swarm",
        description: "A swarm of 3 green cubes. It is extremely rare to see them group up as a pack like this... imagine if there were even more!",
        elements: [
            "Haunted",
            "Plastic"
        ],
        rarity: "cubic",
        price: 187375
    }),
    "teensy": constructCubeDefinition({
        author: "AspectQuote",
        name: "Teensy Cube",
        description: "It's quite possibly the smallest cube in existence!",
        elements: [
            "Plastic",
            "Shiny",
            "Light"
        ],
        rarity: "cubic",
        price: 168342,
        quarkPrice: cubicSmallQuarkValue
    }),
    "banded": constructCubeDefinition({
        author: "AspectQuote",
        name: "Banded Cube",
        description: "An ornate white cube made of china with a fancy pattern wrapping around it.",
        elements: [
            "Glass",
            "Shiny"
        ],
        rarity: "cubic",
        price: 196429
    }),
    "older": constructCubeDefinition({
        author: "AspectQuote",
        name: "Older Cube",
        description: "Not many cubes live to be this old!",
        elements: [
            "Ancient",
            "Shiny"
        ],
        rarity: "cubic",
        price: 187072,
        quarkPrice: cubicSmallQuarkValue
    }),
    "infernos": constructCubeDefinition({
        author: "Inferno, edited by Aspect",
        name: "Inferno's Cube",
        description: "Hot Hot! Don't touch it!",
        elements: [
            "Hot",
            "Glass"
        ],
        rarity: "cubic",
        price: 151274
    }),
    "therelic": constructCubeDefinition({
        author: "AspectQuote",
        name: "Relic",
        properName: true,
        description: "An odd cube found in gramps' attic, it is a fragment of a meteorite.",
        elements: [
            "Magnetic",
            "Shiny",
            "Dull"
        ],
        rarity: "relic",
        price: 12199
    }),
    "neon": constructCubeDefinition({
        author: "AspectQuote",
        name: "Neon Cube",
        description: "A completely self-contained neon lighting fixture. It's still very bright despite not being plugged in.",
        elements: [
            "Light-Emitting",
            "Glass",
            "Light"
        ],
        rarity: "relic",
        price: 15460
    }),
    "tv": constructCubeDefinition({
        author: "AspectQuote",
        name: "TV Cube",
        description: "It's a tiny, fully functional TV! Sadly it doesn't come with a tiny, fully functional remote for operation.",
        elements: [
            "Electronic",
            "Magnetic"
        ],
        rarity: "relic",
        price: 16032
    }),
    "dice": constructCubeDefinition({
        author: "AspectQuote",
        name: "Dice Cube",
        description: "It's just a normal D6, but it's made from ivory, and has perfect balance on all sides.",
        elements: [
            "Shiny"
        ],
        rarity: "relic",
        price: 18703
    }),
    "chicken": constructCubeDefinition({
        author: "AspectQuote",
        name: "Chicken Cube",
        description: "Look at the lil' chicken!",
        elements: [
            "Organic"
        ],
        rarity: "relic",
        price: 17592
    }),
    "sushi": constructCubeDefinition({
        author: "AspectQuote",
        name: "Sushi Cube",
        description: "It's a single roll of sushi... that's kind of odd with its cube shape.",
        elements: [
            "Edible",
            "Fresh"
        ],
        rarity: "relic",
        price: 12967
    }),
    "planarsilk": constructCubeDefinition({
        author: "AspectQuote",
        name: "Planar Silk",
        description: "A special fabric with special teleportational properties, even sometimes blinking in and out of dimensions.",
        elements: [
            "Fabric"
        ],
        rarity: "relic",
        price: 18203
    }),
    "earth": constructCubeDefinition({
        author: "AspectQuote",
        name: "Earth Cube",
        description: "A Cube that looks like the entire earth! Pretty realistic too, I'd say.",
        elements: [
            "Wet",
            "Magnetic",
            "Heavy"
        ],
        rarity: "relic",
        price: 18777
    }),
    "purplenebula": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Nebula Cube",
        description: "Another cube from Cube Collector Classic, the purple nebula cube shows off great glasswork with deep color.",
        elements: [
            "Glass",
            "Shiny",
            "Pure"
        ],
        rarity: "relic",
        price: 14269
    }),
    "rednebula": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Nebula Cube",
        description: "A red nebula, with special glass and marbling.",
        elements: [
            "Glass",
            "Shiny",
            "Pure"
        ],
        rarity: "relic",
        price: 13845
    }),
    "bluenebula": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Nebula Cube",
        description: "Almost like a crystal ball, you can see into space with this cube!",
        elements: [
            "Glass",
            "Shiny",
            "Pure"
        ],
        rarity: "relic",
        price: 12957
    }),
    "gluttony": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube of Gluttony",
        description: "It won't stop wailing about its sins.",
        elements: [
            "Organic",
            "Makes-Noise",
            "Haunted"
        ],
        rarity: "relic",
        price: 11712
    }),
    "orichalcum": constructCubeDefinition({
        author: "AspectQuote",
        name: "Orichalcum Cube",
        description: "A very special metal that is said to be the base metal of atlantis.",
        elements: [
            "Shiny",
            "Wet"
        ],
        rarity: "relic",
        price: 14246
    }),
    "cat": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cat Cube",
        description: "It's a little cat in the shape of a cube! Where are its legs... this seems like a big evolutionary disadvantage.",
        elements: [
            "Organic",
            "Makes-Noise"
        ],
        rarity: "relic",
        price: 15753
    }),
    "blooming": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blooming Cube",
        description: "Its still growing. The flowers may smell nice, but they are extremely poisonous.",
        elements: [
            "Organic",
            "Poisonous"
        ],
        rarity: "relic",
        price: 14393
    }),
    "configurum": constructCubeDefinition({
        author: "AspectQuote",
        name: "Configurum",
        properName: true,
        description: "It's the configurum, better known as a 'Menger Sponge'. It can infinitely absorb air, so there is always a small wind going into it.",
        elements: [
            "Heavy",
            "Cold"
        ],
        rarity: "relic",
        price: 16972
    }),
    "bluebutton": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Button Cube",
        description: "It's a metal base with a blue button on top. Pressing it makes a weird vibrating noise.",
        elements: [
            "Makes-Noise",
            "Magnetic",
            "Electronic",
            "Plastic"
        ],
        rarity: "relic",
        price: 12842
    }),
    "redbutton": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Button Cube",
        description: "It's a metal base with a red button on top. Pressing it makes it heat up.",
        elements: [
            "Hot",
            "Magnetic",
            "Electronic",
            "Plastic"
        ],
        rarity: "relic",
        price: 11271
    }),
    "greenbutton": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Button Cube",
        description: "It's a metal base with a green button on top. Nothing happens when you press it.",
        elements: [
            "Makes-Noise",
            "Magnetic",
            "Electronic",
            "Plastic"
        ],
        rarity: "relic",
        price: 10342
    }),
    "meaty": constructCubeDefinition({
        author: "AspectQuote",
        name: "Meaty Cube",
        description: "It's a T-Bone steak in the shape of a cube.",
        elements: [
            "Organic",
            "Edible",
            "Fresh"
        ],
        rarity: "relic",
        price: 14273
    }),
    "ultrahd": constructCubeDefinition({
        author: "AspectQuote",
        name: "Ultra HD Cube",
        description: "Well... that's a little fourth-wall breaking, now isn't it?",
        elements: [
            "Plastic",
            "Shiny"
        ],
        rarity: "relic",
        price: 14291
    }),
    "hay": constructCubeDefinition({
        author: "AspectQuote",
        name: "Hay Cube",
        description: "Good thing you won't have to find a needle in it.",
        elements: [
            "Organic",
            "Light"
        ],
        rarity: "relic",
        price: 16681
    }),
    "omnis": constructCubeDefinition({
        author: "Omni",
        name: "Omni's Cube",
        description: "Didn't expect that, did ya!?",
        elements: [
            "Plastic",
            "Ancient"
        ],
        rarity: "relic",
        price: 10127
    }),
    "gilded": constructCubeDefinition({
        author: "AspectQuote",
        name: "Gilded Cube",
        description: "It's a fancy marble cube with its edges all fancy with gold!",
        elements: [
            "Stony",
            "Shiny"
        ],
        rarity: "relic",
        price: 15774
    }),
    "distorted": constructCubeDefinition({
        author: "AspectQuote",
        name: "Distorted Cube",
        description: "It's a green cube but it keeps changing shape...",
        elements: [
            "Plastic",
            "Heavy"
        ],
        rarity: "relic",
        price: 13957
    }),
    "foursided": constructCubeDefinition({
        author: "AspectQuote",
        name: "Four-Sided Cube",
        description: "It's a cube with four sides. What was once thought impossible is now possible!",
        elements: [
            "Plastic",
            "Shiny"
        ],
        rarity: "relic",
        price: 14002
    }),
    "broken": constructCubeDefinition({
        author: "AspectQuote",
        name: "Edgeless Cube",
        description: "It's a cube with no edges or vertices! What a weird world we live in!",
        elements: [
            "Plastic",
            "Shiny"
        ],
        rarity: "relic",
        price: 13823
    }),
    "upsidedown": constructCubeDefinition({
        author: "AspectQuote",
        name: "Upside-Down Cube",
        description: "It's upside down. No matter which angle you view it from, its orientation never changes.",
        elements: [
            "Plastic",
            "Shiny"
        ],
        rarity: "relic",
        price: 13978
    }),
    "tabby": constructCubeDefinition({
        author: "AspectQuote",
        name: "Tabby Cube",
        description: "It's a cat but also a cube, but also way cuter than a cat cube.",
        elements: [
            "Organic",
            "Makes-Noise"
        ],
        rarity: "relic",
        price: 13782
    }),
    "melting": constructCubeDefinition({
        author: "AspectQuote",
        name: "Melting Cube",
        description: "It keeps looking directly at you. It sounds kinda gross.",
        elements: [
            "Haunted",
            "Organic",
            "Makes-Noise"
        ],
        rarity: "relic",
        price: 13927
    }),
    "supreme": constructCubeDefinition({
        author: "AspectQuote",
        name: "Overpriced Cube",
        description: "The red and white make this cube unnecessarily expensive. Seriously. There's no reason! It's so boring!",
        elements: [
            "Fabric",
            "Shiny"
        ],
        rarity: "relic",
        price: 12549
    }),
    "missing": constructCubeDefinition({
        author: "AspectQuote",
        name: "Missing Cube",
        description: "Error 404: Cube Not Found",
        elements: [
            "Heavy",
            "Hard"
        ],
        rarity: "relic",
        price: 14136
    }),
    "deductory": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube of Deduction",
        description: "It has a sharp wit and is constantly looking for a new case to crack.",
        elements: [
            "Haunted",
            "Makes-Noise"
        ],
        rarity: "relic",
        price: 14328
    }),
    "popcorn": constructCubeDefinition({
        author: "Sdoma",
        name: "Popcorn Cube",
        description: "It's a bucket of popcorn in cube form!",
        elements: [
            "Edible",
            "Fresh"
        ],
        rarity: "relic",
        price: 11283
    }),
    "creepy": constructCubeDefinition({
        author: "AspectQuote",
        name: "Staring Cube",
        description: "It wont stop staring at you with a really wide grin...",
        elements: [
            "Haunted",
            "Heavy"
        ],
        rarity: "relic",
        price: 13572
    }),
    "feathered": constructCubeDefinition({
        author: "AspectQuote",
        name: "Chromatic Cube (Pattern 1)",
        description: "It's an amalgamation of lots of tiny gemstones into one cube. (Pattern 1)",
        elements: [
            "Shiny",
            "Stony"
        ],
        rarity: "relic",
        price: 14928
    }),
    "feathered2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Chromatic Cube (Pattern 2)",
        description: "It's an amalgamation of lots of tiny gemstones into one cube. (Pattern 2)",
        elements: [
            "Shiny",
            "Stony"
        ],
        rarity: "relic",
        price: 14968
    }),
    "feathered3": constructCubeDefinition({
        author: "AspectQuote",
        name: "Chromatic Cube (Pattern 3)",
        description: "It's an amalgamation of lots of tiny gemstones into one cube. (Pattern 3)",
        elements: [
            "Shiny",
            "Stony"
        ],
        rarity: "relic",
        price: 14888
    }),
    "opal1": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cerulean Opal Cube",
        description: "Opal gems are known for their impressive range of colors.",
        elements: [
            "Shiny",
            "Hard"
        ],
        rarity: "relic",
        price: 13982
    }),
    "opal2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Oceanic Opal Cube",
        description: "Opal gems are known for their impressive range of colors.",
        elements: [
            "Shiny",
            "Hard"
        ],
        rarity: "relic",
        price: 13982
    }),
    "shoji1": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Shoji Cube",
        description: "It's a wooden cube with a colored pattern on it.",
        elements: [
            "Organic",
            "Painted",
            "Light"
        ],
        rarity: "relic",
        price: 13729
    }),
    "shoji2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Shoji Cube",
        description: "It's a wooden cube with a colored pattern on it.",
        elements: [
            "Organic",
            "Painted",
            "Light"
        ],
        rarity: "relic",
        price: 13729
    }),
    "shoji3": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Shoji Cube",
        description: "It's a wooden cube with a colored pattern on it.",
        elements: [
            "Organic",
            "Painted",
            "Light"
        ],
        rarity: "relic",
        price: 13729
    }),
    "shoji4": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Shoji Cube",
        description: "It's a wooden cube with a colored pattern on it.",
        elements: [
            "Organic",
            "Light"
        ],
        rarity: "relic",
        price: 13729
    }),
    "terminal": constructCubeDefinition({
        author: "AspectQuote",
        name: "Terminal Cube",
        description: "If only you could type into it...",
        elements: [
            "Electronic",
            "Heavy"
        ],
        rarity: "relic",
        price: 14201
    }),
    "clover": constructCubeDefinition({
        author: "AspectQuote",
        name: "Clover Cube",
        description: "It's got a bunch of little shamrocks inside!",
        elements: [
            "Organic",
            "Wet",
            "Fresh"
        ],
        rarity: "relic",
        price: 12928
    }),
    "autumn": constructCubeDefinition({
        author: "AspectQuote",
        name: "Autumn Cube",
        description: "It's got a bunch of brown and red leaves inside!",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "relic",
        price: 12592
    }),
    "oldfashionedtv": constructCubeDefinition({
        author: "AspectQuote",
        name: "Old Fashioned TV Cube",
        description: "It's an old TV, it can't find anything other than static.",
        elements: [
            "Electronic",
            "Glass"
        ],
        rarity: "relic",
        price: 14263
    }),
    "dog": constructCubeDefinition({
        author: "Parallaxx",
        name: "Dog Cube",
        description: "It's a lil' dawgie!",
        elements: [
            "Organic",
            "Makes-Noise"
        ],
        rarity: "relic",
        price: 13962
    }),
    "dog2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Dog Cube",
        description: "It's another lil' dawgie!",
        elements: [
            "Organic",
            "Makes-Noise"
        ],
        rarity: "relic",
        price: 13962
    }),
    "tp": constructCubeDefinition({
        author: "blak",
        name: "TP Cube",
        description: "Finally. You can tear off an even square every time.",
        elements: [
            "Haunted",
            "Fresh"
        ],
        rarity: "relic",
        price: 14192
    }),
    "apple": constructCubeDefinition({
        author: "AspectQuote",
        name: "Apple Cube",
        description: "It's an apple in the shape of a cube! GMOs are ruining society!",
        elements: [
            "Organic",
            "Edible",
            "Fresh"
        ],
        rarity: "relic",
        price: 13873
    }),
    "bear": constructCubeDefinition({
        author: "AspectQuote",
        name: "Bear Cube",
        description: "It's a lil bear!",
        elements: [
            "Organic",
            "Makes-Noise"
        ],
        rarity: "relic",
        price: 14321
    }),
    "copper": constructCubeDefinition({
        author: "AspectQuote",
        name: "Copper Cube",
        description: "A 3cm cubed copper cube. A little heavy, if not completely impractical.",
        elements: [
            "Heavy",
            "Magnetic",
            "Hard"
        ],
        rarity: "legendary",
        price: 1578
    }),
    "emerald": constructCubeDefinition({
        author: "AspectQuote",
        name: "Emerald Cube",
        description: "This cube is actually just a cuboid emerald. It was expertly cut, with special deisgns on all faces of the cube.",
        elements: [
            "Shiny",
            "Pure"
        ],
        rarity: "legendary",
        price: 1228
    }),
    "gold": constructCubeDefinition({
        author: "AspectQuote",
        name: "Gold Cube",
        description: "This is actually pure gold. Though it's not enough to carry extreme value, it's purity is cause for rarity.",
        elements: [
            "Shiny",
            "Heavy",
            "Hard"
        ],
        rarity: "legendary",
        price: 2132
    }),
    "invisible": constructCubeDefinition({
        author: "AspectQuote",
        name: "Invisible Cube",
        description: "It's there, just trust me.",
        elements: [
            "Glass",
            "Light"
        ],
        rarity: "legendary",
        price: 1970
    }),
    "minty": constructCubeDefinition({
        author: "AspectQuote",
        name: "Minty Cube",
        description: "A small cardboard box with nothing inside. It smells extremely strongly of mint.",
        elements: [
            "Edible",
            "Fresh"
        ],
        rarity: "legendary",
        price: 1731
    }),
    "purplegalaxy": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Galaxy Cube",
        description: "This is a plastic cube with plastic bits inside that look like space.",
        elements: [
            "Glass",
            "Pure"
        ],
        rarity: "legendary",
        price: 1360
    }),
    "pinkgalaxy": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Galaxy Cube",
        description: "A cube that has expert glasswork on the inside to look like a pink galaxy.",
        elements: [
            "Glass",
            "Pure"
        ],
        rarity: "legendary",
        price: 1742
    }),
    "redgalaxy": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Galaxy Cube",
        description: "It's painted to look like a galaxy, but the cube feels pretty hot.",
        elements: [
            "Glass",
            "Hot",
            "Pure"
        ],
        rarity: "legendary",
        price: 1702
    }),
    "bakedpotato": constructCubeDefinition({
        author: "AspectQuote",
        name: "Baked Potato Cube",
        description: "MmmmMMmmm bamked pomtato",
        elements: [
            "Organic",
            "Edible"
        ],
        rarity: "legendary",
        price: 1204
    }),
    "yellowgalaxycube": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Galaxy Cube",
        description: "A glass cube with bits inside that look like space.",
        elements: [
            "Glass",
            "Pure"
        ],
        rarity: "legendary",
        price: 1283
    }),
    "flamesteel": constructCubeDefinition({
        author: "AspectQuote",
        name: "Flamesteel Cube",
        description: "Much lighter than normal steel, this special metal can retain heat for a very, very long time!",
        elements: [
            "Hot",
            "Magnetic"
        ],
        rarity: "legendary",
        price: 1562
    }),
    "bluegalaxy": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Galaxy Cube",
        description: "A cube with specialized glasswork inside. It seems to be fairly cool almost all the time.",
        elements: [
            "Glass",
            "Cold",
            "Pure"
        ],
        rarity: "legendary",
        price: 2248
    }),
    "mossymetal": constructCubeDefinition({
        author: "AspectQuote",
        name: "Mossy Metal Cube",
        description: "It's an iron cube with moss growing on it!",
        elements: [
            "Organic",
            "Magnetic",
            "Dull"
        ],
        rarity: "legendary",
        price: 1907
    }),
    "rustedcube": constructCubeDefinition({
        author: "AspectQuote",
        name: "Rusted Cube",
        description: "It's a rusty iron cube, and it's still a bit damp.",
        elements: [
            "Wet",
            "Magnetic",
            "Dull"
        ],
        rarity: "legendary",
        price: 1289
    }),
    "sapphire": constructCubeDefinition({
        author: "AspectQuote",
        name: "Sapphire Cube",
        description: "A sapphire cut to look like a cube, it has special designs on all of its faces.",
        elements: [
            "Shiny"
        ],
        rarity: "legendary",
        price: 1737
    }),
    "obsidian": constructCubeDefinition({
        author: "AspectQuote",
        name: "Obsidian Cube",
        description: "Still warm to the touch, this cube was formed from a volcanic eruption.",
        elements: [
            "Hot",
            "Glass",
            "Hard",
            "Pure"
        ],
        rarity: "legendary",
        price: 1826
    }),
    "arcade": constructCubeDefinition({
        author: "AspectQuote",
        name: "Arcade Cube",
        description: "A little arcade cabinet with little arcade controls! Right now it is playing [ERROR CODE 400]. I wonder what kind of game it is.",
        elements: [
            "Electronic",
            "Magnetic"
        ],
        rarity: "legendary",
        price: 2162
    }),
    "corn": constructCubeDefinition({
        author: "AspectQuote",
        name: "Corny Cube",
        description: "It keeps trying to tell you terrible jokes.",
        elements: [
            "Organic",
            "Haunted"
        ],
        rarity: "legendary",
        price: 2280
    }),
    "olive": constructCubeDefinition({
        author: "AspectQuote",
        name: "Olive Cube",
        description: "It's an olive, with oil on it.",
        elements: [
            "Slimy",
            "Edible"
        ],
        rarity: "legendary",
        price: 2126
    }),
    "valentines": constructCubeDefinition({
        author: "AspectQuote",
        name: "Valentine's Cube",
        description: "It tries to whisper sweet nothings into your ear.",
        elements: [
            "Haunted",
            "Makes-Noise"
        ],
        rarity: "legendary",
        price: 2046
    }),
    "dragonglass": constructCubeDefinition({
        author: "AspectQuote",
        name: "Dragonglass Cube",
        description: "A special type of volcanized crystal that is highly resistant to extreme temperatures.",
        elements: [
            "Shiny",
            "Hot"
        ],
        rarity: "legendary",
        price: 1549
    }),
    "battery": constructCubeDefinition({
        author: "AspectQuote",
        name: "Battery Cube",
        description: "A battery, but in cube form. It doesn't fit into any battery slots so nobody knows if it has a charge.",
        elements: [
            "Magnetic",
            "Electronic"
        ],
        rarity: "legendary",
        price: 1316
    }),
    "forwardfacing": constructCubeDefinition({
        author: "AspectQuote",
        name: "Forward-Facing Cube",
        description: "Spooky.",
        elements: [
            "Plastic",
            "Shiny"
        ],
        rarity: "legendary",
        price: 1218
    }),
    "watching": constructCubeDefinition({
        author: "AspectQuote",
        name: "Watching Cube",
        description: "There are lots of tiny eyes inside this cube that seem to be following you.",
        elements: [
            "Glass",
            "Light-Emitting"
        ],
        rarity: "legendary",
        price: 1472
    }),
    "refracting": constructCubeDefinition({
        author: "AspectQuote",
        name: "Refracting Cube",
        description: "Light goes in one of the four lenses, and then it goes out the 3 others.",
        elements: [
            "Light-Emitting",
            "Magnetic"
        ],
        rarity: "legendary",
        price: 1592
    }),
    "leadbasedpaint": constructCubeDefinition({
        author: "AspectQuote",
        name: "Lead-Based Paint Cube",
        description: "It's a cube that's been painted with very old house paint. Don't ingest the flakes.",
        elements: [
            "Poisonous",
            "Heavy",
            "Painted"
        ],
        rarity: "legendary",
        price: 1408
    }),
    "brownbook": constructCubeDefinition({
        author: "AspectQuote",
        name: "Goopy Exploits IX - The Last Gloop",
        description: "It's a brown-bound book that details the adventures of a particularly slimy adventurer.",
        elements: [
            "Organic",
            "Slimy",
            "Dull"
        ],
        rarity: "legendary",
        price: 1376
    }),
    "bluebook": constructCubeDefinition({
        author: "AspectQuote",
        name: "How to Make Yourself Magnetic",
        description: "This book details some questionable methods that you can use to make yourself magnetic.",
        elements: [
            "Organic",
            "Magnetic",
            "Dull"
        ],
        rarity: "legendary",
        price: 1402
    }),
    "greenbook": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube-Shining: A Guide.",
        description: "Tired of all your cubes being dumb and not shiny? No longer! Make your cubes shiny with these simple tricks!",
        elements: [
            "Organic",
            "Shiny"
        ],
        rarity: "legendary",
        price: 1429
    }),
    "velvet": constructCubeDefinition({
        author: "AspectQuote",
        name: "Velvet Cube",
        description: "It's got that weird velvet texture and sheen... eugh.",
        elements: [
            "Shiny",
            "Plastic"
        ],
        rarity: "legendary",
        price: 1598
    }),
    "crimson": constructCubeDefinition({
        author: "AspectQuote",
        name: "Crimson Cube",
        description: "It has been painted with special paint that resists wear.",
        elements: [
            "Heavy",
            "Painted"
        ],
        rarity: "legendary",
        price: 1729
    }),
    "pandoras": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pandora's Cube",
        description: "It's been painted with acrylic that can take a beating.",
        elements: [
            "Heavy",
            "Shiny",
            "Painted"
        ],
        rarity: "legendary",
        price: 1672
    }),
    "meteorite": constructCubeDefinition({
        author: "AspectQuote",
        name: "Meteorite Cube",
        description: "It's a rock... from spaaaaaaace!",
        elements: [
            "Stony",
            "Magnetic",
            "Pure"
        ],
        rarity: "legendary",
        price: 1512
    }),
    "horus1": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube of Horus",
        description: "Horus' left eye represents healing and the moon.",
        elements: [
            "Shiny",
            "Stony"
        ],
        rarity: "legendary",
        price: 1482
    }),
    "horus2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube of Horus",
        description: "Horus' right eye represents power and the morning star.",
        elements: [
            "Shiny",
            "Stony"
        ],
        rarity: "legendary",
        price: 1483
    }),
    "splatter1": constructCubeDefinition({
        author: "AspectQuote",
        name: "Splatter Cube",
        description: "It's a cube that's had paint thrown at it! It looks pretty cool, I think. (Pattern 1)",
        elements: [
            "Wet",
            "Painted"
        ],
        rarity: "legendary",
        price: 1398
    }),
    "splatter2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Splatter Cube",
        description: "It's a cube that's had paint thrown at it! It looks pretty cool, I think. (Pattern 2)",
        elements: [
            "Wet",
            "Painted"
        ],
        rarity: "legendary",
        price: 1398
    }),
    "splatter3": constructCubeDefinition({
        author: "AspectQuote",
        name: "Splatter Cube",
        description: "It's a cube that's had paint thrown at it! It looks pretty cool, I think. (Pattern 3)",
        elements: [
            "Wet",
            "Painted"
        ],
        rarity: "legendary",
        price: 1398
    }),
    "arizona": constructCubeDefinition({
        author: "Sdoma",
        name: "Tea Cube",
        description: "It's a hollow metal cube, there's liquid sloshing around inside.",
        elements: [
            "Magnetic",
            "Wet",
            "Painted"
        ],
        rarity: "legendary",
        price: 1323
    }),
    "dusk": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube of Dusk",
        description: "It's got a neat design of a tree next to a sunset background.",
        elements: [
            "Glass",
            "Painted"
        ],
        rarity: "legendary",
        price: 1372
    }),
    "retro": constructCubeDefinition({
        author: "AspectQuote",
        name: "Retro Cube",
        description: "It's got a bunch of fancy lines and colors all over it!",
        elements: [
            "Glass",
            "Shiny"
        ],
        rarity: "legendary",
        price: 1462
    }),
    "neglected": constructCubeDefinition({
        author: "AspectQuote",
        name: "Neglected Cube",
        description: "It's a collection of spirits that have been neglected for thousands of years.",
        elements: [
            "Haunted",
            "Glass"
        ],
        rarity: "legendary",
        price: 1274
    }),
    "worshipped": constructCubeDefinition({
        author: "AspectQuote",
        name: "Worshipped Cube",
        description: "It's a collection of spirits that have been worshipped for thousands of years.",
        elements: [
            "Haunted",
            "Glass"
        ],
        rarity: "legendary",
        price: 1369
    }),
    "shunned": constructCubeDefinition({
        author: "AspectQuote",
        name: "Shunned Cube",
        description: "It's a collection of spirits that have been shunned for thousands of years.",
        elements: [
            "Haunted",
            "Glass"
        ],
        rarity: "legendary",
        price: 1582
    }),
    "log": constructCubeDefinition({
        author: "AspectQuote",
        name: "Log Cube",
        description: "...where was this chopped down from?",
        elements: [
            "Heavy",
            "Organic"
        ],
        rarity: "legendary",
        price: 1792
    }),
    "mosaica": constructCubeDefinition({
        author: "AspectQuote",
        name: "Mosaica Cube",
        description: "An intricately painted cube, its pattern stays the same no matter what perspective you look at it from.",
        elements: [
            "Glass",
            "Painted"
        ],
        rarity: "epic",
        price: 244
    }),
    "boom": constructCubeDefinition({
        author: "AspectQuote",
        name: "Boom Cube",
        description: "This cube looks inconspicuous, but there is a warning on the bottom explaining that if you expose it to physical trauma, it will explode!",
        elements: [
            "Electronic",
            "Plastic"
        ],
        rarity: "epic",
        price: 270
    }),
    "holey": constructCubeDefinition({
        author: "AspectQuote",
        name: "Holey Cube",
        description: "Forgive the terrible pun-name, this cube is actually quite delicious; it is highly sought-after in many countries with cheese shortages.",
        elements: [
            "Edible",
            "Organic"
        ],
        rarity: "epic",
        price: 332
    }),
    "pillar": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pillar Cube",
        description: "It's a marble cube, chiseled to look like a pillar! You can hear a little music come out of it every now and again.",
        elements: [
            "Stony",
            "Makes-Noise",
            "Hard"
        ],
        rarity: "epic",
        price: 299
    }),
    "redeye": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Eye Cube",
        description: "It's kind of gross how they made this into an eye, it feels slimy, too.",
        elements: [
            "Glass",
            "Painted"
        ],
        rarity: "epic",
        price: 265
    }),
    "aquarius": constructCubeDefinition({
        author: "AspectQuote",
        name: "Aquarius Cube",
        description: "An astrological sign representing water, Aquarius is the symbol of compassion, humanitarianism, and progression.",
        elements: [
            "Wet"
        ],
        rarity: "epic",
        price: 250
    }),
    "aries": constructCubeDefinition({
        author: "AspectQuote",
        name: "Aries Cube",
        description: "An astrological sign representing a ram, Aries is the symbol of courage, confidence, and enthusiasm.",
        elements: [
            "Glass"
        ],
        rarity: "epic",
        price: 439
    }),
    "cancer": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cancer Cube",
        description: "An astrological sign representing a crab, Cancer is the symbol of persuasiveness, loyalty, and tenacity.",
        elements: [
            "Glass"
        ],
        rarity: "epic",
        price: 451
    }),
    "capricorn": constructCubeDefinition({
        author: "AspectQuote",
        name: "Capricorn Cube",
        description: "An astrological sign representing a goat, Capricorn is the symbol of responsibility, discipline, and self-control.",
        elements: [
            "Glass"
        ],
        rarity: "epic",
        price: 442
    }),
    "gemini": constructCubeDefinition({
        author: "AspectQuote",
        name: "Gemini Cube",
        description: "An astrological sign representing twins, Gemini is the symbol of affection, curiousity, adaptability.",
        elements: [
            "Glass"
        ],
        rarity: "epic",
        price: 422
    }),
    "pisces": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pisces Cube",
        description: "An astrological sign representing fish, Pisces is the symbol of compassion, art, and intuitive-ness.",
        elements: [
            "Glass"
        ],
        rarity: "epic",
        price: 250
    }),
    "sagittarius": constructCubeDefinition({
        author: "AspectQuote",
        name: "Sagittarius Cube",
        description: "An astrological sign representing an arrow, Sagittarius is the symbol of generosity, idealism, and humor.",
        elements: [
            "Glass"
        ],
        rarity: "epic",
        price: 250
    }),
    "scorpio": constructCubeDefinition({
        author: "AspectQuote",
        name: "Scorpio Cube",
        description: "An astrological sign representing a scorpion, Scorpio is the symbol of resourcefulness, bravery, and passion.",
        elements: [
            "Glass"
        ],
        rarity: "epic",
        price: 250
    }),
    "taurus": constructCubeDefinition({
        author: "AspectQuote",
        name: "Taurus Cube",
        description: "An astrological sign representing a bull, Taurus is the symbol of devotion, responsibility, and stability.",
        elements: [
            "Glass"
        ],
        rarity: "epic",
        price: 250
    }),
    "virgo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Virgo Cube",
        description: "An astrological sign representing a virgin (you), Virgo is the symbol of analysis, kindness, and hardworkers.",
        elements: [
            "Glass"
        ],
        rarity: "epic",
        price: 250
    }),
    "demonsteel": constructCubeDefinition({
        author: "AspectQuote",
        name: "Demonsteel Cube",
        description: "Much tougher than normal steel, this is an uncommon alloy in the natural world.",
        elements: [
            "Heavy",
            "Hard"
        ],
        rarity: "epic",
        price: 272
    }),
    "aliengrass": constructCubeDefinition({
        author: "AspectQuote",
        name: "Alien Grass Cube",
        description: "Some weird grass from another planet. Not super important since we already know extraterrestrial life already exists.",
        elements: [
            "Organic",
            "Painted"
        ],
        rarity: "epic",
        price: 226
    }),
    "brick": constructCubeDefinition({
        author: "AspectQuote",
        name: "Brick Cube",
        description: "It's a cube built from several bricks; there's even mortar holding it together!",
        elements: [
            "Stony",
            "Dull"
        ],
        rarity: "epic",
        price: 211
    }),
    "cinderblock": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cinderblock Cube",
        description: "It's a cube built from several cinderblocks; there's even a little mortar holding it together!",
        elements: [
            "Stony",
            "Dull"
        ],
        rarity: "epic",
        price: 209
    }),
    "ice": constructCubeDefinition({
        author: "AspectQuote",
        name: "Ice Cube",
        description: "It's an ice cube that doesn't melt, but isn't cold enough to be practically useful outside of refridgeration implements.",
        elements: [
            "Cold",
            "Edible",
            "Pure",
            "Fresh"
        ],
        rarity: "epic",
        price: 221
    }),
    "pinkice": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Ice Cube",
        description: "It's an ice cube that doesn't melt, and has the psychoactive property of making those around it happier!",
        elements: [
            "Cold",
            "Edible",
            "Fresh"
        ],
        rarity: "epic",
        price: 246
    }),
    "redice": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Ice Cube",
        description: "It's an ice cube that doesn't melt... why does it smell like blood?",
        elements: [
            "Cold",
            "Organic",
            "Fresh"
        ],
        rarity: "epic",
        price: 231
    }),
    "greenice": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Ice Cube",
        description: "It's an ice cube that doesn't melt, is often used as fertilizer in farms.",
        elements: [
            "Cold",
            "Organic"
        ],
        rarity: "epic",
        price: 259
    }),
    "ducky": constructCubeDefinition({
        author: "AspectQuote",
        name: "Ducky Cube",
        description: "Look at the little rubber duckies!",
        elements: [
            "Wet",
            "Bouncy"
        ],
        rarity: "epic",
        price: 259
    }),
    "gasoline": constructCubeDefinition({
        author: "AspectQuote",
        name: "Petroleum Cube",
        description: "It's a cube that looks like a jerrycan (or jerrycube) there's not a lot of gas inside but it still reeks.",
        elements: [
            "Plastic",
            "Poisonous",
            "Dull"
        ],
        rarity: "epic",
        price: 261
    }),
    "dreamy": constructCubeDefinition({
        author: "ShibaTheWithered",
        name: "Dreamy Cube",
        description: "It won't show you it's true face.",
        elements: [
            "Plastic",
            "Makes-Noise"
        ],
        rarity: "epic",
        price: 238
    }),
    "redmarble": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Marble Cube",
        description: "It's a colored marble cube! Pretty cool, right?",
        elements: [
            "Stony",
            "Hot",
            "Hard"
        ],
        rarity: "epic",
        price: 255
    }),
    "greenmarble": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Marble Cube",
        description: "It's a colored marble cube! Pretty cool, right?",
        elements: [
            "Stony",
            "Poisonous",
            "Hard"
        ],
        rarity: "epic",
        price: 256
    }),
    "bluemarble": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Marble Cube",
        description: "It's a colored marble cube! Pretty cool, right?",
        elements: [
            "Stony",
            "Wet",
            "Hard"
        ],
        rarity: "epic",
        price: 257
    }),
    "yellowmarble": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Marble Cube",
        description: "It's a colored marble cube! Pretty cool, right?",
        elements: [
            "Stony",
            "Shiny"
        ],
        rarity: "epic",
        price: 258
    }),
    "sdomas": constructCubeDefinition({
        author: "Sdoma",
        name: "Sdoma's Cube",
        description: "It's sdomas cube. (You can tell what it represents)",
        elements: [
            "Shiny",
            "Magnetic"
        ],
        rarity: "epic",
        price: 255
    }),
    "parallaxxs": constructCubeDefinition({
        author: "Sdoma and Parallaxx",
        name: "Parallaxx's Cube",
        description: "(rich)",
        elements: [
            "Shiny",
            "Ancient"
        ],
        rarity: "epic",
        price: 254
    }),
    "vaporwave": constructCubeDefinition({
        author: "AspectQuote",
        name: "Vaporwave Cube",
        description: "It keeps making weird, faint electronic music.",
        elements: [
            "Makes-Noise",
            "Light-Emitting"
        ],
        rarity: "epic",
        price: 281
    }),
    "firegem": constructCubeDefinition({
        author: "AspectQuote",
        name: "Fire Gem Cube",
        description: "Despite looking impressive, it feels like one of those souvenir gems you'd get at a tourist attraction!",
        elements: [
            "Hot",
            "Shiny",
            "Hard"
        ],
        rarity: "epic",
        price: 242
    }),
    "oceano": constructCubeDefinition({
        author: "AspectQuote",
        name: "Oceano",
        description: "It looks pretty cool? Too bad it doesn't have pattern 923.",
        elements: [
            "Shiny",
            "Plastic",
            "Hard"
        ],
        rarity: "epic",
        price: 261
    }),
    "garter": constructCubeDefinition({
        author: "AspectQuote",
        name: "Focused Cube",
        description: "It's got a bad attitude and a thirst for blood!",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "epic",
        price: 276
    }),
    "aerogel": constructCubeDefinition({
        author: "AspectQuote",
        name: "Aerogel Cube",
        description: "It's ridiculously light and very brittle.",
        elements: [
            "Shiny",
            "Pure"
        ],
        rarity: "epic",
        price: 269
    }),
    "magatsu": constructCubeDefinition({
        author: "AspectQuote",
        name: "Magatsu Cube",
        description: "It represents chaos and calamity.",
        elements: [
            "Makes-Noise",
            "Pure"
        ],
        rarity: "epic",
        price: 274
    }),
    "honey": constructCubeDefinition({
        author: "AspectQuote",
        name: "Honey Cube",
        description: "Sickly Sweet...",
        elements: [
            "Edible",
            "Organic"
        ],
        rarity: "epic",
        price: 269
    }),
    "greengrass": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Grass Cube",
        description: "You may be wondering, 'why is it called the *Green* Grass Cube?' well, it's because grass isn't only green!",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "rare",
        price: 58
    }),
    "hologram": constructCubeDefinition({
        author: "AspectQuote",
        name: "Hologram Cube",
        description: "It's an intangible cube, and still quite bright. A magnet will attract this cube, so you can move it around that way.",
        elements: [
            "Magnetic",
            "Light-Emitting",
            "Light"
        ],
        rarity: "rare",
        price: 129
    }),
    "iron": constructCubeDefinition({
        author: "AspectQuote",
        name: "Iron Cube",
        description: "It's a small cube made entirely of iron. I'm not really sure why this exists, but it does...",
        elements: [
            "Heavy",
            "Magnetic",
            "Hard"
        ],
        rarity: "rare",
        price: 51
    }),
    "pinktarget": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Target Cube",
        description: "A cube that looks like a pink bullseye. When you press on the center of one of the faces, it makes the whole room smell like apples.",
        elements: [
            "Fabric"
        ],
        rarity: "rare",
        price: 55
    }),
    "purpletarget": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Target Cube",
        description: "This cube looks like a purple bullseye. When you press down on the center of it, it starts vibrating.",
        elements: [
            "Fabric",
            "Electronic"
        ],
        rarity: "rare",
        price: 82
    }),
    "redtarget": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Target Cube",
        description: "It's a cube that looks like a red bullseye. When you press on the middle of any of the faces, nothing happens.",
        elements: [
            "Fabric",
            "Painted"
        ],
        rarity: "rare",
        price: 95
    }),
    "yelloweye": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Eye Cube",
        description: "Gross...",
        elements: [
            "Glass",
            "Painted"
        ],
        rarity: "rare",
        price: 92
    }),
    "burrito": constructCubeDefinition({
        author: "AspectQuote",
        name: "Burrito Cube",
        description: "What could be inside this burrito?! Cheese? Ham? ANOTHER BURRITO?",
        elements: [
            "Edible",
            "Organic"
        ],
        rarity: "rare",
        price: 87
    }),
    "steel": constructCubeDefinition({
        author: "AspectQuote",
        name: "Steel Cube",
        description: "It's a steel beam that has been cut to fit into a cubic area.",
        elements: [
            "Magnetic",
            "Heavy"
        ],
        rarity: "rare",
        price: 90
    }),
    "pancake": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pancake Cube",
        description: "It's a cube that is also a pancake! It smells pretty tasty!",
        elements: [
            "Edible",
            "Light"
        ],
        rarity: "rare",
        price: 79
    }),
    "barrel": constructCubeDefinition({
        author: "AspectQuote",
        name: "Barrel Cube",
        description: "It's a lil' barrel!",
        elements: [
            "Organic"
        ],
        rarity: "rare",
        price: 99
    }),
    "anime": constructCubeDefinition({
        author: "AspectQuote",
        name: "Anime 'Cube'",
        description: "M E N A C I N G",
        elements: [
            "Shiny",
            "Light"
        ],
        rarity: "rare",
        price: 102
    }),
    "maze": constructCubeDefinition({
        author: "AspectQuote",
        name: "Maze Cube",
        description: "An inexplicably complex maze covers this cube.",
        elements: [
            "Cold",
            "Dull",
            "Pure"
        ],
        rarity: "rare",
        price: 88
    }),
    "glass": constructCubeDefinition({
        author: "AspectQuote",
        name: "Glass Cube",
        description: "A cube of glass. What more is there to say?",
        elements: [
            "Glass",
            "Pure"
        ],
        rarity: "rare",
        price: 79
    }),
    "greencrystal": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Crystal Cube",
        description: "A green uncut crystal, it's kinda shiny",
        elements: [
            "Stony",
            "Shiny",
            "Hard"
        ],
        rarity: "rare",
        price: 88
    }),
    "bluecrystal": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Crystal Cube",
        description: "A blue uncut crystal, it's magnetic somehow",
        elements: [
            "Stony",
            "Magnetic",
            "Hard"
        ],
        rarity: "rare",
        price: 91
    }),
    "pinkcrystal": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Crystal Cube",
        description: "A pink uncut crystal, it's super light",
        elements: [
            "Stony",
            "Hard"
        ],
        rarity: "rare",
        price: 76
    }),
    "redcrystal": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Crystal Cube",
        description: "A red uncut crystal, it's really warm.",
        elements: [
            "Stony",
            "Hot",
            "Hard"
        ],
        rarity: "rare",
        price: 91
    }),
    "rock": constructCubeDefinition({
        author: "AspectQuote",
        name: "Rocky Cube",
        description: "It's a rock that kind of looks like a cube",
        elements: [
            "Stony",
            "Hard"
        ],
        rarity: "rare",
        price: 84
    }),
    "ghostly": constructCubeDefinition({
        author: "AspectQuote",
        name: "Ghostly Cube",
        description: "It's spooky.",
        elements: [
            "Haunted",
            "Plastic"
        ],
        rarity: "rare",
        price: 92
    }),
    "aquarium": constructCubeDefinition({
        author: "AspectQuote",
        name: "Aquarium Cube",
        description: "It's a tiny, little fish aquarium. The fishies do be kinda swimming doe",
        elements: [
            "Wet",
            "Organic",
            "Glass"
        ],
        rarity: "rare",
        price: 108
    }),
    "pinkblock": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Block Cube",
        description: "It's a plaything... it smells awful.",
        elements: [
            "Plastic",
            "Heavy"
        ],
        rarity: "rare",
        price: 104
    }),
    "blueblock": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Block Cube",
        description: "It's a plaything... it smells awful.",
        elements: [
            "Plastic",
            "Heavy"
        ],
        rarity: "rare",
        price: 102
    }),
    "redblock": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Block Cube",
        description: "It's a plaything... it smells awful.",
        elements: [
            "Plastic",
            "Heavy"
        ],
        rarity: "rare",
        price: 103
    }),
    "reallybig": constructCubeDefinition({
        author: "AspectQuote",
        name: "Really Big Cube",
        description: "So big it can't fit into it's own portrait!",
        elements: [
            "Heavy",
            "Dull"
        ],
        rarity: "rare",
        price: 111
    }),
    "sunny": constructCubeDefinition({
        author: "AspectQuote",
        name: "Sunny Cube",
        description: "It's got a little scene of rolling hills and a shining sun inside.",
        elements: [
            "Glass",
            "Painted"
        ],
        rarity: "rare",
        price: 128
    }),
    "mountainous": constructCubeDefinition({
        author: "AspectQuote",
        name: "Mountainous Cube",
        description: "It's got a little scene of a serene mountainside inside.",
        elements: [
            "Glass",
            "Painted"
        ],
        rarity: "rare",
        price: 159
    }),
    "bluefabric": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Fabric Cube",
        description: "It's a miniature cube created from soft textiles!",
        elements: [
            "Fabric",
            "Dull"
        ],
        rarity: "rare",
        price: 140
    }),
    "greenfabric": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Fabric Cube",
        description: "It's a miniature cube created from soft textiles!",
        elements: [
            "Fabric",
            "Dull"
        ],
        rarity: "rare",
        price: 136
    }),
    "pinkfabric": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Fabric Cube",
        description: "It's a miniature cube created from soft textiles!",
        elements: [
            "Fabric",
            "Dull"
        ],
        rarity: "rare",
        price: 128
    }),
    "redfabric": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Fabric Cube",
        description: "It's a miniature cube created from soft textiles!",
        elements: [
            "Fabric",
            "Dull"
        ],
        rarity: "rare",
        price: 158
    }),
    "woqas": constructCubeDefinition({
        author: "Woqa and Sdoma",
        name: "Woqa's Cube",
        description: "...",
        elements: [
            "Plastic"
        ],
        rarity: "rare",
        price: 139
    }),
    "petrified1": constructCubeDefinition({
        author: "AspectQuote",
        name: "Petrified Wood Cube",
        description: "It's some petrified wood, it comes in plenty of shades!",
        elements: [
            "Organic",
            "Ancient",
            "Dull"
        ],
        rarity: "rare",
        price: 149
    }),
    "petrified2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Petrified Wood Cube",
        description: "It's some petrified wood, it comes in plenty of shades!",
        elements: [
            "Organic",
            "Ancient",
            "Dull"
        ],
        rarity: "rare",
        price: 149
    }),
    "petrified3": constructCubeDefinition({
        author: "AspectQuote",
        name: "Petrified Wood Cube",
        description: "It's some petrified wood, it comes in plenty of shades!",
        elements: [
            "Organic",
            "Ancient",
            "Dull"
        ],
        rarity: "rare",
        price: 149
    }),
    "petrified4": constructCubeDefinition({
        author: "AspectQuote",
        name: "Petrified Wood Cube",
        description: "It's some petrified wood, it comes in plenty of shades!",
        elements: [
            "Organic",
            "Ancient",
            "Dull"
        ],
        rarity: "rare",
        price: 149
    }),
    "bluetiles": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Tiles Cube",
        description: "It's been tiled using a mosaic of rhomboids to make it look like lots of cubes!",
        elements: [
            "Shiny",
            "Glass"
        ],
        rarity: "rare",
        price: 158
    }),
    "greentiles": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Tiles Cube",
        description: "It's been tiled using a mosaic of rhomboids to make it look like lots of cubes!",
        elements: [
            "Shiny",
            "Glass"
        ],
        rarity: "rare",
        price: 158
    }),
    "pinktiles": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Tiles Cube",
        description: "It's been tiled using a mosaic of rhomboids to make it look like lots of cubes!",
        elements: [
            "Shiny",
            "Glass"
        ],
        rarity: "rare",
        price: 158
    }),
    "orange": constructCubeDefinition({
        author: "AspectQuote",
        name: "Orange Cube",
        description: "It's an orange! Weird, right?",
        elements: [
            "Edible",
            "Organic"
        ],
        rarity: "rare",
        price: 161
    }),
    "plum": constructCubeDefinition({
        author: "AspectQuote",
        name: "Plum Cube",
        description: "Moist and delicious. Froot.",
        elements: [
            "Edible",
            "Organic"
        ],
        rarity: "rare",
        price: 160
    }),
    "yellowmushroom": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Mushroom Cube",
        description: "This mushroom is a bit squishier than the others...",
        elements: [
            "Organic",
            "Edible"
        ],
        rarity: "uncommon",
        price: 29
    }),
    "redmushroom": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Mushroom Cube",
        description: "A small, red mushroom that is in the shape of a cube. It's a little squishy... weird.",
        elements: [
            "Edible"
        ],
        rarity: "uncommon",
        price: 22
    }),
    "bluemushroom": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Mushroom Cube",
        description: "A small cube that looks like a blue-capped mushroom. It's more firm than other mushrooms but is still quite smushy for a cube.",
        elements: [
            "Edible",
            "Organic"
        ],
        rarity: "uncommon",
        price: 37
    }),
    "bluetarget": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Target Cube",
        description: "A cube that looks like a blue bullseye. When you press down on one of the center dots, the cube lights up a little.",
        elements: [
            "Fabric",
            "Painted"
        ],
        rarity: "uncommon",
        price: 58
    }),
    "greenmushroom": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Mushroom Cube",
        description: "It's a green-capped mushroom. It kind of smells like vanilla.",
        elements: [
            "Edible",
            "Organic"
        ],
        rarity: "uncommon",
        price: 46
    }),
    "greentarget": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Target Cube",
        description: "It's a small green bullseye. Pressing on the center of any of the faces makes the cube loudly beep.",
        elements: [
            "Fabric",
            "Electronic"
        ],
        rarity: "uncommon",
        price: 35
    }),
    "pinkcheckered": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Checkered Cube",
        description: "It's a cube painted with pink checkers. How unsightly.",
        elements: [
            "Glass",
            "Painted"
        ],
        rarity: "uncommon",
        price: 32
    }),
    "redgrass": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Grass Cube",
        description: "Smells like blood.",
        elements: [
            "Organic",
            "Stony",
            "Painted"
        ],
        rarity: "uncommon",
        price: 29
    }),
    "bean": constructCubeDefinition({
        author: "AspectQuote",
        name: "Bean Cube",
        description: "Issa lil' bean. Please don't eat it.",
        elements: [
            "Organic",
            "Edible",
            "Light"
        ],
        rarity: "uncommon",
        price: 25
    }),
    "greengoo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Goo Cube",
        description: "It's kinda gross...",
        elements: [
            "Slimy",
            "Poisonous"
        ],
        rarity: "uncommon",
        price: 18
    }),
    "bluegoo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Goo Cube",
        description: "It's a slimy, disgusting, blue cube!",
        elements: [
            "Slimy",
            "Poisonous"
        ],
        rarity: "uncommon",
        price: 15
    }),
    "pinkgoo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Goo Cube",
        description: "Although it's super slimy, it's very magnetic, almost like a metal.",
        elements: [
            "Slimy",
            "Magnetic"
        ],
        rarity: "uncommon",
        price: 17
    }),
    "redgoo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Goo Cube",
        description: "It's warm... it feels super odd to hold in your hands.",
        elements: [
            "Slimy",
            "Hot"
        ],
        rarity: "uncommon",
        price: 16
    }),
    "pinkeye": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Eye Cube",
        description: "A cube that looks like an eye, the iris is pink; but not because it's infected or anything.",
        elements: [
            "Glass",
            "Painted"
        ],
        rarity: "uncommon",
        price: 31
    }),
    "pinkmushroom": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Mushroom Cube",
        description: "It's a highly toxic pink mushroom!",
        elements: [
            "Poisonous",
            "Organic"
        ],
        rarity: "uncommon",
        price: 39
    }),
    "purplemushroom": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Mushroom",
        description: "The purple mushroom is quite delicious if you put some hot sauce on it.",
        elements: [
            "Organic",
            "Edible"
        ],
        rarity: "uncommon",
        price: 35
    }),
    "greenwireframe": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Wireframe Cube",
        description: "It's a green cube but without the center of its faces.",
        elements: [
            "Plastic",
            "Shiny"
        ],
        rarity: "uncommon",
        price: 39
    }),
    "redwireframe": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Wireframe Cube",
        description: "It's a red cube but without the center of its faces.",
        elements: [
            "Plastic",
            "Hot"
        ],
        rarity: "uncommon",
        price: 37
    }),
    "pinkwireframe": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Wireframe Cube",
        description: "It's a pink cube but without the center of its faces.",
        elements: [
            "Plastic",
            "Fabric",
            "Light"
        ],
        rarity: "uncommon",
        price: 35
    }),
    "purplewireframe": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Wireframe Cube",
        description: "It's a purple cube but without the center of its faces.",
        elements: [
            "Plastic",
            "Light"
        ],
        rarity: "uncommon",
        price: 36
    }),
    "orangewireframe": constructCubeDefinition({
        author: "AspectQuote",
        name: "Orange Wireframe Cube",
        description: "It's an orange cube but without the center of its faces.",
        elements: [
            "Plastic",
            "Shiny",
            "Light"
        ],
        rarity: "uncommon",
        price: 38
    }),
    "bluewireframe": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Wireframe Cube",
        description: "It's a blue cube but without the center of its faces.",
        elements: [
            "Plastic",
            "Cold",
            "Light"
        ],
        rarity: "uncommon",
        price: 34
    }),
    "childsafe": constructCubeDefinition({
        author: "AspectQuote",
        name: "Child Safe Cube",
        description: "It's a blue cube with its sharp edges and political opinions covered in rubber!",
        elements: [
            "Bouncy",
            "Plastic",
            "Light"
        ],
        rarity: "uncommon",
        price: 32
    }),
    "bluejumble": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Jumble Cube",
        description: "It's a blue cube made out of recycled plastic.",
        elements: [
            "Plastic",
            "Light"
        ],
        rarity: "uncommon",
        price: 42
    }),
    "redjumble": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Jumble Cube",
        description: "It's a red cube made out of recycled plastic.",
        elements: [
            "Plastic",
            "Light"
        ],
        rarity: "uncommon",
        price: 44
    }),
    "greenjumble": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Jumble Cube",
        description: "It's a green cube made out of recycled plastic.",
        elements: [
            "Plastic",
            "Light"
        ],
        rarity: "uncommon",
        price: 43
    }),
    "pinkjumble": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Jumble Cube",
        description: "It's a pink cube made out of recycled plastic.",
        elements: [
            "Plastic",
            "Light"
        ],
        rarity: "uncommon",
        price: 45
    }),
    "landmass": constructCubeDefinition({
        author: "AspectQuote",
        name: "Landmass Cube",
        description: "Its got a cool painting of a map on it, but it still isn't dried yet...",
        elements: [
            "Wet",
            "Painted"
        ],
        rarity: "uncommon",
        price: 32
    }),
    "bluecrumbling": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Crumbling Cube",
        description: "It's a bunch of bricks all stacked together and eroded from a fine cube into this... mess.",
        elements: [
            "Stony",
            "Ancient"
        ],
        rarity: "uncommon",
        price: 30
    }),
    "greencrumbling": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Crumbling Cube",
        description: "It's a bunch of bricks all stacked together and eroded from a fine cube into this... mess.",
        elements: [
            "Stony",
            "Ancient"
        ],
        rarity: "uncommon",
        price: 31
    }),
    "yellowcrumbling": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Crumbling Cube",
        description: "It's a bunch of bricks all stacked together and eroded from a fine cube into this... mess.",
        elements: [
            "Stony",
            "Ancient"
        ],
        rarity: "uncommon",
        price: 33
    }),
    "blueflower": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Flower Cube",
        description: "It's a sweet-smelling flower, but in cube form!",
        elements: [
            "Organic",
            "Light"
        ],
        rarity: "uncommon",
        price: 33
    }),
    "pinkflower": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Flower Cube",
        description: "It's a sweet-smelling flower, but in cube form!",
        elements: [
            "Organic",
            "Light"
        ],
        rarity: "uncommon",
        price: 33
    }),
    "orangeflower": constructCubeDefinition({
        author: "AspectQuote",
        name: "Orange Flower Cube",
        description: "It's a sweet-smelling flower, but in cube form!",
        elements: [
            "Organic",
            "Light"
        ],
        rarity: "uncommon",
        price: 33
    }),
    "purpleflower": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Flower Cube",
        description: "It's a sweet-smelling flower, but in cube form!",
        elements: [
            "Organic",
            "Light"
        ],
        rarity: "uncommon",
        price: 33
    }),
    "bluepastel": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Pastel Cube",
        description: "Some colored powder, mixed with water, compressed into this cube make it a pastel cube!",
        elements: [
            "Wet",
            "Dull"
        ],
        rarity: "uncommon",
        price: 39
    }),
    "pinkpastel": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Pastel Cube",
        description: "Some colored powder, mixed with water, compressed into this cube make it a pastel cube!",
        elements: [
            "Wet",
            "Dull"
        ],
        rarity: "uncommon",
        price: 39
    }),
    "greenpastel": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Pastel Cube",
        description: "Some colored powder, mixed with water, compressed into this cube make it a pastel cube!",
        elements: [
            "Wet",
            "Dull"
        ],
        rarity: "uncommon",
        price: 39
    }),
    "redpastel": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Pastel Cube",
        description: "Some colored powder, mixed with water, compressed into this cube make it a pastel cube!",
        elements: [
            "Wet",
            "Dull"
        ],
        rarity: "uncommon",
        price: 39
    }),
    "bluepokerchip": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Poker Chip Cube",
        description: "A cube-ized poker chip! Probably not tournament legal, but the novelty is interesting!",
        elements: [
            "Shiny",
            "Heavy",
            "Painted"
        ],
        rarity: "uncommon",
        price: 43
    }),
    "redpokerchip": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Poker Chip Cube",
        description: "A cube-ized poker chip! Probably not tournament legal, but the novelty is interesting!",
        elements: [
            "Shiny",
            "Heavy",
            "Painted"
        ],
        rarity: "uncommon",
        price: 43
    }),
    "pinkpokerchip": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Poker Chip Cube",
        description: "A cube-ized poker chip! Probably not tournament legal, but the novelty is interesting!",
        elements: [
            "Shiny",
            "Heavy"
        ],
        rarity: "uncommon",
        price: 43
    }),
    "purplepokerchip": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Poker Chip Cube",
        description: "A cube-ized poker chip! Probably not tournament legal, but the novelty is interesting!",
        elements: [
            "Shiny",
            "Heavy"
        ],
        rarity: "uncommon",
        price: 43
    }),
    "pinkcamo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Camo Cube",
        description: "It's a cube that's had some 'camouflage' printed onto it!",
        elements: [
            "Plastic",
            "Painted"
        ],
        price: 13
    }),
    "redcamo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Camo Cube",
        description: "It's a cube that's had some 'camouflage' printed onto it!",
        elements: [
            "Plastic",
            "Painted"
        ],
        price: 12
    }),
    "bluecamo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Camo Cube",
        description: "It's a cube that's had some 'camouflage' printed onto it!",
        elements: [
            "Plastic",
            "Painted"
        ],
        price: 11
    }),
    "greencamo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Camo Cube",
        description: "It's a cube that's had some 'camouflage' printed onto it!",
        elements: [
            "Plastic",
            "Painted"
        ],
        price: 10
    }),
    "bluebuildingblock": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Building Block Cube",
        description: "It's a wooden cube painted with a matte blue color.",
        elements: [
            "Organic",
            "Painted",
            "Light"
        ],
        price: 11
    }),
    "redbuildingblock": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Building Block Cube",
        description: "It's a wooden cube painted with a matte red color.",
        elements: [
            "Organic",
            "Painted",
            "Light"
        ],
        price: 11
    }),
    "greenbuildingblock": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Building Block Cube",
        description: "It's a wooden cube painted with a matte green color.",
        elements: [
            "Organic",
            "Painted",
            "Light"
        ],
        price: 11
    }),
    "pinkbuildingblock": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Building Block Cube",
        description: "It's a wooden cube painted with a matte pink color.",
        elements: [
            "Organic",
            "Painted",
            "Light"
        ],
        price: 11
    }),
    "yellow": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Cube",
        description: "It's a small, plastic, yellow cube!",
        elements: [
            "Plastic",
            "Shiny",
            "Light"
        ],
        price: 25
    }),
    "white": constructCubeDefinition({
        author: "AspectQuote",
        name: "White Cube",
        description: "A pure white cube, super shiny.",
        elements: [
            "Shiny",
            "Light",
            "Pure"
        ],
        price: 29
    }),
    "black": constructCubeDefinition({
        author: "AspectQuote",
        name: "Black Cube",
        description: "A pure black cube, super shiny.",
        elements: [
            "Shiny",
            "Light",
            "Pure"
        ],
        price: 29
    }),
    "red": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Cube",
        description: "It's a red plastic cube. It seems like it is made from that weird rubber-type thing you'd find on the joysticks of controllers.",
        elements: [
            "Plastic",
            "Bouncy",
            "Light"
        ],
        price: 10
    }),
    "blackcheckered": constructCubeDefinition({
        author: "AspectQuote",
        name: "Checkered Cube",
        description: "This cube has been painted with black and white checkers.",
        elements: [
            "Glass",
            "Painted"
        ],
        price: 22
    }),
    "blue": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Cube",
        description: "Yep... it's a blue cube.",
        elements: [
            "Plastic",
            "Light"
        ],
        price: 17
    }),
    "green": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Cube",
        description: "It's looking rather succulent today.",
        elements: [
            "Plastic",
            "Shiny",
            "Light",
            "Pure"
        ],
        price: 16
    }),
    "purple": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Cube",
        description: "A purple plastic cube. There is nothing interesting about this. At all.",
        elements: [
            "Plastic",
            "Light"
        ],
        price: 17
    }),
    "saltine": constructCubeDefinition({
        author: "AspectQuote",
        name: "Saltine Cube",
        description: "It's one hunk of saltine crackers. Just looking at it makes your mouth dry.",
        elements: [
            "Edible",
            "Dull"
        ],
        price: 9
    }),
    "bluestriped": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Striped Cube",
        description: "It's a small cube painted to look like it has blue stripes!",
        elements: [
            "Plastic",
            "Painted"
        ],
        price: 13
    }),
    "greenstriped": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Striped Cube",
        description: "It's a cheap cube with green paint on it.",
        elements: [
            "Plastic",
            "Painted"
        ],
        price: 19
    }),
    "pink": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Cube",
        description: "A cheap plastic cube that smells faintly of strawberries.",
        elements: [
            "Plastic",
            "Light"
        ],
        price: 21
    }),
    "pinkstriped": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Striped Cube",
        description: "It's a pink cube that is striped... cool!",
        elements: [
            "Plastic",
            "Painted"
        ],
        price: 15
    }),
    "purplestriped": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Striped Cube",
        description: "Yep... it's definitely got purple stripes.",
        elements: [
            "Plastic",
            "Painted"
        ],
        price: 12
    }),
    "redstriped": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Striped Cube",
        description: "It's a cube that has red stripes",
        elements: [
            "Plastic",
            "Painted"
        ],
        price: 18
    }),
    "whitegoo": constructCubeDefinition({
        author: "AspectQuote",
        name: "White Goo Cube",
        description: "( ͡° ͜ʖ ͡°)",
        elements: [
            "Slimy"
        ],
        price: 19
    }),
    "yellowstriped": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Striped Cube",
        description: "Y e l l o w S t r i p e d C u b e",
        elements: [
            "Plastic",
            "Painted"
        ],
        price: 17
    }),
    "greenpill": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Pill Cube",
        description: "It's a cyanide pill.",
        elements: [
            "Poisonous",
            "Light"
        ],
        price: 15
    }),
    "redpill": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Pill Cube",
        description: "It's very hot, you probably shouldn't eat this pill.",
        elements: [
            "Hot",
            "Light"
        ],
        price: 15
    }),
    "bluepill": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Pill Cube",
        description: "Take this, and everything will go back to the way it was, and you will not remember this.",
        elements: [
            "Plastic",
            "Light"
        ],
        price: 15
    }),
    "purplepill": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Pill Cube",
        description: "It smells strongly of essential oils.",
        elements: [
            "Organic",
            "Light"
        ],
        price: 15
    }),
    "yellowpill": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Pill Cube",
        description: "It's a rock.",
        elements: [
            "Stony",
            "Light"
        ],
        price: 15
    }),
    "bluebubble": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Bubble Cube",
        description: "It's a bubble, but also a cube. It won't pop, but it's clearly about to.",
        elements: [
            "Wet",
            "Bouncy",
            "Light"
        ],
        price: 14
    }),
    "greenbubble": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Bubble Cube",
        description: "It's a bubble, but also a cube. It won't pop, but it's clearly about to.",
        elements: [
            "Wet",
            "Bouncy",
            "Light"
        ],
        price: 19
    }),
    "pinkbubble": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Bubble Cube",
        description: "It's a bubble, but also a cube. It won't pop, but it's clearly about to.",
        elements: [
            "Wet",
            "Bouncy",
            "Light"
        ],
        price: 17
    }),
    "lame": constructCubeDefinition({
        author: "AspectQuote",
        name: "Lame Cube",
        description: "Man, this cube is really lame.",
        elements: [
            "Plastic",
            "Dull"
        ],
        price: 6
    }),
    "ultralame": constructCubeDefinition({
        author: "AspectQuote",
        name: "Ultra Lame Cube",
        description: "Wow. This Cube is SOOOOOOOOOOOOOO LAAAAAAAAAAME!",
        elements: [
            "Plastic",
            "Dull"
        ],
        price: 1
    }),
    "bluefoliage": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Foliage Cube",
        description: "It's a bunch of leaves and dirt compressed into a cube!",
        elements: [
            "Organic",
            "Wet"
        ],
        price: 12
    }),
    "redfoliage": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Foliage Cube",
        description: "It's a bunch of leaves and dirt compressed into a cube!",
        elements: [
            "Organic",
            "Wet"
        ],
        price: 13
    }),
    "Greenfoliage": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Foliage Cube",
        description: "It's a bunch of leaves and dirt compressed into a cube!",
        elements: [
            "Organic",
            "Wet"
        ],
        price: 14
    }),
    "blueglowstick": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Glow Stick Cube",
        description: "It's a glowstick, but REALLY hard to crack!",
        elements: [
            "Plastic",
            "Light-Emitting"
        ],
        price: 15
    }),
    "yellowglowstick": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Glow Stick Cube",
        description: "It's a glowstick, but REALLY hard to crack!",
        elements: [
            "Plastic",
            "Light-Emitting"
        ],
        price: 15
    }),
    "redglowstick": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Glow Stick Cube",
        description: "It's a glowstick, but REALLY hard to crack!",
        elements: [
            "Plastic",
            "Light-Emitting"
        ],
        price: 15
    }),
    "greenglowstick": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Glow Stick Cube",
        description: "It's a glowstick, but REALLY hard to crack!",
        elements: [
            "Plastic",
            "Light-Emitting"
        ],
        price: 15
    }),
    "angry": constructCubeDefinition({
        author: "AspectQuote",
        name: "Angry Cube",
        description: "It's so angry! Y U SO ANGRY!",
        elements: [
            "Hot",
            "Haunted"
        ],
        rarity: "epic",
        price: 274
    }),
    "calm": constructCubeDefinition({
        author: "AspectQuote",
        name: "Calm Cube",
        description: "Inner Peace...",
        elements: [
            "Haunted",
            "Dull"
        ],
        rarity: "epic",
        price: 237
    }),
    "collegeruled": constructCubeDefinition({
        author: "AspectQuote",
        name: "College Ruled Cube",
        description: "Why do they call it 'College Ruled'? Does that mean the paper is a peasant ruled over by colleges!?",
        elements: [
            "Organic",
            "Light"
        ],
        rarity: "rare",
        price: 164
    }),
    "derpycubeorsumidk": constructCubeDefinition({
        author: "AspectQuote",
        name: "Contented Cube",
        description: "Heheh luk at dat.",
        elements: [
            "Haunted",
            "Dull"
        ],
        rarity: "epic",
        price: 263
    }),
    "bluecore": constructCubeDefinition({
        author: "AspectQuote",
        name: "Core Cube",
        description: "It's glowing, creating energy.",
        elements: [
            "Magnetic",
            "Electronic",
            "Heavy"
        ],
        rarity: "cubic",
        price: 197462
    }),
    "redcore": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Core Cube",
        description: "It's creating dark energy.",
        elements: [
            "Magnetic",
            "Electronic",
            "Heavy"
        ],
        rarity: "cubic",
        price: 201642
    }),
    "orangebox": constructCubeDefinition({
        author: "AspectQuote",
        name: "Hitbox Cube",
        description: "It's a cube that shows cube hitboxes. Too bad this isn't a first person shooter.",
        elements: [
            "Heavy",
            "Plastic"
        ],
        rarity: "rare",
        price: 163
    }),
    "paranoid": constructCubeDefinition({
        author: "AspectQuote",
        name: "Paranoid Cube",
        description: "I seeeee youuuuuu",
        elements: [
            "Haunted",
            "Pure"
        ],
        rarity: "legendary",
        price: 1576
    }),
    "worried": constructCubeDefinition({
        author: "AspectQuote",
        name: "Worried Cube",
        description: "It keeps overthinking its social interactions earlier that day.",
        elements: [
            "Haunted",
            "Dull"
        ],
        rarity: "epic",
        price: 258
    }),
    "ballin": constructCubeDefinition({
        author: "AspectQuote",
        name: "Ballin Cube",
        description: "Yo dudes, this cube is straight BALLIN! You feel me homes?",
        elements: [
            "Shiny",
            "Heavy"
        ],
        rarity: "relic",
        price: 14723
    }),
    "idol": constructCubeDefinition({
        author: "AspectQuote",
        name: "Idol Cube",
        description: "It's an ancient relic of cube civilization.",
        elements: [
            "Ancient",
            "Heavy"
        ],
        rarity: "gold",
        price: 2127138,
        quarkPrice: 583
    }),
    "pomegranate": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pomegranate Cube",
        description: "Man, these things are nasty, why do people like this fruit so much?",
        elements: [
            "Edible",
            "Organic"
        ],
        rarity: "rare",
        price: 173
    }),
    "beefcube": constructCubeDefinition({
        author: "AspectQuote",
        name: "Beef Cube",
        description: "It's meaty and beefy! It's what's for dinner.",
        elements: [
            "Organic",
            "Edible"
        ],
        rarity: "epic",
        price: 283
    }),
    "bluetable": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Table Cube",
        description: "It's a table cube but like not a cube and too small to be useful",
        elements: [
            "Heavy",
            "Dull"
        ],
        rarity: "uncommon",
        price: 35
    }),
    "browntable": constructCubeDefinition({
        author: "AspectQuote",
        name: "Brown Table Cube",
        description: "It's a table cube but like not a cube and too small to be useful",
        elements: [
            "Heavy",
            "Dull"
        ],
        rarity: "uncommon",
        price: 35
    }),
    "greentable": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Table Cube",
        description: "It's a table cube but like not a cube and too small to be useful",
        elements: [
            "Heavy",
            "Dull"
        ],
        rarity: "uncommon",
        price: 35
    }),
    "redtable": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Table Cube",
        description: "It's a table cube but like not a cube and too small to be useful",
        elements: [
            "Heavy",
            "Dull"
        ],
        rarity: "uncommon",
        price: 35
    }),
    "whitetable": constructCubeDefinition({
        author: "AspectQuote",
        name: "White Table Cube",
        description: "It's a table cube but like not a cube and too small to be useful",
        elements: [
            "Heavy",
            "Dull"
        ],
        rarity: "uncommon",
        price: 35
    }),
    "meltinggreen": constructCubeDefinition({
        author: "AspectQuote",
        name: "Melting Green Cube",
        description: "Squishy Squishy. What a mess... don't leave your cubes out in the sun for too long.",
        elements: [
            "Wet",
            "Slimy",
            "Plastic"
        ],
        rarity: "cubic",
        price: 137462
    }),
    "pond": constructCubeDefinition({
        author: "Kiosanna",
        name: "Pond Cube",
        description: "It's almost serene.",
        elements: [
            "Organic",
            "Wet"
        ],
        rarity: "relic",
        price: 14897
    }),
    "frog": constructCubeDefinition({
        author: "Kiosanna",
        name: "Frog Cube",
        description: "Why do they say that the frog says 'ribbit'? I have never seen a frog make that sound in my life!",
        elements: [
            "Slimy",
            "Organic",
            "Wet",
            "Makes-Noise"
        ],
        rarity: "cubic",
        price: 188620,
        quarkPrice: cubicSmallQuarkValue
    }),
    "monkey": constructCubeDefinition({
        author: "Parallaxx",
        name: "Monkey Cube",
        description: "OOO OOO AAA AAA!",
        elements: [
            "Organic",
            "Makes-Noise"
        ],
        rarity: "legendary",
        price: 1605
    }),
    "forestfloor": constructCubeDefinition({
        author: "Kiosanna",
        name: "Forest Floor Cube",
        description: "It's muddy and gross and I don't wanna touch it.",
        elements: [
            "Wet",
            "Organic"
        ],
        rarity: "uncommon",
        price: 27
    }),
    "calico": constructCubeDefinition({
        author: "Parallaxx",
        name: "Calico Cube",
        description: "it's fuzzy I guess idk bro you tell me",
        elements: [
            "Organic",
            "Pure"
        ],
        rarity: "relic",
        price: 13927
    }),
    "bunny": constructCubeDefinition({
        author: "Parallaxx",
        name: "Bunny Cube",
        description: "It won't let you have the carrot. You're convinced that the carrot isn't even a real carrot at this point.",
        elements: [
            "Organic",
            "Pure"
        ],
        rarity: "relic",
        price: 12861
    }),
    "stone1": constructCubeDefinition({
        author: "AspectQuote",
        name: "Lapis Cube",
        description: "It's a stone from deep underground...",
        elements: [
            "Stony",
            "Heavy"
        ],
        rarity: "legendary",
        price: 1467
    }),
    "stone2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Rhyolite Cube",
        description: "It's a stone from deep underground...",
        elements: [
            "Stony",
            "Heavy"
        ],
        rarity: "legendary",
        price: 1468
    }),
    "stone3": constructCubeDefinition({
        author: "AspectQuote",
        name: "Serpentine Cube",
        description: "It's a stone from deep underground...",
        elements: [
            "Stony",
            "Heavy"
        ],
        rarity: "legendary",
        price: 1469
    }),
    "stone4": constructCubeDefinition({
        author: "AspectQuote",
        name: "Shale Cube",
        description: "It's a stone from deep underground...",
        elements: [
            "Stony",
            "Heavy"
        ],
        rarity: "legendary",
        price: 1470
    }),
    "beach": constructCubeDefinition({
        author: "Gary (Edits By Aspect)",
        name: "Beach Cube",
        description: "A beautiful beach scene with a lil' palm tree in there!",
        elements: [
            "Hot",
            "Wet"
        ],
        rarity: "cubic",
        price: 148273
    }),
    "bee": constructCubeDefinition({
        author: "Kiosanna",
        name: "Bee Cube",
        description: "There's a bee?",
        elements: [
            "Organic",
            "Light"
        ],
        rarity: "legendary",
        price: 1756
    }),
    "burger": constructCubeDefinition({
        author: "Kiosanna",
        name: "Burger Cube",
        description: "Delicious Burger mmMMMmmMmmMm",
        elements: [
            "Edible",
            "Organic"
        ],
        rarity: "rare",
        price: 136
    }),
    "fries": constructCubeDefinition({
        author: "Kiosanna",
        name: "Fries Cube",
        description: "Delicious Fries mmmMmmMmMmMmmMm",
        elements: [
            "Edible",
            "Poisonous"
        ],
        rarity: "rare",
        price: 138
    }),
    "hotdog": constructCubeDefinition({
        author: "Parallaxx",
        name: "Hot Dog Cube",
        description: "Hot Dog Hot Dog Hot Diggity Dog!",
        elements: [
            "Edible",
            "Dull"
        ],
        rarity: "rare",
        price: 137
    }),
    "raccoon": constructCubeDefinition({
        author: "Kiosanna",
        name: "Raccoon Cube",
        description: "Here you go, Co0b!",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "relic",
        price: 18233
    }),
    "softdrink": constructCubeDefinition({
        author: "Kiosanna",
        name: "Soft Drink Cube",
        description: "What kind of pop is in there?",
        elements: [
            "Plastic",
            "Wet"
        ],
        rarity: "rare",
        price: 124
    }),
    "stove": constructCubeDefinition({
        author: "Parallaxx",
        name: "Stove Cube",
        description: "Time to make some ramen!",
        elements: [
            "Electronic",
            "Hot"
        ],
        rarity: "legendary",
        price: 1687
    }),
    "turtle": constructCubeDefinition({
        author: "Kiosanna, Edits by AspectQuote",
        name: "Turtle Cube",
        description: "I liek toitles",
        elements: [
            "Wet",
            "Organic"
        ],
        rarity: "cubic",
        price: 138473
    }),
    "yinyang": constructCubeDefinition({
        author: "Parallaxx",
        name: "Yin-Yang Cube",
        description: "The symbol of the balance of dark and light",
        elements: [
            "Glass"
        ],
        rarity: "epic",
        price: 263
    }),
    "watamelon": constructCubeDefinition({
        author: "CheeseBall",
        name: "Wata-Melon Cube",
        description: "Boneless Jungle Ham!",
        elements: [
            "Edible",
            "Wet",
            "Organic"
        ],
        rarity: "relic",
        price: 12741
    }),
    "cobbled": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cobbled Cube",
        description: "It's cobbled like a medieval road!",
        elements: [
            "Stony",
            "Ancient"
        ],
        rarity: "legendary",
        price: 1842
    }),
    "bluecup": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Cup Cube",
        description: "Issa cup. Holds water, holds drinks.",
        elements: [
            "Stony",
            "Wet"
        ],
        rarity: "rare",
        price: 170
    }),
    "greencup": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Cup Cube",
        description: "Issa cup. Holds water, holds drinks.",
        elements: [
            "Stony",
            "Wet"
        ],
        rarity: "rare",
        price: 170
    }),
    "yellowcup": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Cup Cube",
        description: "Issa cup. Holds water, holds drinks.",
        elements: [
            "Stony",
            "Wet"
        ],
        rarity: "rare",
        price: 170
    }),
    "redcup": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Cup Cube",
        description: "Issa cup. Holds water, holds drinks.",
        elements: [
            "Stony",
            "Wet"
        ],
        rarity: "rare",
        price: 170
    }),
    "cinnamonroll": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cinnamon Roll Cube",
        description: "It's a normal cinnamon roll, but like... it's square. That's pretty knifty I think.",
        elements: [
            "Edible",
            "Wet",
            "Organic"
        ],
        rarity: "legendary",
        price: 1873
    }),
    "strawberryroll": constructCubeDefinition({
        author: "AspectQuote",
        name: "Strawberry Roll",
        description: "Like a strawberry swirl cake, but more cube-y",
        elements: [
            "Edible",
            "Wet",
            "Organic"
        ],
        rarity: "legendary",
        price: 1902
    }),
    "looking": constructCubeDefinition({
        author: "AspectQuote",
        name: "Looking Cube",
        description: "Over there? Over there!",
        elements: [
            "Electronic",
            "Heavy",
            "Magnetic"
        ],
        rarity: "cubic",
        price: 159280,
        quarkPrice: cubicSmallQuarkValue
    }),
    "tornpolaroid": constructCubeDefinition({
        author: "AspectQuote",
        name: "Torn Polaroid Cube",
        description: "It's all faded and messed up... I wonder what was originally printed on it.",
        elements: [
            "Organic",
            "Light",
            "Dull"
        ],
        rarity: "relic",
        price: 13981
    }),
    "diamond": constructCubeDefinition({
        author: "AspectQuote",
        name: "Diamond Cube",
        description: "Woah! Shiny! Like a diamond!",
        elements: [
            "Shiny",
            "Shiny",
            "Shiny",
            "Shiny",
            "Shiny",
            "Pure"
        ],
        rarity: "gold",
        price: 2242901,
        quarkPrice: 789
    }),
    "chocolate": constructCubeDefinition({
        author: "AspectQuote",
        name: "Chocolate Cube",
        description: "Truly a Classic from CCC.",
        elements: [
            "Edible",
            "Organic"
        ],
        rarity: "rare",
        price: 185
    }),
    "clock": constructCubeDefinition({
        author: "AspectQuote",
        name: "Clock Cube",
        description: "Hopefully yours doesn't get cleaned, brotha!",
        elements: [
            "Electronic",
            "Plastic",
            "Glass"
        ],
        rarity: "relic",
        price: 17562
    }),
    "coobcyoob": constructCubeDefinition({
        author: "AspectQuote",
        name: "Co0b Cyoob",
        description: "It looks on with disappointment and disgust carved into its face.",
        elements: [
            "Stony",
            "Ancient",
            "Haunted"
        ],
        rarity: "cubic",
        price: 182683
    }),
    "linoleum": constructCubeDefinition({
        author: "AspectQuote",
        name: "Linoleum Cube",
        description: "Cheap flooring solutions.",
        elements: [
            "Plastic",
            "Dull"
        ],
        rarity: "epic",
        price: 266
    }),
    "waffle": constructCubeDefinition({
        author: "AspectQuote",
        name: "Waffle Cube",
        description: "Where's the syrup?!",
        elements: [
            "Edible",
            "Plastic"
        ],
        rarity: "uncommon",
        price: 18
    }),
    "mango": constructCubeDefinition({
        author: "AspectQuote",
        name: "Mango Cube",
        description: "Delicious Mangoes!",
        elements: [
            "Organic",
            "Edible"
        ],
        rarity: "relic",
        price: 15820
    }),
    "sobbing": constructCubeDefinition({
        author: "AspectQuote",
        name: "Sobbing Cube",
        description: "It's... probably best to leave it alone...",
        elements: [
            "Haunted",
            "Wet"
        ],
        rarity: "epic",
        price: 291
    }),
    "luckysevens": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube of The Lucky Sevens",
        description: "Ding Ding Ding Ding! We have a winner!",
        elements: [
            "Electronic",
            "Glass"
        ],
        rarity: "legendary",
        price: 1402
    }),
    "barn": constructCubeDefinition({
        author: "AspectQuote",
        name: "Barn Cube",
        description: "When the chickens come home to roost...",
        elements: [
            "Organic",
            "Dull",
            "Heavy"
        ],
        rarity: "relic",
        price: 14270
    }),
    "basket": constructCubeDefinition({
        author: "AspectQuote",
        name: "Basket Cube",
        description: "Thank goodness it's not a basket case!",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "rare",
        price: 104
    }),
    "beehive": constructCubeDefinition({
        author: "AspectQuote",
        name: "Beehive Cube",
        description: "How do the bees even fit in here?",
        elements: [
            "Organic",
            "Wet"
        ],
        rarity: "rare",
        price: 98
    }),
    "bluedonut": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Donut Cube",
        description: "It's sickly sweet.",
        elements: [
            "Edible",
            "Organic",
            "Fresh"
        ],
        price: 14
    }),
    "greendonut": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Donut Cube",
        description: "It's sickly sweet.",
        elements: [
            "Edible",
            "Organic",
            "Fresh"
        ],
        price: 14
    }),
    "orangedonut": constructCubeDefinition({
        author: "AspectQuote",
        name: "Orange Donut Cube",
        description: "It's sickly sweet.",
        elements: [
            "Edible",
            "Organic",
            "Fresh"
        ],
        price: 14
    }),
    "pinkdonut": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Donut Cube",
        description: "It's sickly sweet.",
        elements: [
            "Edible",
            "Organic",
            "Fresh"
        ],
        price: 14
    }),
    "purpledonut": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Donut Cube",
        description: "It's sickly sweet.",
        elements: [
            "Edible",
            "Organic",
            "Fresh"
        ],
        price: 14
    }),
    "reddonut": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Donut Cube",
        description: "It's sickly sweet.",
        elements: [
            "Edible",
            "Organic",
            "Fresh"
        ],
        price: 14
    }),
    "yellowdonut": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Donut Cube",
        description: "It's sickly sweet.",
        elements: [
            "Edible",
            "Organic",
            "Fresh"
        ],
        price: 14
    }),
    "blueslime": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Slime Cube",
        description: "It shows a lot of emotion for something so... boneless.",
        elements: [
            "Bouncy",
            "Wet",
            "Slimy"
        ],
        rarity: "relic",
        price: 12017
    }),
    "greenslime": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Slime Cube",
        description: "It shows a lot of emotion for something so... boneless.",
        elements: [
            "Bouncy",
            "Wet",
            "Slimy"
        ],
        rarity: "relic",
        price: 12017
    }),
    "pinkslime": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Slime Cube",
        description: "It shows a lot of emotion for something so... boneless.",
        elements: [
            "Bouncy",
            "Wet",
            "Slimy"
        ],
        rarity: "relic",
        price: 12017
    }),
    "redslime": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Slime Cube",
        description: "It shows a lot of emotion for something so... boneless.",
        elements: [
            "Bouncy",
            "Wet",
            "Slimy"
        ],
        rarity: "relic",
        price: 12017
    }),
    "yellowslime": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Slime Cube",
        description: "It shows a lot of emotion for something so... boneless.",
        elements: [
            "Bouncy",
            "Wet",
            "Slimy"
        ],
        rarity: "relic",
        price: 12017
    }),
    "butter": constructCubeDefinition({
        author: "AspectQuote",
        name: "Butter Cube",
        description: "Where's the toast!",
        elements: [
            "Edible",
            "Shiny",
            "Wet"
        ],
        rarity: "epic",
        price: 273
    }),
    "cherry": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cherry Cube",
        description: "It's a couple of home-grown cherries from our local cube orchard!",
        elements: [
            "Edible",
            "Organic",
            "Shiny"
        ],
        rarity: "cubic",
        price: 130283
    }),
    "clubsuit": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube Of Clubs",
        description: "The playing card suit of Clubs, in hexahedronal form!",
        elements: [
            "Ancient",
            "Light"
        ],
        rarity: "rare",
        price: 150
    }),
    "spadesuit": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube Of Spades",
        description: "The playing card suit of Spades, in hexahedronal form!",
        elements: [
            "Ancient",
            "Light"
        ],
        rarity: "rare",
        price: 150
    }),
    "heartsuit": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube Of Hearts",
        description: "The playing card suit of Hearts, in hexahedronal form!",
        elements: [
            "Ancient",
            "Light"
        ],
        rarity: "rare",
        price: 150
    }),
    "diamondsuit": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube Of Diamonds",
        description: "The playing card suit of Diamonds, in hexahedronal form!",
        elements: [
            "Ancient",
            "Light"
        ],
        rarity: "rare",
        price: 150
    }),
    "drug": constructCubeDefinition({
        author: "AspectQuote",
        name: "Drugged Cube",
        description: "Oh boy I wonder what will happen if you ingest this!",
        elements: [
            "Edible",
            "Dull",
            "Poisonous"
        ],
        rarity: "legendary",
        price: 1509
    }),
    "lunchbox": constructCubeDefinition({
        author: "AspectQuote",
        name: "Lunchbox Cube",
        description: "It is a red lunchbox, depicting one of the newest superheroes, 'Cube-Man'!",
        elements: [
            "Magnetic",
            "Shiny"
        ],
        rarity: "cubic",
        price: 139709
    }),
    "mirror": constructCubeDefinition({
        author: "AspectQuote",
        name: "Mirror Cube",
        description: "Are you a vampire?",
        elements: [
            "Shiny",
            "Glass"
        ],
        rarity: "legendary",
        price: 1732
    }),
    "nuclear": constructCubeDefinition({
        author: "AspectQuote",
        name: "Nuclear Cube",
        description: "Ionizing Radiation!",
        elements: [
            "Hot",
            "Hot",
            "Hot",
            "Light-Emitting"
        ],
        rarity: "epic",
        price: 288
    }),
    "pencil": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pencil Cube",
        description: "How are you even supposed to use this...",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "uncommon",
        price: 28
    }),
    "soup": constructCubeDefinition({
        author: "AspectQuote",
        name: "Soup Cube",
        description: "It's soup, in a can! Ready to eat! (if you like cold soup)",
        elements: [
            "Magnetic",
            "Edible",
            "Wet"
        ],
        rarity: "relic",
        price: 12194
    }),
    "sun": constructCubeDefinition({
        author: "AspectQuote",
        name: "Sun Cube",
        properName: true,
        description: "Wow. That's pretty bright.",
        elements: [
            "Hot",
            "Hot",
            "Hot",
            "Light-Emitting",
            "Light-Emitting",
            "Light-Emitting"
        ],
        rarity: "gold",
        price: 2282093,
        quarkPrice: 205
    }),
    "tombstone": constructCubeDefinition({
        author: "AspectQuote",
        name: "Tombstone Cube",
        description: "It's a tiny tombstone!",
        elements: [
            "Stony",
            "Dull"
        ],
        rarity: "rare",
        price: 103
    }),
    "treasuremap": constructCubeDefinition({
        author: "AspectQuote",
        name: "Treasure Map Cube",
        description: "I would follow where it leads... but where do I start?",
        elements: [
            "Organic",
            "Ancient"
        ],
        rarity: "relic",
        price: 13280
    }),
    "tree": constructCubeDefinition({
        author: "AspectQuote",
        name: "Shrub Cube",
        description: "It could be a tree if it wasn't so darn small!",
        elements: [
            "Organic",
            "Wet"
        ],
        rarity: "cubic",
        price: 140098
    }),
    "dregs": constructCubeDefinition({
        author: "AspectQuote",
        name: "Weed Cube",
        description: "Don't do drugs, kids.",
        elements: [
            "Hot",
            "Cold",
            "Organic",
            "Wet"
        ],
        rarity: "relic",
        price: 13000
    }),
    "interrobang": constructCubeDefinition({
        author: "AspectQuote",
        name: "Interrobang Cube",
        description: "WHAT!?",
        elements: [
            "Glass",
            "Fresh"
        ],
        rarity: "relic",
        price: 13006
    }),
    "cleaners": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cleaner's Cube",
        properName: true,
        description: "Some tissues for your tears, nerd.",
        elements: [
            "Ancient"
        ],
        rarity: "cubic",
        price: 131806,
        quarkPrice: cubicSmallQuarkValue
    }),
    "pathing": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pathing Cube",
        description: "It's got intricate maps of underground subway systems!",
        elements: [
            "Electronic",
            "Magnetic",
            "Heavy"
        ],
        rarity: "relic",
        price: 12087
    }),
    "turf": constructCubeDefinition({
        author: "AspectQuote",
        name: "Turf Cube",
        description: "Stay off my lawn!",
        elements: [
            "Plastic",
            "Dull"
        ],
        rarity: "relic",
        price: 12926
    }),
    "orangefruit": constructCubeDefinition({
        author: "AspectQuote",
        name: "Orange Cube",
        description: "Apples and Oranges, my dear",
        elements: [
            "Organic",
            "Edible"
        ],
        rarity: "relic",
        price: 13878
    }),
    "cloudy": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cloudy Cube",
        description: "Wow! Look at those clouds!",
        elements: [
            "Glass",
            "Painted"
        ],
        rarity: "rare",
        price: 108
    }),
    "cubitos": constructCubeDefinition({
        author: "Parallaxx",
        name: "Cubitos",
        description: "A nice, 'delicious' bag of cube-themed snacks!",
        elements: [
            "Plastic",
            "Poisonous",
            "Fresh"
        ],
        rarity: "cubic",
        price: 112820
    }),
    "lemon": constructCubeDefinition({
        author: "Parallaxx",
        name: "Lemon Cube",
        description: "Woah... square sour...",
        elements: [
            "Organic",
            "Edible"
        ],
        rarity: "rare",
        price: 186
    }),
    "loading": constructCubeDefinition({
        author: "CheeseBall",
        name: "Loading Cube",
        description: "Another cube from CCC, this cube got a nice visual upgrade!",
        elements: [
            "Heavy",
            "Electronic"
        ],
        rarity: "relic",
        price: 16083
    }),
    "marble": constructCubeDefinition({
        author: "Axleon",
        name: "Marble Cube",
        description: "It's a hunk of marble. What'd you expect?",
        elements: [
            "Stony",
            "Heavy"
        ],
        rarity: "relic",
        price: 14121
    }),
    "marshmallow": constructCubeDefinition({
        author: "Axleon",
        name: "Marshmallow Cube",
        description: "Sugary and Delicious!",
        elements: [
            "Edible",
            "Light"
        ],
        rarity: "rare",
        price: 102
    }),
    "objectcube": constructCubeDefinition({
        author: "Lain, Josh Lain.",
        name: "Something..?",
        description: "What is this?",
        elements: [
            "Heavy",
            "Hard"
        ],
        rarity: "relic",
        price: 12002
    }),
    "puzzle": constructCubeDefinition({
        author: "AspectQuote",
        name: "Puzzle Cube",
        description: "It's a puzzle cube of some unnamed brand... I wonder what it's called ;)",
        elements: [
            "Plastic",
            "Dull"
        ],
        rarity: "uncommon",
        price: 19
    }),
    "saturn": constructCubeDefinition({
        author: "Parallaxx",
        name: "Saturn Cube",
        description: "It's cold as ice, and willing to sacrifice your love!",
        elements: [
            "Heavy",
            "Cold"
        ],
        rarity: "relic",
        price: 13009
    }),
    "bluealien": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Alien Cube",
        description: "Take me to your collector.",
        elements: [
            "Organic",
            "Light"
        ],
        price: 6
    }),
    "greenalien": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Alien Cube",
        description: "Take me to your collector.",
        elements: [
            "Organic",
            "Light"
        ],
        price: 6
    }),
    "purplealien": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Alien Cube",
        description: "Take me to your collector.",
        elements: [
            "Organic",
            "Light"
        ],
        price: 6
    }),
    "redalien": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Alien Cube",
        description: "Take me to your collector.",
        elements: [
            "Organic",
            "Light"
        ],
        price: 6
    }),
    "zsaga": constructCubeDefinition({
        author: "AspectQuote",
        name: "Idyllic Cube",
        description: "The star of the show! (Both onstage and off!)",
        elements: [
            "Organic",
            "Haunted"
        ],
        rarity: "relic",
        price: 15802
    }),
    "infinity": constructCubeDefinition({
        author: "AspectQuote",
        name: "Infinite Cube",
        description: "Yep... that's the infinity symbol.",
        elements: [
            "Heavy",
            "Glass"
        ],
        rarity: "relic",
        price: 12052
    }),
    "baseball": constructCubeDefinition({
        author: "Izqia",
        name: "Baseball Cube",
        description: "I'll tell ya. That was not a home run!",
        elements: [
            "Heavy",
            "Hard"
        ],
        rarity: "epic",
        price: 293
    }),
    "bread": constructCubeDefinition({
        author: "Parallaxx",
        name: "Bread Cube",
        description: "I KNEAD IT",
        elements: [
            "Organic",
            "Edible"
        ],
        rarity: "epic",
        price: 284
    }),
    "jam": constructCubeDefinition({
        author: "Parallaxx",
        name: "Jam Cube",
        description: "Sticky, Sweet, and Sickly!",
        elements: [
            "Organic",
            "Edible",
            "Poisonous"
        ],
        rarity: "epic",
        price: 287
    }),
    "peanutbutter": constructCubeDefinition({
        author: "Parallaxx",
        name: "Peanut Butter Cube",
        description: "Dogs love this stuff, don't ask me why. I have no clue.",
        elements: [
            "Organic",
            "Edible",
            "Glass"
        ],
        rarity: "epic",
        price: 301
    }),
    "lake": constructCubeDefinition({
        author: "Axleon",
        name: "Lake Cube",
        description: "I wonder if there are any tadpoles!",
        elements: [
            "Organic",
            "Wet",
            "Stony"
        ],
        rarity: "relic",
        price: 12392
    }),
    "mars": constructCubeDefinition({
        author: "Axleon",
        name: "Mars Cube",
        description: "The red planet. Yup. No clever text here.",
        elements: [
            "Stony",
            "Cold"
        ],
        rarity: "relic",
        price: 12072
    }),
    "mercury": constructCubeDefinition({
        author: "Axleon",
        name: "Mercury Cube",
        description: "Damn man that's hot as hell",
        elements: [
            "Stony",
            "Hot"
        ],
        rarity: "relic",
        price: 12072
    }),
    "wrestling": constructCubeDefinition({
        author: "Axleon",
        name: "Wrestling Cube",
        description: "3. 2. 1. COLLECT!",
        elements: [
            "Plastic",
            "Heavy"
        ],
        rarity: "rare",
        price: 172
    }),
    "waterfall": constructCubeDefinition({
        author: "Axleon",
        name: "Waterfall Cube",
        description: "The falling water is quite soothing...",
        elements: [
            "Stony",
            "Wet"
        ],
        rarity: "cubic",
        price: 132718
    }),
    "deepspace": constructCubeDefinition({
        author: "Izqia",
        name: "Deep Space Cube",
        description: "Γαμώ. (Gamó)",
        elements: [
            "Glass",
            "Heavy"
        ],
        rarity: "epic",
        price: 138
    }),
    "island": constructCubeDefinition({
        author: "Axleon",
        name: "Island Cube",
        description: "What would you do if you were trapped here with 3 indescribable things?",
        elements: [
            "Wet",
            "Organic"
        ],
        rarity: "relic",
        price: 15027
    }),
    "moon": constructCubeDefinition({
        author: "Axleon",
        name: "Moon Cube",
        description: "Is.. it made of cheese?!",
        elements: [
            "Stony",
            "Heavy"
        ],
        rarity: "cubic",
        price: 140427,
        quarkPrice: cubicSmallQuarkValue
    }),
    "quark": constructCubeDefinition({
        author: "Axleon",
        name: "Quark Cube",
        description: "The four dolla bill",
        elements: [
            "Heavy",
            "Dull"
        ],
        rarity: "rare",
        price: 140
    }),
    "qubit": constructCubeDefinition({
        author: "Axleon",
        name: "Qubit Cube",
        description: "The three dolla bill",
        elements: [
            "Heavy",
            "Dull"
        ],
        rarity: "uncommon",
        price: 138
    }),
    "gamingpc": constructCubeDefinition({
        author: "Axleon",
        name: "Gaming PC Cube",
        description: "The RGB makes it faster, right?",
        elements: [
            "Electronic",
            "Magnetic",
            "Heavy"
        ],
        rarity: "gold",
        price: 2102065,
        quarkPrice: 292
    }),
    "tiger": constructCubeDefinition({
        author: "Zion (Edits by Aspect)",
        name: "Tiger Cube",
        description: "Rawr.",
        elements: [
            "Organic",
            "Haunted"
        ],
        rarity: "cubic",
        price: 139717
    }),
    "panda": constructCubeDefinition({
        author: "Kiosanna, Edits by AspectQuote",
        name: "Panda Cube",
        description: "Fat lard! Get a job!",
        elements: [
            "Organic",
            "Pure",
            "Heavy"
        ],
        rarity: "relic",
        price: 13907
    }),
    "snowfox": constructCubeDefinition({
        author: "Kiosanna",
        name: "Snow Fox Cube",
        description: "Camouflage... at it's finest.",
        elements: [
            "Organic",
            "Pure"
        ],
        rarity: "relic",
        price: 13802
    }),
    "polarbear": constructCubeDefinition({
        author: "Kiosanna, Edits by AspectQuote",
        name: "Polar Bear Cube",
        description: "Bear at the poles! or the polls? can bears vote?",
        elements: [
            "Organic",
            "Pure"
        ],
        rarity: "relic",
        price: 14106
    }),
    "floppa": constructCubeDefinition({
        author: "AspectQuote",
        name: "Floppa Cube",
        description: "It's big.",
        elements: [
            "Organic",
            "Pure"
        ],
        rarity: "special",
        price: 85238
    }),
    "cubeonanotherstick": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube On Another Stick",
        description: "It's on another stick!",
        elements: [
            "Edible",
            "Plastic"
        ],
        rarity: "gold",
        price: 2280362,
        quarkPrice: 272
    }),
    "soda1": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cuba Cola",
        description: "Bubbalee",
        elements: [
            "Edible",
            "Wet"
        ],
        rarity: "rare",
        price: 201
    }),
    "soda2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cuben Dew",
        description: "Bubbalee",
        elements: [
            "Edible",
            "Wet"
        ],
        rarity: "rare",
        price: 201
    }),
    "soda3": constructCubeDefinition({
        author: "AspectQuote",
        name: "Bean Cube Can",
        description: "Beanz",
        elements: [
            "Edible",
            "Wet",
            "Poisonous"
        ],
        rarity: "rare",
        price: 201
    }),
    "stitched": constructCubeDefinition({
        author: "AspectQuote",
        name: "Stitched Cube",
        description: "It murmurs for its mistakes",
        elements: [
            "Organic",
            "Haunted"
        ],
        rarity: "cubic",
        price: 125973,
        quarkPrice: cubicSmallQuarkValue
    }),
    "undead": constructCubeDefinition({
        author: "AspectQuote",
        name: "Undead Cube",
        description: "It murmurs for its mistakes",
        elements: [
            "Organic",
            "Haunted"
        ],
        rarity: "cubic",
        price: 120973
    }),
    "skin": constructCubeDefinition({
        author: "AspectQuote",
        name: "Skin Cube",
        description: "ew.",
        elements: [
            "Organic",
            "Pure"
        ],
        rarity: "relic",
        price: 12856
    }),
    "grease": constructCubeDefinition({
        author: "AspectQuote",
        name: "Grease Cube",
        description: "Cube Collector Fanbase",
        elements: [
            "Wet",
            "Pure",
            "Fresh"
        ],
        rarity: "legendary",
        price: 1827
    }),
    "kiwi": constructCubeDefinition({
        author: "AspectQuote",
        name: "Kiwi Cube",
        description: "I don't even like these! The birds are cool tho.",
        elements: [
            "Edible",
            "Organic"
        ],
        rarity: "relic",
        price: 13972
    }),
    "no": constructCubeDefinition({
        author: "AspectQuote",
        name: "No Cube",
        description: "Funkin' on a friday",
        elements: [
            "Heavy",
            "Hard"
        ],
        rarity: "epic",
        price: 277
    }),
    "toad": constructCubeDefinition({
        author: "AspectQuote",
        name: "Toad Cube",
        description: "mm yes pet froge",
        elements: [
            "Slimy",
            "Organic"
        ],
        rarity: "cubic",
        price: 139203
    }),
    "rose": constructCubeDefinition({
        author: "AspectQuote",
        name: "Rose Cube",
        description: "Say it with flowers!",
        elements: [
            "Glass",
            "Painted"
        ],
        rarity: "relic",
        price: 13906
    }),
    "autumnleaves": constructCubeDefinition({
        author: "AspectQuote",
        name: "Autumn Leaves Cube",
        description: "Crinkle Crinkle!",
        elements: [
            "Organic"
        ],
        rarity: "rare",
        price: 161
    }),
    "basetencube": constructCubeDefinition({
        author: "AspectQuote",
        name: "Base Ten Cube",
        description: "It has every number from 1-10 written all around it in orange marker.",
        elements: [
            "Plastic",
            "Light"
        ],
        rarity: "epic",
        price: 230
    }),
    "bluebulb": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Bulb Cube",
        description: "Issa light bolb!",
        elements: [
            "Light-Emitting",
            "Glass"
        ],
        rarity: "uncommon",
        price: 15
    }),
    "bottomless": constructCubeDefinition({
        author: "AspectQuote",
        name: "Bottomless Cube",
        description: "Woah... it keeps going!",
        elements: [
            "Heavy",
            "Plastic"
        ],
        rarity: "cubic",
        price: 137902
    }),
    "cigarette": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cigarette Box Cube",
        description: "Nicotine? No thanks. Just suffering for me.",
        elements: [
            "Hot",
            "Light"
        ],
        rarity: "legendary",
        price: 1802
    }),
    "cubehub": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cubehub Cube",
        description: "The most popular cube site, maybe ever!",
        elements: [
            "Heavy",
            "Glass"
        ],
        rarity: "legendary",
        price: 1908
    }),
    "gabriel": constructCubeDefinition({
        author: "AspectQuote",
        name: "Gabriel Cube",
        description: "The holy angel himself!",
        elements: [
            "Organic",
            "Pure"
        ],
        rarity: "legendary",
        price: 1860
    }),
    "uriel": constructCubeDefinition({
        author: "AspectQuote",
        name: "Uriel Cube",
        description: "The holy angel himself!",
        elements: [
            "Organic",
            "Pure"
        ],
        rarity: "legendary",
        price: 1860
    }),
    "realco0b": constructCubeDefinition({
        author: "Koipetal",
        name: "Real Co0b Cyoob",
        properName: true,
        description: "Not inspired by anything, or anything!",
        elements: [
            "Ancient",
            "Hard"
        ],
        rarity: "gold",
        price: 2100009,
        quarkPrice: 208
    }),
    "henry": constructCubeDefinition({
        author: "AspectQuote",
        name: "Henry Cube",
        description: "It's sucky! Very sucky!",
        elements: [
            "Plastic",
            "Electronic"
        ],
        rarity: "gold",
        price: 3287891,
        quarkPrice: 417
    }),
    "monocuba": constructCubeDefinition({
        author: "AspectQuote",
        name: "MonoCuba",
        description: "It's one cuba! (Hence the 'mono' in its name) (stupid)",
        elements: [
            "Organic",
            "Electronic"
        ],
        rarity: "cubic",
        price: 170102
    }),
    "pillbottle": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pill Bottle Cube",
        description: "I found pills... and ate them.",
        elements: [
            "Poisonous",
            "Light",
            "Plastic"
        ],
        rarity: "epic",
        price: 273
    }),
    "redbulb": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Bulb Cube",
        description: "Issa light bolb!",
        elements: [
            "Light-Emitting",
            "Glass"
        ],
        rarity: "uncommon",
        price: 15
    }),
    "skull": constructCubeDefinition({
        author: "AspectQuote",
        name: "Skull Cube",
        description: "What's crackalackin' my bony amigo?",
        elements: [
            "Heavy",
            "Hard",
            "Dull"
        ],
        rarity: "gold",
        price: 2104927,
        quarkPrice: 1922
    }),
    "strawhat": constructCubeDefinition({
        author: "AspectQuote",
        name: "Straw Hat Cube",
        description: "A barbershop quartet or a stretchy man? Who knows!",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "legendary",
        price: 1629
    }),
    "tofu": constructCubeDefinition({
        author: "Aspect (Mostly :p)",
        name: "Tofu Cube",
        description: "Woo! Tofu! (Said nobody, ever)",
        elements: [
            "Edible",
            "Dull",
            "Pure"
        ],
        rarity: "epic",
        price: 207
    }),
    "unsettling": constructCubeDefinition({
        author: "Aspect, or god, or fuckin idk",
        name: "Unsettling Cube",
        description: "now I REALLY see you",
        elements: [
            "Organic",
            "Painted"
        ],
        rarity: "gold",
        price: 1892893,
        quarkPrice: 2003
    }),
    "yellowbulb": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Bulb Cube",
        description: "Issa light bolb!",
        elements: [
            "Light-Emitting",
            "Glass"
        ],
        rarity: "uncommon",
        price: 15
    }),
    "fourdee": constructCubeDefinition({
        author: "Josh Lain",
        name: "4D Cube",
        description: "It was the 'Tesseract Cube' but like nah lol",
        elements: [
            "Heavy",
            "Plastic"
        ],
        rarity: "gold",
        price: 2058823,
        quarkPrice: 403
    }),
    "airconditioner": constructCubeDefinition({
        author: "Sdoma",
        name: "Air Conditioner Cube",
        description: "BRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR",
        elements: [
            "Electronic",
            "Cold"
        ],
        rarity: "epic",
        price: 287
    }),
    "highasfuck": constructCubeDefinition({
        author: "lulu",
        name: "Baked Cube",
        description: "man bruh these edibles aint shi-",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "epic",
        price: 309
    }),
    "gradient1": constructCubeDefinition({
        author: "Josh Lain",
        name: "Tourmaline Cube",
        description: "Woo! Colors!",
        elements: [
            "Shiny",
            "Stony",
            "Hard"
        ],
        rarity: "uncommon",
        price: 24
    }),
    "gradient2": constructCubeDefinition({
        author: "Josh Lain",
        name: "Tourmaline Cube",
        description: "Woo! Colors!",
        elements: [
            "Shiny",
            "Stony",
            "Hard"
        ],
        rarity: "uncommon",
        price: 24
    }),
    "holywarrior": constructCubeDefinition({
        author: "Josh Lain",
        name: "Holy Warrior Cube",
        description: "Charging into battle, fully prepared",
        elements: [
            "Organic",
            "Light-Emitting"
        ],
        rarity: "legendary",
        price: 1597
    }),
    "unholywarrior": constructCubeDefinition({
        author: "Josh Lain",
        name: "Unholy Warrior Cube",
        description: "Charging into battle, fully enraged",
        elements: [
            "Organic",
            "Hot"
        ],
        rarity: "legendary",
        price: 1597
    }),
    "hoverboard": constructCubeDefinition({
        author: "Josh Lain (Edits by Aspect)",
        name: "Hoverboard 'Cube'",
        description: "I mean, it hovers... don't step on it; its weight capacity is 1 gram",
        elements: [
            "Electronic",
            "Magnetic"
        ],
        rarity: "cubic",
        price: 172330
    }),
    "ladybug": constructCubeDefinition({
        author: "Kiosanna",
        name: "Ladybug Cube",
        description: "Is it a lady? or a bug? or BOTH!?",
        elements: [
            "Organic",
            "Light"
        ],
        rarity: "relic",
        price: 14004
    }),
    "penguin": constructCubeDefinition({
        author: "Kiosanna, Edits by AspectQuote",
        name: "Penguin Cube",
        description: "What sounds do penguins make? I forget.",
        elements: [
            "Organic",
            "Pure"
        ],
        rarity: "relic",
        price: 14056
    }),
    "pineapple": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pineapple Cube",
        description: "P tastey.",
        elements: [
            "Organic",
            "Edible"
        ],
        price: 12
    }),
    "strawberry": constructCubeDefinition({
        author: "AspectQuote",
        name: "Strawberry Cube",
        description: "P tastey?",
        elements: [
            "Organic",
            "Edible"
        ],
        price: 13
    }),
    "satellite": constructCubeDefinition({
        author: "Josh Lain",
        name: "Satellite Cube",
        description: "**BEEP BEEP** SENDING YOUR LOCATION TO THE CCP...",
        elements: [
            "Magnetic",
            "Heavy",
            "Electronic"
        ],
        rarity: "cubic",
        price: 149823
    }),
    "uranus": constructCubeDefinition({
        author: "Boom.",
        name: "Uranus Cube",
        description: "A heatmap of uranus, in hexahedronal form!",
        elements: [
            "Stony",
            "Cold",
            "Hot"
        ],
        rarity: "rare",
        price: 140
    }),
    "whitehole": constructCubeDefinition({
        author: "Josh Lain",
        name: "White Hole Cube",
        description: "The well known cousin to black holes!",
        elements: [
            "Heavy",
            "Hard"
        ],
        rarity: "rare",
        price: 139
    }),
    "you": constructCubeDefinition({
        author: "Koipetal",
        name: "Fatass Cube",
        description: "CCO Fans when no unreal",
        elements: [
            "Heavy",
            "Heavy",
            "Haunted"
        ],
        rarity: "cubic",
        price: 190089,
        quarkPrice: cubicSmallQuarkValue
    }),
    "umb1": constructCubeDefinition({
        author: "AspectQuote",
        name: "Beach Umbrella Cube",
        description: "Beat the heat and wade in shade!",
        elements: [
            "Plastic",
            "Hot"
        ],
        rarity: "rare",
        price: 290
    }),
    "umb2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Beach Umbrella Cube",
        description: "Beat the heat and wade in shade!",
        elements: [
            "Plastic",
            "Hot"
        ],
        rarity: "rare",
        price: 290
    }),
    "umb3": constructCubeDefinition({
        author: "AspectQuote",
        name: "Beach Umbrella Cube",
        description: "Beat the heat and wade in shade!",
        elements: [
            "Plastic",
            "Hot"
        ],
        rarity: "rare",
        price: 290
    }),
    "pinkshell": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Shell Cube",
        description: "Crabby Home?!",
        elements: [
            "Organic",
            "Ancient"
        ],
        rarity: "uncommon",
        price: 78
    }),
    "purpleshell": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Shell Cube",
        description: "Crabby Home?!",
        elements: [
            "Organic",
            "Ancient"
        ],
        rarity: "uncommon",
        price: 78
    }),
    "greenshell": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Shell Cube",
        description: "Crabby Home?!",
        elements: [
            "Organic",
            "Ancient"
        ],
        rarity: "uncommon",
        price: 78
    }),
    "yellowshell": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Shell Cube",
        description: "Crabby Home?!",
        elements: [
            "Organic",
            "Ancient"
        ],
        rarity: "uncommon",
        price: 78
    }),
    "fireworks": constructCubeDefinition({
        author: "AspectQuote",
        name: "Fireworks Cube",
        description: "Yep. Fireworks.",
        elements: [
            "Hot",
            "Light-Emitting"
        ],
        rarity: "legendary",
        price: 2159
    }),
    "lifepreserver": constructCubeDefinition({
        author: "AspectQuote",
        name: "Life Preserver Cube",
        description: "It preserves a life! (Just one tho :/)",
        elements: [
            "Plastic",
            "Wet"
        ],
        rarity: "gold",
        price: 3709093,
        quarkPrice: 148
    }),
    "sandcastle": constructCubeDefinition({
        author: "AspectQuote",
        name: "Sand Castle Cube",
        description: "Yikes. That's poor craftsmanship.",
        elements: [
            "Wet",
            "Fresh"
        ],
        rarity: "epic",
        price: 301
    }),
    "bluepopsi": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Popsicle Cube",
        description: "Summer fun in the sun with a cold treat to beat the heat!",
        elements: [
            "Edible",
            "Wet"
        ],
        price: 12
    }),
    "greenpopsi": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Popsicle Cube",
        description: "Summer fun in the sun with a cold treat to beat the heat!",
        elements: [
            "Edible",
            "Wet"
        ],
        price: 12
    }),
    "purplepopsi": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Popsicle Cube",
        description: "Summer fun in the sun with a cold treat to beat the heat!",
        elements: [
            "Edible",
            "Wet"
        ],
        price: 12
    }),
    "redpopsi": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Popsicle Cube",
        description: "Summer fun in the sun with a cold treat to beat the heat!",
        elements: [
            "Edible",
            "Wet"
        ],
        price: 12
    }),
    "shark": constructCubeDefinition({
        author: "Parallaxx",
        name: "Shark Cube",
        description: "Shark Cube Nom",
        elements: [
            "Organic",
            "Wet"
        ],
        rarity: "cubic",
        price: 199208,
        quarkPrice: 25
    }),
    "waves": constructCubeDefinition({
        author: "Parallaxx",
        name: "Waves Cube",
        description: "Wave Cube Woosh",
        elements: [
            "Wet",
            "Glass"
        ],
        rarity: "cubic",
        price: 207903,
        quarkPrice: 25
    }),
    "beachball": constructCubeDefinition({
        author: "Parallaxx",
        name: "Beach Ball Cube",
        description: "Beach Cube, Beech.",
        elements: [
            "Hot",
            "Plastic"
        ],
        rarity: "epic",
        price: 304,
        quarkPrice: 5
    }),
    "bubbly": constructCubeDefinition({
        author: "AspectQuote",
        name: "Bubbly Cube",
        description: "Pop Pop!",
        elements: [
            "Wet",
            "Light"
        ],
        rarity: "relic",
        price: 15908,
        quarkPrice: 15
    }),
    "shore": constructCubeDefinition({
        author: "Izqia",
        name: "Shore Cube",
        description: "Crabby Crab?",
        elements: [
            "Wet",
            "Painted"
        ],
        rarity: "relic",
        price: 14082
    }),
    "welcome": constructCubeDefinition({
        author: "AspectQuote",
        name: "Welcome Cube",
        description: "Velvet Disco",
        elements: [
            "Heavy",
            "Fabric"
        ],
        rarity: "uncommon",
        price: 19
    }),
    "cubekabob": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube Kabob",
        description: "I hav cube kebaborababble",
        elements: [
            "Edible",
            "Plastic"
        ],
        rarity: "gold",
        price: 1607829,
        quarkPrice: 602
    }),
    "erupting": constructCubeDefinition({
        author: "Parallaxx",
        name: "Erupting Cube",
        description: "Earth pimple.",
        elements: [
            "Hot",
            "Stony"
        ],
        rarity: "cubic",
        price: 140092
    }),
    "basketball": constructCubeDefinition({
        author: "Parallaxx",
        name: "Basketball Cube",
        description: "basket... balls...",
        elements: [
            "Bouncy",
            "Dull"
        ],
        price: 13
    }),
    "fire": constructCubeDefinition({
        author: "Parallaxx",
        name: "Fire Cube",
        description: "🔥",
        elements: [
            "Hot",
            "Light-Emitting"
        ],
        price: 14
    }),
    "opulent": constructCubeDefinition({
        author: "Josh Lain",
        name: "Opulent Cube",
        description: "AWP-you-lehnt? wtf does that mean? idk.",
        elements: [
            "Heavy",
            "Shiny"
        ],
        rarity: "legendary",
        price: 1972
    }),
    "meru": constructCubeDefinition({
        author: "Kiosanna",
        name: "Hot Cube",
        description: "Damn... booba... hrng. (No correlation to a certain webseries :D)",
        elements: [
            "Wet",
            "Hot",
            "Haunted"
        ],
        rarity: "gold",
        price: 1907207,
        quarkPrice: 927
    }),
    "duck": constructCubeDefinition({
        author: "Kiosanna",
        name: "Duck Cube",
        description: "El pato!",
        elements: [
            "Wet",
            "Light",
            "Organic"
        ],
        rarity: "legendary",
        price: 1509
    }),
    "giraffe": constructCubeDefinition({
        author: "Kiosanna",
        name: "Giraffe Cube",
        description: "I can't even tell this is a giraffe. Where's its long neck?",
        elements: [
            "Organic",
            "Heavy"
        ],
        rarity: "rare",
        price: 159
    }),
    "sloth": constructCubeDefinition({
        author: "Kiosanna",
        name: "Sloth Cube",
        description: "No relation to the cardinal sin.",
        elements: [
            "Organic"
        ],
        rarity: "epic",
        price: 264
    }),
    "suit": constructCubeDefinition({
        author: "Gary & Parallaxx",
        name: "Suit Cube",
        description: "Be careful. Cube Collectors are using this cube to identify each other.",
        elements: [
            "Fabric",
            "Pure"
        ],
        rarity: "rare",
        price: 160
    }),
    "hollow": constructCubeDefinition({
        author: "AspectQuote",
        name: "Hollow Cube",
        description: "...",
        elements: [
            "Heavy",
            "Heavy"
        ],
        rarity: "cubic",
        price: 138176
    }),
    "servercustomcube": constructCubeDefinition({
        author: "AspectQuote",
        name: "Server Cube",
        description: "Joe Nutz",
        elements: [
            "Heavy",
            "Electronic"
        ],
        rarity: "cubic",
        price: 157179,
        quarkPrice: cubicSmallQuarkValue
    }),
    "flushed": constructCubeDefinition({
        author: "AspectQuote",
        name: "Flushed Cube",
        description: "😳",
        elements: [
            "Organic"
        ],
        rarity: "epic",
        price: 201
    }),
    "supercooled": constructCubeDefinition({
        author: "AspectQuote",
        name: "Supercooled Cube",
        description: "Cold Cold Cold!",
        elements: [
            "Cold",
            "Cold",
            "Cold"
        ],
        rarity: "cubic",
        price: 16424
    }),
    "venus": constructCubeDefinition({
        author: "Axleon",
        name: "Venus Cube",
        description: "Y'know what venus rhymes with?",
        elements: [
            "Hot",
            "Hot",
            "Wet",
            "Poisonous"
        ],
        rarity: "cubic",
        price: 15028,
        quarkPrice: cubicSmallQuarkValue
    }),
    "coral": constructCubeDefinition({
        author: "Izqia",
        name: "Coral Cube",
        description: "bro its just coral stop looking into it ya friggin weirdo",
        elements: [
            "Wet",
            "Organic"
        ],
        rarity: "gold",
        price: 1974812,
        quarkPrice: 12
    }),
    "cub": constructCubeDefinition({
        author: "Kiosanna, Edits by AspectQuote",
        name: "Cub Cube",
        description: "How many cubs could a cub cube cub if a cub cube could cub cubs?",
        elements: [
            "Organic",
            "Light"
        ],
        rarity: "uncommon",
        price: 4
    }),
    "fox": constructCubeDefinition({
        author: "Kiosanna",
        name: "Fox Cube",
        description: "I don't know what it says",
        elements: [
            "Organic",
            "Heavy"
        ],
        rarity: "uncommon",
        price: 5
    }),
    "koala": constructCubeDefinition({
        author: "Kiosanna, Edits by AspectQuote",
        name: "Koala Cube",
        description: "Vicious as shit ngl man",
        elements: [
            "Organic",
            "Light"
        ],
        rarity: "epic",
        price: 287
    }),
    "cubeofccc": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube of Cube Collector Classic",
        description: "Only real ones know.",
        elements: [
            "Plastic",
            "Heavy",
            "Ancient"
        ],
        rarity: "gold",
        price: 1749610,
        quarkPrice: 13
    }),
    "axolotl": constructCubeDefinition({
        author: "Kiosanna, Edits by AspectQuote",
        name: "Axolotl Cube",
        description: "Its like a friggin' space alien lookin' thing!",
        elements: [
            "Wet",
            "Slimy"
        ],
        rarity: "relic",
        price: 1602
    }),
    "speaker": constructCubeDefinition({
        author: "AspectQuote",
        name: "Bass Boosted Cube",
        description: "BMMMMMMMMMMMMMMMMMMM BMMMMMMMMMMMMMMMMMMMMM",
        elements: [
            "Heavy",
            "Makes-Noise",
            "Electronic"
        ],
        rarity: "uncommon",
        price: 3
    }),
    "deepsea": constructCubeDefinition({
        author: "AspectQuote",
        name: "Deep Sea Cube",
        description: "It comes from the deepest trenches of the ocean...",
        elements: [
            "Wet",
            "Magnetic",
            "Ancient"
        ],
        rarity: "relic",
        price: 1244
    }),
    "spartan": constructCubeDefinition({
        author: "AspectQuote",
        name: "Spartan Cube",
        description: "An undeniably skilled warrior cube... well... about as skilled as an inanimate object can be.",
        elements: [
            "Heavy",
            "Magnetic"
        ],
        rarity: "epic",
        price: 204
    }),
    "superheated": constructCubeDefinition({
        author: "AspectQuote",
        name: "Superheated Cube",
        description: "Hot Hot Hot!",
        elements: [
            "Hot",
            "Hot",
            "Hot"
        ],
        rarity: "cubic",
        price: 16242
    }),
    "cow": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cow Cube",
        description: "You know.. its almost as fat as YOUR MOM. (gottem)",
        elements: [
            "Organic",
            "Slimy"
        ],
        rarity: "uncommon",
        price: 5
    }),
    "desertcamo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Desert Camo Cube",
        description: "If this cube gets dropped on the beach or in a desert, you'll NEVER get it back!",
        elements: [
            "Fabric",
            "Plastic"
        ],
        rarity: "epic",
        price: 301
    }),
    "lenny": constructCubeDefinition({
        author: "AspectQuote",
        name: "Lenny Cube",
        description: "Heheh if you know, you know.",
        elements: [
            "Plastic",
            "Haunted"
        ],
        rarity: "special",
        price: 81236
    }),
    "melon": constructCubeDefinition({
        author: "AspectQuote",
        name: "Melon Cube",
        description: "It's the boneless jungle ham!",
        elements: [
            "Organic",
            "Edible"
        ],
        rarity: "epic",
        price: 225
    }),
    "pig": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pig Cube",
        description: "It doesn't smell great, but it makes an excellent companion!",
        elements: [
            "Organic",
            "Makes-Noise",
            "Slimy"
        ],
        rarity: "relic",
        price: 4371
    }),
    "ghost": constructCubeDefinition({
        author: "AspectQuote",
        name: "Ghost Cube",
        description: "Not to be confused with the 'Ghostly' cube",
        elements: [
            "Haunted",
            "Haunted",
            "Haunted",
            "Wet"
        ],
        rarity: "relic",
        price: 1002
    }),
    "sunset": constructCubeDefinition({
        author: "AspectQuote",
        name: "Sunset Cube",
        description: "A wonderful display of cube craftsmanship, if I do say so myself.",
        elements: [
            "Glass",
            "Light-Emitting"
        ],
        rarity: "special",
        price: 82022
    }),
    "greenradar": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Radar Cube",
        description: "Scanning for non-cube entities...",
        elements: [
            "Electronic",
            "Light-Emitting",
            "Makes-Noise"
        ],
        rarity: "relic",
        price: 1444
    }),
    "pensive": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pensive Cube",
        description: "😔",
        elements: [
            "Organic",
            "Haunted"
        ],
        rarity: "relic",
        price: 1233
    }),
    "bash": constructCubeDefinition({
        author: "AspectQuote",
        name: "Bash Cube",
        description: "I use arch btw",
        elements: [
            "Electronic",
            "Heavy"
        ],
        rarity: "uncommon",
        price: 11
    }),
    "tarot1": constructCubeDefinition({
        author: "AspectQuote",
        name: "0 - The Fool",
        description: "One who is on a journey to learn of and achieve enlightenment and fulfillment.",
        elements: [
            "Painted",
            "Plastic"
        ],
        price: 9
    }),
    "tarot2": constructCubeDefinition({
        author: "AspectQuote",
        name: "I - The Magician",
        description: "The Symbol of Power and Potential",
        elements: [
            "Painted",
            "Plastic"
        ],
        price: 13
    }),
    "tarot3": constructCubeDefinition({
        author: "AspectQuote",
        name: "II - The High Priestess",
        description: "The Symbol of Divine Law",
        elements: [
            "Painted",
            "Plastic"
        ],
        price: 15
    }),
    "tarot4": constructCubeDefinition({
        author: "AspectQuote",
        name: "III - The Empress",
        description: "The Symbol of Power over Life",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "uncommon",
        price: 35
    }),
    "tarot5": constructCubeDefinition({
        author: "AspectQuote",
        name: "IV - The Emperor",
        description: "The Symbol of Unyielding Power",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "uncommon",
        price: 44
    }),
    "tarot6": constructCubeDefinition({
        author: "AspectQuote",
        name: "V - The Heirophant",
        description: "The Symbol of the bridge between heaven and earth",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "uncommon",
        price: 51
    }),
    "tarot7": constructCubeDefinition({
        author: "AspectQuote",
        name: "VI - The Lovers",
        description: "The Symbol of Unity and Peace.",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "rare",
        price: 77
    }),
    "tarot8": constructCubeDefinition({
        author: "AspectQuote",
        name: "VII - The Chariot",
        description: "The Symbol of Self-Control",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "rare",
        price: 94
    }),
    "tarot9": constructCubeDefinition({
        author: "AspectQuote",
        name: "VIII - Justice",
        description: "The Symbol of Equity",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "rare",
        price: 102
    }),
    "tarot10": constructCubeDefinition({
        author: "AspectQuote",
        name: "IX - The Hermit",
        description: "The Symbol of Prudence and Betrayal",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "epic",
        price: 244
    }),
    "tarot11": constructCubeDefinition({
        author: "AspectQuote",
        name: "X - The Wheel Of Fortune",
        description: "The Symbol of Randomness and Fate",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "epic",
        price: 251
    }),
    "tarot12": constructCubeDefinition({
        author: "AspectQuote",
        name: "XI - Strength",
        description: "The Symbol of Raw Power",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "epic",
        price: 263
    }),
    "tarot13": constructCubeDefinition({
        author: "AspectQuote",
        name: "XII - The Hanged Man",
        description: "The Symbol of Self-Sacrifice",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "legendary",
        price: 1257
    }),
    "tarot14": constructCubeDefinition({
        author: "AspectQuote",
        name: "XIII - Death",
        description: "The Symbol of the End",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "legendary",
        price: 1299
    }),
    "tarot15": constructCubeDefinition({
        author: "AspectQuote",
        name: "XIV - Temperance",
        description: "The Symbol of Frugality",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "legendary",
        price: 1352
    }),
    "tarot16": constructCubeDefinition({
        author: "AspectQuote",
        name: "XV - The Devil",
        description: "The Symbol of Violence",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "relic",
        price: 13062
    }),
    "tarot17": constructCubeDefinition({
        author: "AspectQuote",
        name: "XVI - The Tower",
        description: "The Symbol of Destruction and Misfortune",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "relic",
        price: 14122
    }),
    "tarot18": constructCubeDefinition({
        author: "AspectQuote",
        name: "XVIII - The Star",
        description: "The Symbol of Theft and Abandonment",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "relic",
        price: 15204
    }),
    "tarot19": constructCubeDefinition({
        author: "AspectQuote",
        name: "XIX - The Moon",
        description: "The Symbol of a Hidden Threat",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "cubic",
        price: 142249,
        quarkPrice: 12
    }),
    "tarot20": constructCubeDefinition({
        author: "AspectQuote",
        name: "XX - The Sun",
        description: "The Symbol of Happiness and Contentment",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "cubic",
        price: 139283,
        quarkPrice: 8
    }),
    "tarot21": constructCubeDefinition({
        author: "AspectQuote",
        name: "XXI - Judgement",
        description: "The Symbol of Absolution",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "gold",
        price: 2492783,
        quarkPrice: 802
    }),
    "tarot22": constructCubeDefinition({
        author: "AspectQuote",
        name: "XXII - The World",
        description: "The Symbol of Assured Success",
        elements: [
            "Painted",
            "Plastic"
        ],
        rarity: "gold",
        price: 2258237,
        quarkPrice: 755
    }),
    "keya": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter A Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyb": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter B Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyc": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter C Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyd": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter D Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keye": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter E Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyf": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter F Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyg": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter G Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyh": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter H Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyi": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter I Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyj": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter J Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyk": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter K Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyl": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter L Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keym": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter M Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyn": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter N Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter O Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyp": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter P Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyq": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter Q Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyr": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter R Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keys": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter S Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyt": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter T Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyu": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter U Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyv": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter V Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyw": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter W Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyx": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter X Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyy": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter Y Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "keyz": constructCubeDefinition({
        author: "AspectQuote",
        name: "Letter Z Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionPrimaryRarity,
        price: characterCollectionCubePrice
    }),
    "key1": constructCubeDefinition({
        author: "AspectQuote",
        name: "Number 1 Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionSecondaryRarity,
        price: characterCollectionCubePrice
    }),
    "key2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Number 2 Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionSecondaryRarity,
        price: characterCollectionCubePrice
    }),
    "key3": constructCubeDefinition({
        author: "AspectQuote",
        name: "Number 3 Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionSecondaryRarity,
        price: characterCollectionCubePrice
    }),
    "key4": constructCubeDefinition({
        author: "AspectQuote",
        name: "Number 4 Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionSecondaryRarity,
        price: characterCollectionCubePrice
    }),
    "key5": constructCubeDefinition({
        author: "AspectQuote",
        name: "Number 5 Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionSecondaryRarity,
        price: characterCollectionCubePrice
    }),
    "key6": constructCubeDefinition({
        author: "AspectQuote",
        name: "Number 6 Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionSecondaryRarity,
        price: characterCollectionCubePrice
    }),
    "key7": constructCubeDefinition({
        author: "AspectQuote",
        name: "Number 7 Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionSecondaryRarity,
        price: characterCollectionCubePrice
    }),
    "key8": constructCubeDefinition({
        author: "AspectQuote",
        name: "Number 8 Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionSecondaryRarity,
        price: characterCollectionCubePrice
    }),
    "key9": constructCubeDefinition({
        author: "AspectQuote",
        name: "Number 9 Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionSecondaryRarity,
        price: characterCollectionCubePrice
    }),
    "key0": constructCubeDefinition({
        author: "AspectQuote",
        name: "Number 0 Cube",
        description: "",
        elements: [
            "Glass",
            "Plastic"
        ],
        rarity: characterCollectionSecondaryRarity,
        price: characterCollectionCubePrice
    }),
    "rainbowcircuit": constructCubeDefinition({
        author: "Sdoma",
        name: "Rainbow Circuit",
        description: "It's a party!",
        elements: [
            "Hot",
            "Cold",
            "Electronic",
            "Magnetic"
        ],
        rarity: "special",
        price: 247388,
        quarkPrice: 150
    }),
    "breathingcircuit": constructCubeDefinition({
        author: "Sdoma",
        name: "Breathing Circuit",
        description: "It's glowing and then it's not!",
        elements: [
            "Electronic",
            "Light-Emitting"
        ],
        rarity: "special",
        price: 255222,
        quarkPrice: 150
    }),
    "expandingcircuit": constructCubeDefinition({
        author: "Sdoma",
        name: "Expanding Circuit",
        description: "It's circuit-ing in multiple directions!",
        elements: [
            "Electronic",
            "Light-Emitting"
        ],
        rarity: "special",
        price: 250000,
        quarkPrice: 150
    }),
    "shortcircuit": constructCubeDefinition({
        author: "Sdoma",
        name: "Short Circuit",
        description: "BZZZZZBT!",
        elements: [
            "Electronic",
            "Light-Emitting"
        ],
        rarity: "special",
        price: 250000,
        quarkPrice: 150
    }),
    "circuit": constructCubeDefinition({
        author: "Sdoma",
        name: "Circuit",
        description: "It goes round and round...",
        elements: [
            "Magnetic",
            "Electronic"
        ],
        rarity: "special",
        price: 276111,
        quarkPrice: 150
    }),
    "blackcircuit": constructCubeDefinition({
        author: "Sdoma",
        name: "Black Circuit",
        description: "\"Honestly, i didnt know what to make, so i did this and i don't regret it.\" -sdoma",
        elements: [
            "Electronic",
            "Light-Emitting"
        ],
        rarity: "special",
        price: 234333,
        quarkPrice: 150
    }),
    "etchedcircuit": constructCubeDefinition({
        author: "Sdoma",
        name: "Etched Circuit",
        description: "\"Honestly, i didnt know what to make, so i did this and i don't regret it.\" -sdoma",
        elements: [
            "Electronic",
            "Light-Emitting"
        ],
        rarity: "special",
        price: 304833,
        quarkPrice: 150
    }),
    "orbitingcircuit": constructCubeDefinition({
        author: "Sdoma",
        name: "Orbiting Circuit",
        description: "\"Honestly, i didnt know what to make, so i did this and i don't regret it.\" -sdoma",
        elements: [
            "Electronic",
            "Light-Emitting"
        ],
        rarity: "special",
        price: 229111,
        quarkPrice: 150
    }),
    "signaturecircuit": constructCubeDefinition({
        author: "Sdoma",
        name: "Signature Circuit",
        description: "\"Honestly, i didnt know what to make, so i did this and i don't regret it.\" -sdoma",
        elements: [
            "Electronic",
            "Light-Emitting"
        ],
        rarity: "special",
        price: 344000,
        quarkPrice: 150
    }),
    "storm": constructCubeDefinition({
        author: "Parallaxx",
        name: "Storm Cube",
        description: "Yo. You scairt o' da tunda?!",
        elements: [
            "Wet",
            "Hot"
        ],
        rarity: "gold",
        price: 2585139,
        quarkPrice: 205
    }),
    "tornado": constructCubeDefinition({
        author: "Parallaxx",
        name: "Tornado Cube",
        description: "Well there goes your farm!",
        elements: [
            "Wet",
            "Painted"
        ],
        rarity: "cubic",
        price: 152_568
    }),
    "volcano": constructCubeDefinition({
        author: "Parallaxx",
        name: "Volcano Cube",
        description: "Hawt Hawt Lavaaa",
        elements: [
            "Hot",
            "Stony"
        ],
        rarity: "relic",
        price: 18751
    }),
    "meteor": constructCubeDefinition({
        author: "Parallaxx",
        name: "Meteor Cube",
        description: "Is that a bird? Is it a plane? Nope. Big rock comin to kill you.",
        elements: [
            "Heavy",
            "Stony"
        ],
        rarity: "legendary",
        price: 1274
    }),
    "ufolaser": constructCubeDefinition({
        author: "Parallaxx",
        name: "UFO Cube",
        description: "BZZZZAP!",
        elements: [
            "Electronic",
            "Hot"
        ],
        rarity: "epic",
        price: 289
    }),
    "cyclone": constructCubeDefinition({
        author: "Parallaxx",
        name: "Cyclone Cube",
        description: "His name is genome soldier",
        elements: [
            "Wet",
            "Painted"
        ],
        rarity: "rare",
        price: 147
    }),
    "earthquake": constructCubeDefinition({
        author: "Parallaxx",
        name: "Earthquake Cube",
        description: "It's shook!",
        elements: [
            "Heavy",
            "Makes-Noise"
        ],
        rarity: "uncommon",
        price: 27
    }),
    "blackhole": constructCubeDefinition({
        author: "Parallaxx",
        name: "Black Hole Cube",
        description: "This thing sucks more than your MOM!",
        elements: [
            "Heavy",
            "Dull"
        ],
        price: 9
    }),
    "kekw": constructCubeDefinition({
        author: "AspectQuote",
        name: "KekW Cube",
        description: "EEEAHAHAHAA! EHHNOO!",
        elements: [
            "Dull",
            "Painted"
        ],
        price: 14
    }),
    "5head": constructCubeDefinition({
        author: "AspectQuote",
        name: "5Head Cube",
        description: "How mfs feel after sniping jackpot",
        elements: [
            "Painted",
            "Dull"
        ],
        rarity: "uncommon",
        price: 20
    }),
    "monkaw": constructCubeDefinition({
        author: "AspectQuote",
        name: "MonkaW Cube",
        description: "uh ohhh...",
        elements: [
            "Electronic",
            "Haunted"
        ],
        rarity: "rare",
        price: 152
    }),
    "pepehmm": constructCubeDefinition({
        author: "AspectQuote",
        name: "PepeHmm Cube",
        description: "Hmmmmmmm....",
        elements: [
            "Organic",
            "Electronic"
        ],
        rarity: "epic",
        price: 157
    }),
    "popcat": constructCubeDefinition({
        author: "AspectQuote",
        name: "PopCat Cube",
        description: "*pop* *pop* *pop*",
        elements: [
            "Organic",
            "Makes-Noise",
            "Fresh"
        ],
        rarity: "legendary",
        price: 1482
    }),
    "pepega": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pepega Cube",
        description: "Yeah I will totally give you 999999 Quarks",
        elements: [
            "Dull",
            "Haunted"
        ],
        rarity: "relic",
        price: 11084
    }),
    "pepelaugh": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pepelaugh Cube",
        description: "Kehehehe",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "cubic",
        price: 160783,
        quarkPrice: cubicSmallQuarkValue
    }),
    "pepepoggers": constructCubeDefinition({
        author: "AspectQuote",
        name: "Poggers Cube",
        description: "POGGERS!",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "gold",
        price: 1882574,
        quarkPrice: 712
    }),
    "ayaya": constructCubeDefinition({
        author: "AspectQuote",
        name: "Ayaya Cube",
        description: "Really scraping the bottom of the barrel, aren't we?",
        elements: [
            "Shiny",
            "Plastic"
        ],
        price: 22
    }),
    "ezemote": constructCubeDefinition({
        author: "AspectQuote",
        name: "EZ Cube",
        description: "TOO EZ!",
        elements: [
            "Organic",
            "Fabric"
        ],
        rarity: "cubic",
        price: 150282
    }),
    "pepel": constructCubeDefinition({
        author: "AspectQuote",
        name: "PepeL Cube",
        description: "The lowest effort possible.",
        elements: [
            "Organic",
            "Electronic"
        ],
        rarity: "epic",
        price: 293
    }),
    "pogemote": constructCubeDefinition({
        author: "AspectQuote",
        name: "PogCube",
        description: "p-pog?",
        elements: [
            "Makes-Noise",
            "Wet"
        ],
        rarity: "uncommon",
        price: 30
    }),
    "sadgecube": constructCubeDefinition({
        author: "AspectQuote",
        name: "Sadge Cube",
        description: "He seems pretty sad to have been turned into a cube.",
        elements: [
            "Fresh",
            "Haunted"
        ],
        rarity: "relic",
        price: 10270
    }),
    "wickedemote": constructCubeDefinition({
        author: "AspectQuote",
        name: "WICKED Cube",
        description: "totally WICKED, super COOL even",
        elements: [
            "Organic",
            "Fresh"
        ],
        rarity: "legendary",
        price: 1902
    }),
    "yepemote": constructCubeDefinition({
        author: "AspectQuote",
        name: "YEP Cube",
        description: "YEP. No effort required.",
        elements: [
            "Electronic",
            "Haunted"
        ],
        rarity: "rare",
        price: 132
    }),
    "freaky": constructCubeDefinition({
        author: "Josh Lain",
        name: "Freaky Cube",
        description: "It seems to be old, eroded even...",
        elements: [
            "Ancient",
            "Stony"
        ],
        price: 14
    }),
    "pumpkin": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pumpkin Cube",
        description: "Pum-Pum Pumpkeen!",
        elements: [
            "Organic",
            "Fresh"
        ],
        price: 17
    }),
    "minoscube": constructCubeDefinition({
        author: "AspectQuote",
        name: "Prime Cube",
        properName: true,
        description: "PREPARE THYSELF.",
        elements: [
            "Haunted",
            "Heavy"
        ],
        rarity: "cubic",
        price: 276939
    }),
    "mourning": constructCubeDefinition({
        author: "AspectQuote",
        name: "Mourning Cube",
        description: "Heh heh... Mourning Wood... heh",
        elements: [
            "Organic",
            "Haunted"
        ],
        rarity: "cubic",
        price: 259914
    }),
    "jackolantern1": constructCubeDefinition({
        author: "AspectQuote",
        name: "Jack O' Lantern Cube",
        description: "Ready for the season?",
        elements: [
            "Organic",
            "Painted"
        ],
        rarity: "uncommon",
        price: 26
    }),
    "jackolantern2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Jack O' Lantern Cube",
        description: "Ready for the season?",
        elements: [
            "Organic",
            "Painted"
        ],
        rarity: "uncommon",
        price: 26
    }),
    "jackolantern3": constructCubeDefinition({
        author: "AspectQuote",
        name: "Jack O' Lantern Cube",
        description: "Ready for the season?",
        elements: [
            "Organic",
            "Painted"
        ],
        rarity: "uncommon",
        price: 26
    }),
    "rotten": constructCubeDefinition({
        author: "Josh Lain",
        name: "Rotten Cube",
        description: "Yeah dude. Super tasty!",
        elements: [
            "Organic",
            "Ancient"
        ],
        rarity: "rare",
        price: 64
    }),
    "hunkofmeat": constructCubeDefinition({
        author: "Josh Lain",
        name: "A Hunk of Meat",
        description: "Looks like someone forgot the de-bone the meat again!",
        elements: [
            "Organic",
            "Fresh"
        ],
        rarity: "rare",
        price: 81
    }),
    "candle": constructCubeDefinition({
        author: "Josh Lain",
        name: "Candle Cube",
        description: "The melting wax is smooth and warm to the touch... but there is no flame?",
        elements: [
            "Hot",
            "Light"
        ],
        rarity: "epic",
        price: 240
    }),
    "cubeofmanyfaces": constructCubeDefinition({
        author: "Josh Lain",
        name: "Cube of Many Faces",
        description: ":D :( :|",
        elements: [
            "Organic",
            "Heavy"
        ],
        rarity: "epic",
        price: 255
    }),
    "desolate": constructCubeDefinition({
        author: "Josh Lain",
        name: "Desolate Cube",
        description: "Society was crushed...",
        elements: [
            "Ancient",
            "Cold"
        ],
        rarity: "relic",
        price: 15028
    }),
    "lurking": constructCubeDefinition({
        author: "Josh Lain",
        name: "Lurking Cube",
        description: "If you stare at the dark for long enough, it just might start staring back.",
        elements: [
            "Ancient",
            "Cold"
        ],
        rarity: "relic",
        price: 17313
    }),
    "monolithic": constructCubeDefinition({
        author: "Josh Lain",
        name: "Monolithic Cube",
        description: "It's scanning for something we can't see.",
        elements: [
            "Electronic",
            "Cold",
            "Monolithic"
        ],
        rarity: "cubic",
        price: 257827
    }),
    "poltergeist": constructCubeDefinition({
        author: "Josh Lain",
        name: "Poltergeist Cube",
        description: "A mischievous spirit.",
        elements: [
            "Haunted",
            "Pure"
        ],
        rarity: "epic",
        price: 294
    }),
    "4dpumpkin": constructCubeDefinition({
        author: "AspectQuote",
        name: "4D Pumpkin Cube",
        description: "A pumpkin spread across all four dimensions!",
        elements: [
            "Organic",
            "Fresh"
        ],
        rarity: "gold",
        price: 3287235,
        quarkPrice: 582
    }),
    "greenhazmat": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Hazmat Cube",
        description: "Did you know that 'HazMat' actually means 'Hazardous Materials'?",
        elements: [
            "Plastic",
            "Glass"
        ],
        price: 12
    }),
    "redhazmat": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Hazmat Cube",
        description: "Did you know that 'HazMat' actually means 'Hazardous Materials'?",
        elements: [
            "Plastic",
            "Glass"
        ],
        price: 13
    }),
    "yellowhazmat": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Hazmat Cube",
        description: "2319! 2319!",
        elements: [
            "Plastic",
            "Glass"
        ],
        price: 14
    }),
    "tcore": constructCubeDefinition({
        author: "AspectQuote",
        name: "Thorium Core Cube",
        description: "Surprisingly Heavy!",
        elements: [
            "Electronic",
            "Heavy",
            "Stony"
        ],
        rarity: "uncommon",
        price: 28
    }),
    "ucore": constructCubeDefinition({
        author: "AspectQuote",
        name: "Uranium Core Cube",
        description: "Pretty heavy...",
        elements: [
            "Poisonous",
            "Electronic",
            "Heavy"
        ],
        rarity: "uncommon",
        price: 29
    }),
    "kunziteore": constructCubeDefinition({
        author: "AspectQuote",
        name: "Kunzite Ore Cube",
        description: "Fresh from the earth, considering it is billions of years old.",
        elements: [
            "Stony",
            "Heavy"
        ],
        rarity: "epic",
        price: 285
    }),
    "iridiumore": constructCubeDefinition({
        author: "AspectQuote",
        name: "Iridium Ore Cube",
        description: "Fresh from the earth, considering it is billions of years old.",
        elements: [
            "Stony",
            "Heavy"
        ],
        rarity: "epic",
        price: 280
    }),
    "radonore": constructCubeDefinition({
        author: "AspectQuote",
        name: "Radon Ore Cube",
        description: "Fresh from the earth, considering it is billions of years old.",
        elements: [
            "Stony",
            "Heavy"
        ],
        rarity: "epic",
        price: 202
    }),
    "pulsingalien": constructCubeDefinition({
        author: "Josh Lain",
        name: "Pulsing Alien Cube",
        description: "Is it... alive??",
        elements: [
            "Organic",
            "Haunted"
        ],
        rarity: "relic",
        price: 13838
    }),
    "radium": constructCubeDefinition({
        author: "Josh Lain",
        name: "Radium Cube",
        description: "Heavy and Deadly!",
        elements: [
            "Heavy",
            "Heavy",
            "Poisonous"
        ],
        rarity: "cubic",
        price: 122832
    }),
    "hanz": constructCubeDefinition({
        author: "AspectQuote",
        name: "Hanz Cube",
        description: "Imminent danger approaches.",
        elements: [
            "Plastic",
            "Haunted",
            "Glass"
        ],
        rarity: "gold",
        price: 2498267,
        quarkPrice: 598
    }),
    "ionizing1": constructCubeDefinition({
        author: "Josh Lain",
        name: "Ionizing Radiation Cube",
        description: "You feel a little tingly.",
        elements: [
            "Heavy",
            "Hot"
        ],
        rarity: "rare",
        price: 122
    }),
    "ionizing2": constructCubeDefinition({
        author: "Josh Lain",
        name: "Irradiated Cube",
        description: "It feels a little tingly.",
        elements: [
            "Heavy",
            "Hot"
        ],
        rarity: "rare",
        price: 158
    }),
    "hazneustar": constructCubeDefinition({
        author: "Josh Lain",
        name: "Unstable Neutron Cube",
        description: "Spiraling away into infinity...",
        elements: [
            "Hot",
            "Hard"
        ],
        rarity: "relic",
        price: 17298
    }),
    "hazbarrel": constructCubeDefinition({
        author: "Aspect & Ya Boi Jimmy",
        name: "Hazardous Barrel Cube",
        description: "Heavy and toxic!",
        elements: [
            "Heavy",
            "Poisonous",
            "Poisonous"
        ],
        rarity: "cubic",
        price: 188274
    }),
    "pinkcandycane": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Candy Cane Cube",
        description: "It's a CCC! (Candy Cane Cube)",
        elements: [
            "Shiny",
            "Edible",
            "Pure"
        ],
        price: 12
    }),
    "bluecandycane": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Candy Cane Cube",
        description: "It's a CCC! (Candy Cane Cube)",
        elements: [
            "Shiny",
            "Edible",
            "Pure"
        ],
        price: 13
    }),
    "greencandycane": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Candy Cane Cube",
        description: "It's a CCC! (Candy Cane Cube)",
        elements: [
            "Shiny",
            "Edible",
            "Pure"
        ],
        price: 14
    }),
    "redcandycane": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Candy Cane Cube",
        description: "It's a CCC! (Candy Cane Cube)",
        elements: [
            "Shiny",
            "Edible",
            "Pure"
        ],
        price: 15
    }),
    "bluegift": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Gift Cube",
        description: "What could be inside?",
        elements: [
            "Heavy",
            "Painted",
            "Light"
        ],
        rarity: "uncommon",
        price: 30
    }),
    "redgift": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Gift Cube",
        description: "A red gift! Don't open it before christmas!",
        elements: [
            "Heavy",
            "Painted",
            "Light"
        ],
        rarity: "uncommon",
        price: 31
    }),
    "joshpresent": constructCubeDefinition({
        author: "Josh Lain",
        name: "Present Cube",
        description: "A present is a gift but more awesome!",
        elements: [
            "Heavy",
            "Heavy",
            "Painted"
        ],
        rarity: "rare",
        price: 106
    }),
    "festivegreen": constructCubeDefinition({
        author: "AspectQuote",
        name: "Festive Green Cube",
        description: "It's like... a hollow, festive piece of plastic!",
        elements: [
            "Plastic",
            "Light-Emitting"
        ],
        rarity: "epic",
        price: 272
    }),
    "reindeer": constructCubeDefinition({
        author: "Kiosanna",
        name: "Reindeer Cube",
        description: "The #1 skyway transportation system during the month of december!",
        elements: [
            "Organic",
            "Haunted"
        ],
        rarity: "legendary",
        price: 1548
    }),
    "cookie": constructCubeDefinition({
        author: "Josh Lain",
        name: "Cookie Cube",
        description: "Noms!",
        elements: [
            "Organic",
            "Edible",
            "Fresh"
        ],
        rarity: "legendary",
        price: 1601
    }),
    "santa": constructCubeDefinition({
        author: "AspectQuote",
        name: "Santa Cube",
        description: "Ho ho ho! Merry Cubesmas!",
        elements: [
            "Heavy",
            "Heavy",
            "Organic"
        ],
        rarity: "relic",
        price: 18083
    }),
    "rudolph": constructCubeDefinition({
        author: "Kiosanna",
        name: "Special Reindeer Cube",
        description: "10/10, Will guide your sleigh",
        elements: [
            "Light-Emitting"
        ],
        rarity: "cubic",
        price: 140281
    }),
    "festiveimpossible": constructCubeDefinition({
        author: "Josh Lain",
        name: "Festive Impossible Cube",
        description: "It's.. impossibly festive!",
        elements: [
            "Shiny",
            "Light-Emitting"
        ],
        rarity: "gold",
        price: 2300214,
        quarkPrice: 786
    }),
    "festiveocta": constructCubeDefinition({
        author: "Josh Lain",
        name: "Festive Octacube",
        properName: true,
        description: "8 Christmas Colored Cubes!?",
        elements: [
            "Heavy",
            "Plastic"
        ],
        rarity: "gold",
        price: 2293472,
        quarkPrice: 820
    }),
    "snowman": constructCubeDefinition({
        author: "Philosoraptorus & Aspect",
        name: "Snowman Cube",
        properName: true,
        description: "As alive as he can be",
        elements: [
            "Cold",
            "Wet",
            "Fabric"
        ],
        rarity: "gold",
        price: 2593472,
        quarkPrice: 820
    }),
    "bluegrinning": constructCubeDefinition({
        author: "Kiosanna",
        name: "Blue Grinning Cube",
        description: "Say cheese!",
        elements: [
            "Plastic",
            "Haunted"
        ],
        price: 13
    }),
    "greengrinning": constructCubeDefinition({
        author: "Kiosanna",
        name: "Green Grinning Cube",
        description: "Say cheese!",
        elements: [
            "Plastic",
            "Haunted"
        ],
        price: 14
    }),
    "redgrinning": constructCubeDefinition({
        author: "Kiosanna",
        name: "Red Grinning Cube",
        description: "Say cheese!",
        elements: [
            "Plastic",
            "Haunted"
        ],
        price: 15
    }),
    "duckling": constructCubeDefinition({
        author: "Kiosanna",
        name: "Duckling Cube",
        description: "Say cheese!",
        elements: [
            "Organic"
        ],
        rarity: "uncommon",
        price: 27
    }),
    "pufferfish": constructCubeDefinition({
        author: "Kiosanna",
        name: "Pufferfish Cube",
        description: "Pokey and Spiney!",
        elements: [
            "Organic",
            "Wet"
        ],
        rarity: "uncommon",
        price: 21
    }),
    "goldenapple": constructCubeDefinition({
        author: "Josh Lain",
        name: "Golden Apple",
        description: "Somehow more common than regular apples!",
        elements: [
            "Edible",
            "Organic",
            "Heavy"
        ],
        rarity: "rare",
        price: 104
    }),
    "flatearth": constructCubeDefinition({
        author: "Nate Webber",
        name: "Flat Earth Cube",
        description: "Everyone knows that the earth is flat!",
        elements: [
            "Heavy",
            "Wet"
        ],
        rarity: "epic",
        price: 216
    }),
    "groovin": constructCubeDefinition({
        author: "Josh Lain",
        name: "Groovin Cube",
        description: "Woo Ha!",
        elements: [
            "Makes-Noise",
            "Hard"
        ],
        rarity: "legendary",
        price: 1836
    }),
    "franklin": constructCubeDefinition({
        author: "Sdoma",
        name: "Franklin",
        properName: true,
        description: "The Franklin",
        elements: [
            "Haunted",
            "Hard"
        ],
        rarity: "relic",
        price: 13727
    }),
    "jail": constructCubeDefinition({
        author: "Josh Lain",
        name: "Jail Cube",
        description: "Aspect after adding 100000 copyrighted cubes",
        elements: [
            "Heavy",
            "Magnetic"
        ],
        rarity: "relic",
        price: 12942
    }),
    "sandstorm": constructCubeDefinition({
        author: "Josh Lain",
        name: "Sandstorm Cube",
        description: "Da Rude Sandstorm?!",
        elements: [
            "Ancient",
            "Glass"
        ],
        rarity: "relic",
        price: 12083
    }),
    "sewage": constructCubeDefinition({
        author: "Josh Lain",
        name: "Sewage Cube",
        description: "Yuck.",
        elements: [
            "Organic",
            "Slimy",
            "Reeking"
        ],
        rarity: "relic",
        price: 10013
    }),
    "staring": constructCubeDefinition({
        author: "Philosoraptorus",
        name: "Ironic Cube",
        description: "0_0",
        elements: [
            "Haunted",
            "Heavy"
        ],
        rarity: "relic",
        price: 14027
    }),
    "chemicalhazard": constructCubeDefinition({
        author: "Philosoraptorus",
        name: "Chemical Hazard Cube",
        description: "Hazardous! To! Your! Health!",
        elements: [
            "Poisonous",
            "Dull"
        ],
        rarity: "relic",
        price: 13228
    }),
    "bulletproofglass": constructCubeDefinition({
        author: "AspectQuote",
        name: "Bulletproof Glass Cube",
        description: "It's like stronk glass.",
        elements: [
            "Glass",
            "Glass",
            "Magnetic",
            "Hard"
        ],
        rarity: "relic",
        price: 12373
    }),
    "bluemonolithic": constructCubeDefinition({
        author: "Josh Lain",
        name: "Blue Monolithic Cube",
        description: "...?",
        elements: [
            "Heavy",
            "Magnetic",
            "Electronic",
            "Monolithic"
        ],
        rarity: "cubic",
        price: 170777
    }),
    "brownmonolithic": constructCubeDefinition({
        author: "Josh Lain",
        name: "Brown Monolithic Cube",
        description: "...?",
        elements: [
            "Heavy",
            "Magnetic",
            "Electronic",
            "Monolithic"
        ],
        rarity: "cubic",
        price: 170777,
        quarkPrice: cubicSmallQuarkValue
    }),
    "cyanmonolithic": constructCubeDefinition({
        author: "Josh Lain",
        name: "Cyan Monolithic Cube",
        description: "...?",
        elements: [
            "Heavy",
            "Magnetic",
            "Electronic",
            "Monolithic"
        ],
        rarity: "cubic",
        price: 170777
    }),
    "goldmonolithic": constructCubeDefinition({
        author: "Josh Lain",
        name: "Golden Monolithic Cube",
        description: "...?",
        elements: [
            "Heavy",
            "Magnetic",
            "Electronic",
            "Monolithic"
        ],
        rarity: "cubic",
        price: 170777
    }),
    "purplemonolithic": constructCubeDefinition({
        author: "Josh Lain",
        name: "Purple Monolithic Cube",
        description: "...?",
        elements: [
            "Heavy",
            "Magnetic",
            "Electronic",
            "Monolithic"
        ],
        rarity: "cubic",
        price: 170777
    }),
    "redmonolithic": constructCubeDefinition({
        author: "Josh Lain",
        name: "Red Monolithic Cube",
        description: "...?",
        elements: [
            "Heavy",
            "Magnetic",
            "Electronic",
            "Monolithic"
        ],
        rarity: "cubic",
        price: 170777,
        quarkPrice: cubicSmallQuarkValue
    }),
    "creambear": constructCubeDefinition({
        author: "Kiosanna",
        name: "Cream Bear Cube",
        description: "Zzzzzz...",
        elements: [
            "Organic",
            "Light"
        ],
        rarity: "gold",
        price: 1901273,
        quarkPrice: 441
    }),
    "desk": constructCubeDefinition({
        author: "Kiosanna",
        name: "Desk Cube",
        description: "Just... doing homework...",
        elements: [
            "Heavy",
            "Light-Emitting"
        ],
        rarity: "gold",
        price: 1882907,
        quarkPrice: 427
    }),
    "twirling": constructCubeDefinition({
        author: "Philosoraptorus",
        name: "Twirling Cube",
        description: "speeeeen",
        elements: [
            "Plastic",
            "Electronic"
        ],
        rarity: "rare",
        price: 118
    }),
    "vantablackfourdee": constructCubeDefinition({
        author: "Philosoraptorus",
        name: "Vantablack 4D Cube",
        description: "You have no idea how hard it was to paint this.",
        elements: [
            "Heavy",
            "Ancient"
        ],
        rarity: "gold",
        price: 2917240,
        quarkPrice: 459
    }),
    "xviremix": constructCubeDefinition({
        author: "Trap Blake",
        name: "XIII Remixed",
        description: "THE DEVIIIIIL!",
        elements: [
            "Plastic",
            "Haunted"
        ],
        rarity: "uncommon",
        price: 22
    }),
    "abstractone": constructCubeDefinition({
        author: "Trap Blake",
        name: "Abstract Cube (Type 1)",
        description: "Cubelo Picasso painted this himself.",
        elements: [
            "Plastic",
            "Dull"
        ],
        price: 14
    }),
    "abstracttwo": constructCubeDefinition({
        author: "Trap Blake",
        name: "Abstract Cube (Type 2)",
        description: "Cubelo Picasso painted this himself.",
        elements: [
            "Plastic",
            "Dull"
        ],
        price: 16
    }),
    "pulsar": constructCubeDefinition({
        author: "Josh Lain",
        name: "Pulsar Cube",
        description: "Ah hell naw they put the neutron star in the cube!",
        elements: [
            "Light-Emitting",
            "Heavy"
        ],
        rarity: "relic",
        price: 5829
    }),
    "lunarflare": constructCubeDefinition({
        author: "Josh Lain",
        name: "Lunar Flare Cube",
        description: "The end of times",
        elements: [
            "Light-Emitting",
            "Magnetic"
        ],
        rarity: "legendary",
        price: 1688
    }),
    "abstractthree": constructCubeDefinition({
        author: "I Don't Know His Name He Never Told Me :((",
        name: "Abstract Cube (Type 3)",
        description: "Cubelo Picasso painted this himself.",
        elements: [
            "Plastic",
            "Dull"
        ],
        price: 13
    }),
    "celebratory": constructCubeDefinition({
        author: "Trap Blake",
        name: "Celebratory Cube",
        description: "Tada!",
        elements: [
            "Hot",
            "Painted"
        ],
        rarity: "epic",
        price: 229
    }),
    "lasertag": constructCubeDefinition({
        author: "Josh Lain",
        name: "Laser Tag Cube",
        description: "Pew Pew!",
        elements: [
            "Light-Emitting",
            "Electronic",
            "Magnetic"
        ],
        rarity: "relic",
        price: 12981
    }),
    "peekacube": constructCubeDefinition({
        author: "Philosoraptorus",
        name: "Peek-a-Cube",
        description: "Finally. A game that will keep the attention of a CCO player.",
        elements: [
            "Plastic",
            "Painted"
        ],
        rarity: "rare",
        price: 177
    }),
    "virginslayer": constructCubeDefinition({
        author: "Koipetal",
        name: "Virgin Slayer Cube",
        description: "He comin' for yo girl. Wyd?",
        elements: [
            "Organic",
            "Heavy",
            "Heavy",
            "Haunted"
        ],
        rarity: "gold",
        price: 1290284,
        quarkPrice: 602
    }),
    "raccoontwo": constructCubeDefinition({
        author: "Kiosanna",
        name: "Raccoon Cube 2",
        description: "Racc Revamped!",
        elements: [
            "Organic",
            "Wet"
        ],
        rarity: "cubic",
        price: 140028
    }),
    "ofthewatchers": constructCubeDefinition({
        author: "Pumpkin",
        name: "Cube of The Watchers",
        description: "They act upon nothing.",
        elements: [
            "Haunted",
            "Hard"
        ],
        rarity: "cubic",
        price: 168582
    }),
    "mouth": constructCubeDefinition({
        author: "Mr. Lingerman",
        name: "Mouth Cube",
        description: "Om nom nom. That was delicious!",
        elements: [
            "Organic",
            "Slimy"
        ],
        rarity: "epic",
        price: 277
    }),
    "weirdbox": constructCubeDefinition({
        author: "Mr. Lingerman",
        name: "Weird Box Cube",
        description: "I think there's a buddy in your box!",
        elements: [
            "Heavy",
            "Haunted",
            "Organic"
        ],
        rarity: "legendary",
        price: 1621
    }),
    "beary": constructCubeDefinition({
        author: "AspectQuote",
        name: "Beary Cube",
        description: "It loves you BEARY much!",
        elements: [
            "Bouncy",
            "Fabric"
        ],
        rarity: "legendary",
        price: 2801
    }),
    "bluechocobox": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Chocolate Box",
        description: "Full of nice chocolates just for you!",
        elements: [
            "Edible",
            "Light"
        ],
        rarity: "uncommon",
        price: 22
    }),
    "greenchocobox": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Chocolate Box",
        description: "Full of nice chocolates just for you!",
        elements: [
            "Edible",
            "Light"
        ],
        rarity: "uncommon",
        price: 22
    }),
    "pinkchocobox": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Chocolate Box",
        description: "Full of nice chocolates just for you!",
        elements: [
            "Edible",
            "Light"
        ],
        rarity: "uncommon",
        price: 22
    }),
    "redchocobox": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Chocolate Box",
        description: "Full of nice chocolates just for you!",
        elements: [
            "Edible",
            "Light"
        ],
        rarity: "uncommon",
        price: 22
    }),
    "cupidsarrow": constructCubeDefinition({
        author: "Mr. Lingerman",
        name: "Cupid's Arrow Cube",
        description: "Shot through the heart!",
        elements: [
            "Heavy",
            "Painted"
        ],
        rarity: "relic",
        price: 15029
    }),
    "loveletter": constructCubeDefinition({
        author: "Someone Who Loves You!",
        name: "Love Letter Cube",
        description: "I don't know who wrote this for you; why don't you open it?",
        elements: [
            "Wet",
            "Light"
        ],
        rarity: "epic",
        price: 239
    }),
    "hateletter": constructCubeDefinition({
        author: "Someone Who Hates You!",
        name: "Hate Letter Cube",
        description: "All it says is, 'I Hate You >:(' How rude!",
        elements: [
            "Wet",
            "Light"
        ],
        rarity: "epic",
        price: 235
    }),
    "heartonastick": constructCubeDefinition({
        author: "Trap Blake",
        name: "Heart-On-A-Stick Cube",
        description: "A heart-shaped cube candy apple!",
        elements: [
            "Edible",
            "Shiny"
        ],
        rarity: "relic",
        price: 15509
    }),
    "kissing": constructCubeDefinition({
        author: "AspectQuote",
        name: "Kissing Cube",
        description: "*mwah*",
        elements: [
            "Wet",
            "Organic"
        ],
        rarity: "cubic",
        price: 129482
    }),
    "redvillabrick": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Villa Brick",
        description: "There's nothing more romantic than a getaway to a remote villa!",
        elements: [
            "Heavy",
            "Stony",
            "Hard"
        ],
        price: 16
    }),
    "bluevillabrick": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Villa Brick",
        description: "There's nothing more romantic than a getaway to a remote villa!",
        elements: [
            "Heavy",
            "Stony",
            "Hard"
        ],
        price: 16
    }),
    "greenvillabrick": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Villa Brick",
        description: "There's nothing more romantic than a getaway to a remote villa!",
        elements: [
            "Heavy",
            "Stony",
            "Hard"
        ],
        price: 16
    }),
    "pinkvillabrick": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Villa Brick",
        description: "There's nothing more romantic than a getaway to a remote villa!",
        elements: [
            "Heavy",
            "Stony",
            "Hard"
        ],
        price: 16
    }),
    "spacedust": constructCubeDefinition({
        author: "Josh Lain",
        name: "Space Dust Cube",
        description: "It's always nice to look up at the stars with a loved one.",
        elements: [
            "Light-Emitting",
            "Painted"
        ],
        rarity: "cubic",
        price: 100001
    }),
    "aphrodite": constructCubeDefinition({
        author: "AspectQuote",
        name: "Aphrodite Cube",
        description: "It's so endearing it's creepy. But mostly just creepy.",
        elements: [
            "Organic",
            "Wet",
            "Pure"
        ],
        rarity: "gold",
        price: 9_598_639,
        quarkPrice: 1721
    }),
    "coffeetable": constructCubeDefinition({
        author: "AspectQuote",
        name: "Coffee Table Cube",
        description: "A table for, but not exclusively used for, coffee!",
        elements: [
            "Heavy",
            "Shiny"
        ],
        price: 14
    }),
    "bluecoffeetable": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Coffee Table Cube",
        description: "A table for, but not exclusively used for, coffee!",
        elements: [
            "Heavy",
            "Shiny"
        ],
        price: 15
    }),
    "greencoffeetable": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Coffee Table Cube",
        description: "A table for, but not exclusively used for, coffee!",
        elements: [
            "Heavy",
            "Shiny"
        ],
        price: 16
    }),
    "pinkcoffeetable": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Coffee Table Cube",
        description: "A table for, but not exclusively used for, coffee!",
        elements: [
            "Heavy",
            "Shiny"
        ],
        price: 17
    }),
    "toaster": constructCubeDefinition({
        author: "AspectQuote",
        name: "Toaster Cube",
        description: "For cooking perfectly square slices of bread!",
        elements: [
            "Hot",
            "Electronic",
            "Magnetic"
        ],
        rarity: "uncommon",
        price: 22
    }),
    "redtoaster": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Toaster Cube",
        description: "For cooking perfectly square slices of bread!",
        elements: [
            "Hot",
            "Electronic",
            "Magnetic"
        ],
        rarity: "uncommon",
        price: 22
    }),
    "pinktoaster": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Toaster Cube",
        description: "For cooking perfectly square slices of bread!",
        elements: [
            "Hot",
            "Electronic",
            "Magnetic"
        ],
        rarity: "uncommon",
        price: 22
    }),
    "bluetoaster": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Toaster Cube",
        description: "For cooking perfectly square slices of bread!",
        elements: [
            "Hot",
            "Electronic",
            "Magnetic"
        ],
        rarity: "uncommon",
        price: 22
    }),
    "greentoaster": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Toaster Cube",
        description: "For cooking perfectly square slices of bread!",
        elements: [
            "Hot",
            "Electronic",
            "Magnetic"
        ],
        rarity: "uncommon",
        price: 22
    }),
    "bluedrawers": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Drawers Cube",
        description: "Probably more organized than yours!",
        elements: [
            "Heavy",
            "Painted",
            "Light"
        ],
        rarity: "rare",
        price: 127
    }),
    "greendrawers": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Drawers Cube",
        description: "Probably more organized than yours!",
        elements: [
            "Heavy",
            "Painted",
            "Light"
        ],
        rarity: "rare",
        price: 124
    }),
    "reddrawers": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Drawers Cube",
        description: "Probably more organized than yours!",
        elements: [
            "Heavy",
            "Painted",
            "Light"
        ],
        rarity: "rare",
        price: 121
    }),
    "whitedrawers": constructCubeDefinition({
        author: "AspectQuote",
        name: "White Drawers Cube",
        description: "Probably more organized than yours!",
        elements: [
            "Heavy",
            "Painted",
            "Light"
        ],
        rarity: "epic",
        price: 264
    }),
    "yellowdrawers": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Drawers Cube",
        description: "Probably more organized than yours!",
        elements: [
            "Heavy",
            "Painted",
            "Light"
        ],
        rarity: "epic",
        price: 244
    }),
    "ottoman": constructCubeDefinition({
        author: "AspectQuote",
        name: "Ottoman Cube",
        description: "It's like an endtable for a couch I think?",
        elements: [
            "Bouncy",
            "Fabric"
        ],
        rarity: "legendary",
        price: 1740
    }),
    "greenottoman": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Ottoman Cube",
        description: "It's like an endtable for a couch I think?",
        elements: [
            "Bouncy",
            "Fabric"
        ],
        rarity: "legendary",
        price: 1820
    }),
    "blueottoman": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Ottoman Cube",
        description: "It's like an endtable for a couch I think?",
        elements: [
            "Bouncy",
            "Fabric"
        ],
        rarity: "legendary",
        price: 1902
    }),
    "rugone": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Rug Cube",
        description: "Don't worry. It's a cube if you look at it from another angle!",
        elements: [
            "Fabric",
            "Painted"
        ],
        rarity: "relic",
        price: 9299
    }),
    "rugtwo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Rug Cube",
        description: "Don't worry. It's a cube if you look at it from another angle!",
        elements: [
            "Fabric",
            "Painted"
        ],
        rarity: "relic",
        price: 9711
    }),
    "tablet": constructCubeDefinition({
        author: "AspectQuote",
        name: "Tablet Cube",
        description: "Parenting your children since 2010.",
        elements: [
            "Electronic",
            "Glass"
        ],
        rarity: "cubic",
        price: 168280
    }),
    "winebottle": constructCubeDefinition({
        author: "AspectQuote",
        name: "Wine Bottle Cube",
        description: "Aged like a fine cube.",
        elements: [
            "Glass",
            "Wet"
        ],
        rarity: "cubic",
        price: 140884
    }),
    "bed": constructCubeDefinition({
        author: "AspectQuote",
        name: "Bed Cube",
        description: "So rare because sleep... is... so... rare...",
        elements: [
            "Heavy",
            "Slimy"
        ],
        rarity: "gold",
        price: 1908140,
        quarkPrice: 281
    }),
    "bluebrokenbottle": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Broken Bottle Cube",
        description: "Careful! That's sharp as hell!",
        elements: [
            "Shiny",
            "Glass"
        ],
        price: 12
    }),
    "redbrokenbottle": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Broken Bottle Cube",
        description: "Careful! That's sharp as hell!",
        elements: [
            "Shiny",
            "Glass"
        ],
        price: 12
    }),
    "greenbrokenbottle": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Broken Bottle Cube",
        description: "Careful! That's sharp as hell!",
        elements: [
            "Shiny",
            "Glass"
        ],
        price: 12
    }),
    "blueplasticbottle": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Plastic Bottle Cube",
        description: "I'm sure there was something thirst-quenching in here at some point...",
        elements: [
            "Plastic",
            "Light",
            "Dull"
        ],
        rarity: "uncommon",
        price: 4
    }),
    "orangeplasticbottle": constructCubeDefinition({
        author: "AspectQuote",
        name: "Orange Plastic Bottle Cube",
        description: "I'm sure there was something thirst-quenching in here at some point...",
        elements: [
            "Plastic",
            "Light",
            "Dull"
        ],
        rarity: "uncommon",
        price: 4
    }),
    "pinkplasticbottle": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Plastic Bottle Cube",
        description: "I'm sure there was something thirst-quenching in here at some point...",
        elements: [
            "Plastic",
            "Light",
            "Dull"
        ],
        rarity: "uncommon",
        price: 4
    }),
    "twistedmetal": constructCubeDefinition({
        author: "AspectQuote",
        name: "Twisted Metal Cube",
        description: "It's a bunch of dangerous and sharp metal scrap.",
        elements: [
            "Magnetic",
            "Heavy"
        ],
        rarity: "epic",
        price: 144
    }),
    "smashedtablet": constructCubeDefinition({
        author: "AspectQuote",
        name: "Smashed Tablet Cube",
        description: "A whole new definition of E-Waste.",
        elements: [
            "Shiny",
            "Glass"
        ],
        rarity: "epic",
        price: 146
    }),
    "compacteddust": constructCubeDefinition({
        author: "AspectQuote",
        name: "Compacted Dust Cube",
        description: "It's a bunch of dust that has been compressed into a single cube.",
        elements: [
            "Ancient",
            "Dull"
        ],
        rarity: "epic",
        price: 201
    }),
    "tire": constructCubeDefinition({
        author: "AspectQuote",
        name: "Tire Cube",
        description: "No wonder someone threw this away! It doesn't even roll!",
        elements: [
            "Bouncy",
            "Shiny"
        ],
        rarity: "legendary",
        price: 2482
    }),
    "plasticrings": constructCubeDefinition({
        author: "AspectQuote",
        name: "Plastic Ring Cube",
        description: "Yeah, it's a bunch of those plastic rings used to hold cans together. I call this one the 'turtle terrorizer.'",
        elements: [
            "Plastic",
            "Heavy"
        ],
        rarity: "legendary",
        price: 2618
    }),
    "rotted": constructCubeDefinition({
        author: "AspectQuote",
        name: "Rotted Cube",
        description: "That's nasty... There's mold growing on it!?",
        elements: [
            "Ancient",
            "Plastic"
        ],
        rarity: "relic",
        price: 18502,
        quarkPrice: 12
    }),
    "mythhelmetone": constructCubeDefinition({
        author: "AspectQuote",
        name: "Helm of Legend",
        description: "Worn by an ancient hero.",
        elements: [
            "Ancient",
            "Shiny"
        ],
        rarity: "epic",
        price: 14
    }),
    "mythhelmettwo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Helm of Myth",
        description: "Worn by an ancient hero.",
        elements: [
            "Ancient",
            "Shiny"
        ],
        rarity: "epic",
        price: 14
    }),
    "mythhelmetthree": constructCubeDefinition({
        author: "AspectQuote",
        name: "Helm of Fiction",
        description: "Worn by an ancient hero.",
        elements: [
            "Ancient",
            "Shiny"
        ],
        rarity: "epic",
        price: 14
    }),
    "blueseaserpent": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Sea Serpent Cube",
        description: "Water Snake!",
        elements: [
            "Wet",
            "Organic"
        ],
        price: 3
    }),
    "greenseaserpent": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Sea Serpent Cube",
        description: "Water Snake!",
        elements: [
            "Wet",
            "Organic"
        ],
        price: 4
    }),
    "redseaserpent": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Sea Serpent Cube",
        description: "Water Snake!",
        elements: [
            "Wet",
            "Organic"
        ],
        price: 2
    }),
    "demon": constructCubeDefinition({
        author: "AspectQuote",
        name: "Demon Cube",
        description: ">:D",
        elements: [
            "Hot",
            "Organic"
        ],
        price: 5
    }),
    "dragon": constructCubeDefinition({
        author: "AspectQuote",
        name: "Dragon Cube",
        description: "Hoarding your qubits in a mountain.",
        elements: [
            "Hot",
            "Organic",
            "Ancient"
        ],
        rarity: "gold",
        price: 2489422,
        quarkPrice: 245
    }),
    "cthulu": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cthulhu Cube",
        description: "Driving you to insanity.",
        elements: [
            "Ancient",
            "Organic",
            "Ancient"
        ],
        rarity: "gold",
        price: 1920913,
        quarkPrice: 195
    }),
    "medusa": constructCubeDefinition({
        author: "AspectQuote",
        name: "Medusa Cube",
        description: "Damn man she really turns me to stone if you know what I mean.",
        elements: [
            "Stony",
            "Organic"
        ],
        rarity: "gold",
        price: 2758932,
        quarkPrice: 1297
    }),
    "australian": constructCubeDefinition({
        author: "AspectQuote",
        name: "Australian Cube",
        description: "Dude imagine how crazy it would be if australia is real. Thank god it's not.",
        elements: [
            "Organic",
            "Hard"
        ],
        rarity: "gold",
        price: 2481897,
        quarkPrice: 1421
    }),
    "purpleuhdtargetcube": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple UHD Target Cube",
        description: "Caught in 4k!",
        elements: [
            "Fabric",
            "Dull"
        ],
        price: 12
    }),
    "blueuhdtargetcube": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue UHD Target Cube",
        description: "Caught in 4k!",
        elements: [
            "Fabric",
            "Dull"
        ],
        price: 14
    }),
    "reduhdtargetcube": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red UHD Target Cube",
        description: "Caught in 4k!",
        elements: [
            "Fabric",
            "Dull"
        ],
        price: 16
    }),
    "greenuhdtargetcube": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green UHD Target Cube",
        description: "Caught in 4k!",
        elements: [
            "Fabric",
            "Dull"
        ],
        price: 18
    }),
    "whitebaked": constructCubeDefinition({
        author: "AspectQuote",
        name: "Baked Cube 2.0",
        description: "...",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "uncommon",
        price: 26
    }),
    "sed": constructCubeDefinition({
        author: "AspectQuote",
        name: "Sed Cube",
        description: ":(",
        elements: [
            "Glass",
            "Pure"
        ],
        rarity: "uncommon",
        price: 29
    }),
    "realisticbee": constructCubeDefinition({
        author: "AspectQuote",
        name: "Realistic Bee Cube",
        description: "It's so real! (REAL)",
        elements: [
            "Organic",
            "Makes-Noise"
        ],
        rarity: "rare",
        price: 161
    }),
    "moony": constructCubeDefinition({
        author: "AspectQuote",
        name: "Moony Cube",
        description: "I stole it.",
        elements: [
            "Glass",
            "Painted"
        ],
        rarity: "rare",
        price: 164
    }),
    "mellting": constructCubeDefinition({
        author: "AspectQuote",
        name: "Melting Cube 2.0",
        description: "It's clearly different.",
        elements: [
            "Wet",
            "Slimy"
        ],
        rarity: "epic",
        price: 294
    }),
    "margarine": constructCubeDefinition({
        author: "AspectQuote",
        name: "Margarine Cube",
        description: "It's like butter but completely not butter!",
        elements: [
            "Plastic",
            "Pure"
        ],
        rarity: "epic",
        price: 242
    }),
    "completelynormal": constructCubeDefinition({
        author: "AspectQuote",
        name: "Completely Normal Cube",
        description: "Eldritch pattern recognition",
        elements: [
            "Bouncy",
            "Glass"
        ],
        rarity: "legendary",
        price: 1920
    }),
    "unsoundbrickcube": constructCubeDefinition({
        author: "AspectQuote",
        name: "Structurally Unsound Brick Cube",
        description: "\"FIX THE BRICK CUBE\" I CAN'T I eated it all 💔💔💔💔💔💔",
        elements: [
            "Heavy",
            "Hard"
        ],
        rarity: "legendary",
        price: 1668
    }),
    "greensafebutton": constructCubeDefinition({
        author: "AspectQuote",
        name: "Safe Green Button Cube",
        description: "It's got a glass covering over it, just in case someone might accidentally press it!",
        elements: [
            "Electronic",
            "Magnetic",
            "Glass"
        ],
        rarity: "relic",
        price: 14027
    }),
    "redsafebutton": constructCubeDefinition({
        author: "AspectQuote",
        name: "Safe Red Button Cube",
        description: "It's got a glass covering over it, just in case someone might accidentally press it!",
        elements: [
            "Electronic",
            "Magnetic",
            "Glass"
        ],
        rarity: "relic",
        price: 14027
    }),
    "rustedadamantite": constructCubeDefinition({
        author: "AspectQuote",
        name: "Rusted Adamantite Cube",
        description: "It can rust?!",
        elements: [
            "Heavy",
            "Wet"
        ],
        rarity: "cubic",
        price: 107929
    }),
    "mongey": constructCubeDefinition({
        author: "AspectQuote",
        name: "...Monkey Cube?",
        description: "...",
        elements: [
            "Organic",
            "Wet"
        ],
        rarity: "cubic",
        price: 147782
    }),
    "reworkedstormcube": constructCubeDefinition({
        author: "Josh Lain",
        name: "Storm Cube 2.0",
        description: "Thunder and Lightning is VERY frightening!",
        elements: [
            "Wet"
        ],
        rarity: "gold",
        price: 2198619,
        quarkPrice: 191
    }),
    "fakecoobcyoob": constructCubeDefinition({
        author: "Josh Lain",
        name: "Fake Co0b Cyoob",
        properName: true,
        description: "Get real",
        elements: [
            "Ancient"
        ],
        rarity: "gold",
        price: 2224122,
        quarkPrice: 277
    }),
    "smug": constructCubeDefinition({
        author: "AspectQuote",
        name: "Smug Cube",
        description: "It won't stop trying to tell you 'yo momma' jokes.",
        elements: [
            "Haunted"
        ],
        rarity: "cubic",
        price: 159002,
        quarkPrice: 4
    }),
    "troll": constructCubeDefinition({
        author: "AspectQuote",
        name: "Troll Cube",
        description: "Trolololololololololol",
        elements: [
            "Haunted",
            "Makes-Noise"
        ],
        rarity: "gold",
        price: 2794203,
        quarkPrice: 1069
    }),
    "aspectsgaze": constructCubeDefinition({
        author: "Aspect ;)",
        name: "Aspect's Gaze",
        description: "I seeee youuuuu...",
        elements: [
            "Haunted",
            "Electronic"
        ],
        rarity: "gold",
        price: 2798472,
        quarkPrice: 820
    }),
    "mischievous": constructCubeDefinition({
        author: "AspectQuote",
        name: "Mischievous Cube",
        description: "It's up to something... I KNOW IT.",
        elements: [
            "Plastic",
            "Haunted"
        ],
        rarity: "cubic",
        price: 148046,
        quarkPrice: 5
    }),
    "badass": constructCubeDefinition({
        author: "AspectQuote",
        name: "Badass Cube",
        description: "It's totally badass!",
        elements: [
            "Badass"
        ],
        rarity: "gold",
        price: 2293719,
        quarkPrice: 7272
    }),
    "nostalgic2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Other Nostalgic Cube",
        properName: true,
        description: "Another nostalgic cube... also pretty stale.",
        elements: [
            "Ancient",
            "Ancient",
            "Ancient"
        ],
        rarity: "cubic",
        price: 234812
    }),
    "nostalgic": constructCubeDefinition({
        author: "AspectQuote",
        name: "Nostalgic Cube",
        description: "It feels... old. As if it is stale or something..",
        elements: [
            "Ancient",
            "Ancient",
            "Ancient"
        ],
        rarity: "cubic",
        price: 238917
    }),
    "coffeemug": constructCubeDefinition({
        author: "AspectQuote",
        name: "Coffee Mug Cube",
        description: "A good ol' cup O' frank!",
        elements: [
            "Hot",
            "Glass",
            "Wet",
            "Fresh"
        ],
        rarity: "cubic",
        price: 248972
    }),
    "cutesy": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cutesy Cube",
        description: "Awww look at 'im!",
        elements: [
            "Organic",
            "Haunted"
        ],
        rarity: "relic",
        price: 61982
    }),
    "happe": constructCubeDefinition({
        author: "AspectQuote",
        name: "Happey Cube",
        description: "Am bery happe",
        elements: [
            "Haunted",
            "Organic"
        ],
        rarity: "relic",
        price: 61721
    }),
    "aspectcircuit": constructCubeDefinition({
        author: "AspectQuote",
        name: "Aspect's Circuit",
        description: "A close circuit but also an open cube!",
        elements: [
            "Electronic",
            "Heavy"
        ],
        rarity: "epic",
        price: 249
    }),
    "aspectcircuittwo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Aspect's Other Circuit",
        description: "A close circuit but also an open cube!",
        elements: [
            "Electronic",
            "Heavy"
        ],
        rarity: "epic",
        price: 269
    }),
    "fist": constructCubeDefinition({
        author: "AspectQuote",
        name: "Fist Cube",
        description: "This is me when-wh-wehn - whatever dude.",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "rare",
        price: 192
    }),
    "coders": constructCubeDefinition({
        author: "AspectQuote",
        name: "JS Cube",
        description: "The language the web 'runs' on.",
        elements: [
            "Glass",
            "Dull",
            "Pure"
        ],
        rarity: "rare",
        price: 194
    }),
    "greentubchair": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Tub Chair Cube",
        description: "Objectively the best kind of chairs in existence!",
        elements: [
            "Bouncy",
            "Fabric",
            "Dull"
        ],
        rarity: "uncommon",
        price: 22
    }),
    "bluetubchair": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Tub Chair Cube",
        description: "Objectively the best kind of chairs in existence!",
        elements: [
            "Bouncy",
            "Fabric",
            "Dull"
        ],
        rarity: "uncommon",
        price: 22
    }),
    "purpletubchair": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Tub Chair Cube",
        description: "Objectively the best kind of chairs in existence!",
        elements: [
            "Bouncy",
            "Fabric",
            "Dull"
        ],
        rarity: "uncommon",
        price: 22
    }),
    "redtubchair": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Tub Chair Cube",
        description: "Objectively the best kind of chairs in existence!",
        elements: [
            "Bouncy",
            "Fabric",
            "Dull"
        ],
        rarity: "uncommon",
        price: 22
    }),
    "redsplatcyub": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Splat Cube",
        description: "Splat! *Splat SFX*",
        elements: [
            "Wet",
            "Painted"
        ],
        price: 11
    }),
    "greensplatcyub": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Splat Cube",
        description: "Splat! *Splat SFX*",
        elements: [
            "Wet",
            "Painted"
        ],
        price: 11
    }),
    "bluesplatcyub": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Splat Cube",
        description: "Splat! *Splat SFX*",
        elements: [
            "Wet",
            "Painted"
        ],
        price: 11
    }),
    "pinksplatcyub": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Splat Cube",
        description: "Splat! *Splat SFX*",
        elements: [
            "Wet",
            "Painted"
        ],
        price: 11
    }),
    "gara": constructCubeDefinition({
        author: "AspectQuote",
        name: "Alpha Cube",
        description: "Gigachad cube. Gigachad cube.",
        elements: [
            "Heavy",
            "Heavy"
        ],
        rarity: "crafted",
        price: 938532,
        quarkPrice: 9
    }),
    "gara2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Kitty Kat Kyoob",
        description: "MmmMMmMmMmmMmmmMMM Kimtty",
        elements: [
            "Glass",
            "Haunted"
        ],
        rarity: "crafted",
        price: 4200069,
        quarkPrice: 12
    }),
    "oracle": constructCubeDefinition({
        author: "AspectQuote",
        name: "Oracle Cube",
        description: "It can see the cube-tastrophe.",
        elements: [
            "Glass",
            "Glass",
            "Glass",
            "Glass",
            "Glass",
            "Haunted",
            "Haunted",
            "Haunted",
            "Haunted",
            "Haunted",
            "Exotic"
        ],
        rarity: "exotic",
        price: 641270228,
        quarkPrice: 1688
    }),
    "icyskull": constructCubeDefinition({
        author: "AspectQuote",
        name: "Icy Skull Cube",
        description: "From an ice age ago...",
        elements: [
            "Cold",
            "Cold",
            "Cold",
            "Cold",
            "Cold",
            "Haunted",
            "Haunted",
            "Haunted",
            "Haunted",
            "Haunted",
            "Haunted",
            "Exotic"
        ],
        rarity: "exotic",
        price: 658460286,
        quarkPrice: 1621
    }),
    "goldabstract": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Abstract Cube",
        description: "Even picasso would be proud!",
        elements: [
            "Shiny",
            "Heavy",
            "Exotic"
        ],
        rarity: "exotic",
        price: 113_127_783,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldbanded": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Banded Cube",
        description: "A very fancy bowl..?",
        elements: [
            "Shiny",
            "Heavy",
            "Exotic"
        ],
        rarity: "exotic",
        price: 118_626_274,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldbrimstone": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Brimstone Cube",
        description: "Ah... this brings me back.",
        elements: [
            "Shiny",
            "Heavy",
            "Hot",
            "Exotic"
        ],
        rarity: "exotic",
        price: 124_126_267,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldcinnammonroll": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Cinnammon Roll",
        description: "Is it okay to eat this?",
        elements: [
            "Shiny",
            "Heavy",
            "Edible",
            "Exotic"
        ],
        rarity: "exotic",
        price: 172_037_721,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldclover": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Clover Cube",
        description: ".. I think this is better than just 4 leaves.",
        elements: [
            "Shiny",
            "Heavy",
            "Organic",
            "Fresh",
            "Exotic"
        ],
        rarity: "exotic",
        price: 114_500_123,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldfocused": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Focused Cube",
        description: "It's got a burning desire to look shiny!",
        elements: [
            "Shiny",
            "Heavy",
            "Haunted",
            "Exotic"
        ],
        rarity: "exotic",
        price: 125_225_139,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldfrog": constructCubeDefinition({
        author: "Aspect & Kiosanna",
        name: "Golden Frog Cube",
        description: "*clink clink* Ribbit!",
        elements: [
            "Shiny",
            "Slimy",
            "Bouncy",
            "Exotic"
        ],
        rarity: "exotic",
        price: 112_251_318,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldhanz": constructCubeDefinition({
        author: "Aspect & Josh Lain",
        name: "Golden Hanz Cube",
        description: "See through the fumes in style!",
        elements: [
            "Shiny",
            "Heavy",
            "Exotic"
        ],
        rarity: "exotic",
        price: 152_377_460,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldilluminati": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Illuminati Cube",
        description: "Watching you... with immeasurable bling!",
        elements: [
            "Shiny",
            "Heavy",
            "Exotic"
        ],
        rarity: "exotic",
        price: 124_126_269,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldinfinite": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Infinite Cube",
        description: "Gold forever!",
        elements: [
            "Shiny",
            "Heavy",
            "Exotic"
        ],
        rarity: "exotic",
        price: 120_251_749,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldladybug": constructCubeDefinition({
        author: "Aspect & Kiosanna",
        name: "Golden Ladybug Cube",
        description: "What's flashier than red in nature? Gold of course!",
        elements: [
            "Shiny",
            "Heavy",
            "Organic",
            "Exotic"
        ],
        rarity: "exotic",
        price: 107_752_782,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldmagatsu": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Magatsu Cube",
        description: "Calamity in a more... shiny form!",
        elements: [
            "Shiny",
            "Heavy",
            "Pure",
            "Exotic"
        ],
        rarity: "exotic",
        price: 121_876_855,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldmushroom": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Mushroom Cube",
        description: "Do you remember CCC? Old times...",
        elements: [
            "Shiny",
            "Heavy",
            "Fresh",
            "Exotic"
        ],
        rarity: "exotic",
        price: 140_751_271,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldpepega": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Pepega Cube",
        description: "Yeah I will totally give you 999999999999999999999 quarks",
        elements: [
            "Shiny",
            "Heavy",
            "Exotic"
        ],
        rarity: "exotic",
        price: 127_626_729,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldplanarsilk": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Planar Silk",
        description: "It can see other golden dimensions!",
        elements: [
            "Shiny",
            "Heavy",
            "Exotic"
        ],
        rarity: "exotic",
        price: 115_001_266,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldrusted": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Rust Cube",
        description: "The philosopher's cube",
        elements: [
            "Shiny",
            "Heavy",
            "Exotic"
        ],
        rarity: "exotic",
        price: 124_126_268,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldshrub": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Shrub Cube",
        description: "A little golden tree!",
        elements: [
            "Shiny",
            "Heavy",
            "Organic",
            "Exotic"
        ],
        rarity: "exotic",
        price: 119_001_609,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldspartan": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Spartan Cube",
        description: "We charge into battle, blinding our opposition",
        elements: [
            "Shiny",
            "Heavy",
            "Exotic"
        ],
        rarity: "exotic",
        price: 90_189_352,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldsushi": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Sushi Cube",
        description: "Finally. Sushi that is worth the huge price tag.",
        elements: [
            "Shiny",
            "Heavy",
            "Exotic"
        ],
        rarity: "exotic",
        price: 121_876_265,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldworkingcube": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Working Cube",
        description: "Is it in the mines, or is that ichor?",
        elements: [
            "Shiny",
            "Heavy",
            "Organic",
            "Exotic"
        ],
        rarity: "exotic",
        price: 117_876_272,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldalien": constructCubeDefinition({
        author: "Zeta",
        name: "Gold Alien Cube",
        description: "Take me to your bling!",
        elements: [
            "Shiny",
            "Heavy",
            "Organic",
            "Exotic"
        ],
        rarity: "exotic",
        price: 107_501_736,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldmonoone": constructCubeDefinition({
        author: "AspectQuote",
        name: "Gold Cuba I",
        description: "...",
        elements: [
            "Shiny",
            "Heavy",
            "Organic",
            "Exotic"
        ],
        rarity: "exotic",
        price: 114_626_752,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldmonotwo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Gold Cuba II",
        description: "...",
        elements: [
            "Shiny",
            "Heavy",
            "Organic",
            "Exotic"
        ],
        rarity: "exotic",
        price: 118_501_912,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldfrank": constructCubeDefinition({
        author: "Sdoma",
        name: "Gold Frank",
        description: "...",
        elements: [
            "Shiny",
            "Heavy",
            "Organic",
            "Exotic"
        ],
        rarity: "exotic",
        price: 110_501_382,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldciggies": constructCubeDefinition({
        author: "Zeta",
        name: "Gold Ciggies",
        description: "...",
        elements: [
            "Shiny",
            "Heavy",
            "Organic",
            "Exotic"
        ],
        rarity: "exotic",
        price: 108_001_894,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "goldtemperance": constructCubeDefinition({
        author: "Zeta",
        name: "Gold Temperance",
        description: "...",
        elements: [
            "Shiny",
            "Heavy",
            "Organic",
            "Exotic"
        ],
        rarity: "exotic",
        price: 84_376_749,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "amber": constructCubeDefinition({
        author: "Nate Webber",
        name: "Amber Cube",
        description: "Sealed away within tree blood.",
        elements: [
            "Ancient",
            "Shiny"
        ],
        rarity: "relic",
        price: 17012
    }),
    "bellpepper": constructCubeDefinition({
        author: "Nate Webber",
        name: "Bell Pepper Cube",
        description: "It's a bell pepper, yet it doesn't ring?",
        elements: [
            "Edible",
            "Fresh"
        ],
        rarity: "legendary",
        price: 1555
    }),
    "bunnycosmo": constructCubeDefinition({
        author: "Kiosanna",
        name: "Rabbastronaut Cube",
        description: "Bunny.. in SPAAACE!",
        elements: [
            "Organic",
            "Electronic"
        ],
        rarity: "gold",
        price: 2029092,
        quarkPrice: 201
    }),
    "clownfish": constructCubeDefinition({
        author: "Kiosanna",
        name: "Clownfish Cube",
        description: "What do you mean, 'Humans aren't clownfish?'",
        elements: [
            "Organic",
            "Wet"
        ],
        rarity: "relic",
        price: 17859
    }),
    "copycat": constructCubeDefinition({
        author: "Kiosanna",
        name: "Copycat Cube",
        description: "He keeps on jinxing you...",
        elements: [
            "Organic",
            "Makes-Noise"
        ],
        rarity: "cubic",
        price: 252184,
        quarkPrice: cubicSmallQuarkValue
    }),
    "cubybara": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cubybara",
        description: "Ok I pull up",
        elements: [
            "Organic",
            "Hard",
            "Hard"
        ],
        rarity: "cubic",
        price: 329612
    }),
    "cuteshark": constructCubeDefinition({
        author: "Kiosanna",
        name: "Kawaii Shark Cube",
        description: "Kinda looks like his fin is a mohawk",
        elements: [
            "Wet",
            "Organic"
        ],
        rarity: "relic",
        price: 19225
    }),
    "fridgec": constructCubeDefinition({
        author: "Nate Webber",
        name: "'Fridge Cube",
        description: "THE REFRIGERATENING!",
        elements: [
            "Cold",
            "Glass",
            "Electronic"
        ],
        rarity: "cubic",
        price: 151924
    }),
    "goldtoaster": constructCubeDefinition({
        author: "AspectQuote",
        name: "Gold Toaster Cube",
        description: "With the price of this thing, the bread it pops out better be the best stuff I've EVER had!",
        elements: [
            "Shiny",
            "Magnetic",
            "Electronic",
            "Exotic"
        ],
        rarity: "exotic",
        price: 110_251_499,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "grandpiano": constructCubeDefinition({
        author: "AspectQuote",
        name: "Grand Piano Cube",
        description: "It's a piano.. but grander.",
        elements: [
            "Heavy",
            "Makes-Noise",
            "Shiny"
        ],
        rarity: "gold",
        price: 2191184,
        quarkPrice: 229
    }),
    "ham": constructCubeDefinition({
        author: "Nate Webber",
        name: "Ham Cube",
        description: "I'M GONNA GO HAM, FAM!",
        elements: [
            "Edible",
            "Organic"
        ],
        rarity: "relic",
        price: 15284
    }),
    "hen": constructCubeDefinition({
        author: "Kiosanna",
        name: "Hen Cube",
        description: "I don't think this came first.",
        elements: [
            "Organic",
            "Makes-Noise"
        ],
        rarity: "relic",
        price: 19222
    }),
    "rooster": constructCubeDefinition({
        author: "Kiosanna",
        name: "Rooster Cube",
        description: "Don't say the other name for it, please.",
        elements: [
            "Organic",
            "Makes-Noise"
        ],
        rarity: "relic",
        price: 19223
    }),
    "iris": constructCubeDefinition({
        author: "AspectQuote",
        name: "Iris Cube",
        description: "Peering into your soul",
        elements: [
            "Slimy",
            "Shiny"
        ],
        rarity: "gold",
        price: 2459823,
        quarkPrice: 290
    }),
    "piano": constructCubeDefinition({
        author: "AspectQuote",
        name: "Piano Cube",
        description: "It's like a piano...",
        elements: [
            "Heavy",
            "Makes-Noise"
        ],
        rarity: "relic",
        price: 12139
    }),
    "propaganda": constructCubeDefinition({
        author: "AspectQuote",
        name: "Propaganda Cube",
        description: "No you can't.",
        elements: [
            "Heavy",
            "Pure"
        ],
        rarity: "relic",
        price: 15868
    }),
    "rottenpepper": constructCubeDefinition({
        author: "Nate Webber",
        name: "Rotten Pepper Cube",
        description: "I bet it's super 'spicy' now!",
        elements: [
            "Organic",
            "Poisonous"
        ],
        rarity: "relic",
        price: 12833
    }),
    "salamander": constructCubeDefinition({
        author: "Kiosanna",
        name: "Salamander Cube",
        description: "Slippery Slimy Speaking SSSSalamander.",
        elements: [
            "Slimy",
            "Organic"
        ],
        rarity: "relic",
        price: 18286
    }),
    "snail": constructCubeDefinition({
        author: "Kiosanna",
        name: "Snail Cube",
        description: "Slimy and slow. Bad combo.",
        elements: [
            "Slimy",
            "Organic"
        ],
        rarity: "relic",
        price: 21585
    }),
    "sponge": constructCubeDefinition({
        author: "Nate Webber",
        name: "Sponge Cube",
        description: "Slurpin' it up! Wait..",
        elements: [
            "Wet",
            "Plastic"
        ],
        rarity: "cubic",
        price: 112959
    }),
    "stock": constructCubeDefinition({
        author: "AspectQuote",
        name: "Gothic Cube",
        description: "Tired as a chick can be! (Probably all that cake.)",
        elements: [
            "Organic",
            "Pure",
            "Fresh"
        ],
        rarity: "cubic",
        price: 158891
    }),
    "whale": constructCubeDefinition({
        author: "Kiosanna",
        name: "Whale Cube",
        description: "It's not big like a whale!? literally unplayable.",
        elements: [
            "Heavy",
            "Heavy",
            "Wet"
        ],
        rarity: "cubic",
        price: 111111
    }),
    "lazy": constructCubeDefinition({
        author: "AspectQuote",
        name: "Lazy Cube",
        description: "nah too lazy to amke a description",
        elements: [
            "Plastic"
        ],
        rarity: "crafted",
        price: 9812,
        quarkPrice: 1
    }),
    "fiftysevenk": constructCubeDefinition({
        author: "AspectQuote",
        name: "5778K Cube",
        properName: true,
        description: "The hottest cube in existence!",
        elements: [
            "Hot",
            "Hot",
            "Hot",
            "Hot",
            "Hot",
            "Hot",
            "Hot",
            "Hot",
            "Hot",
            "Hot"
        ],
        price: 9764174,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "amp": constructCubeDefinition({
        author: "AspectQuote",
        name: "Amp Cube",
        properName: true,
        description: "The noisiest cube in existence",
        elements: [
            "Makes-Noise",
            "Makes-Noise",
            "Makes-Noise",
            "Makes-Noise",
            "Makes-Noise",
            "Makes-Noise",
            "Makes-Noise",
            "Makes-Noise",
            "Makes-Noise",
            "Makes-Noise"
        ],
        price: 23978167,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "craftancient": constructCubeDefinition({
        author: "AspectQuote",
        name: "Ancient Cube",
        properName: true,
        description: "The oldest cube in existence!",
        elements: [
            "Ancient",
            "Ancient",
            "Ancient",
            "Ancient",
            "Ancient",
            "Ancient",
            "Ancient",
            "Ancient",
            "Ancient",
            "Ancient"
        ],
        price: 1551647,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "beastly": constructCubeDefinition({
        author: "AspectQuote",
        name: "Beastly Cube",
        properName: true,
        description: "The organic-est cube in existence!",
        elements: [
            "Organic",
            "Organic",
            "Organic",
            "Organic",
            "Organic",
            "Organic",
            "Organic",
            "Organic",
            "Organic",
            "Organic"
        ],
        price: 2196150,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "boingy": constructCubeDefinition({
        author: "AspectQuote",
        name: "Boingy Cube",
        properName: true,
        description: "The bounciest cube in existence!",
        elements: [
            "Bouncy",
            "Bouncy",
            "Bouncy",
            "Bouncy",
            "Bouncy",
            "Bouncy",
            "Bouncy",
            "Bouncy",
            "Bouncy",
            "Bouncy"
        ],
        price: 37055040,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "cathedral": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cathedral Cube",
        properName: true,
        description: "The glassiest cube in existence!",
        elements: [
            "Glass",
            "Glass",
            "Glass",
            "Glass",
            "Glass",
            "Glass",
            "Glass",
            "Glass",
            "Glass",
            "Glass"
        ],
        price: 3905177,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "circuitboard": constructCubeDefinition({
        author: "AspectQuote",
        name: "Circuitboard Cube",
        properName: true,
        description: "The electronic-est cube in existence!",
        elements: [
            "Electronic",
            "Electronic",
            "Electronic",
            "Electronic",
            "Electronic",
            "Electronic",
            "Electronic",
            "Electronic",
            "Electronic",
            "Electronic"
        ],
        price: 8535405,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "ethereal": constructCubeDefinition({
        author: "AspectQuote",
        name: "Ethereal Cube",
        properName: true,
        description: "The haunted-est cube in existence!",
        elements: [
            "Haunted",
            "Haunted",
            "Haunted",
            "Haunted",
            "Haunted",
            "Haunted",
            "Haunted",
            "Haunted",
            "Haunted",
            "Haunted"
        ],
        price: 11930600,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "floatingisland": constructCubeDefinition({
        author: "AspectQuote",
        name: "Floating Island Cube",
        properName: true,
        description: "The heaviest cube in existence!",
        elements: [
            "Heavy",
            "Heavy",
            "Heavy",
            "Heavy",
            "Heavy",
            "Heavy",
            "Heavy",
            "Heavy",
            "Heavy",
            "Heavy"
        ],
        price: 2824317,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "garbage": constructCubeDefinition({
        author: "AspectQuote",
        name: "Garbage Cube",
        properName: true,
        description: "The plastic-est cube in existence!",
        elements: [
            "Plastic",
            "Plastic",
            "Plastic",
            "Plastic",
            "Plastic",
            "Plastic",
            "Plastic",
            "Plastic",
            "Plastic",
            "Plastic"
        ],
        price: 2555688,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "geode": constructCubeDefinition({
        author: "AspectQuote",
        name: "Geode Cube",
        properName: true,
        description: "The stoniest cube in existence!",
        elements: [
            "Stony",
            "Stony",
            "Stony",
            "Stony",
            "Stony",
            "Stony",
            "Stony",
            "Stony",
            "Stony",
            "Stony"
        ],
        price: 10527000,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "gleaming": constructCubeDefinition({
        author: "AspectQuote",
        name: "Gleaming Cube",
        properName: true,
        description: "The shiniest cube in existence!",
        elements: [
            "Shiny",
            "Shiny",
            "Shiny",
            "Shiny",
            "Shiny",
            "Shiny",
            "Shiny",
            "Shiny",
            "Shiny",
            "Shiny"
        ],
        price: 4423109,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "goopy": constructCubeDefinition({
        author: "AspectQuote",
        name: "Goopy Cube",
        properName: true,
        description: "The slimiest cube in existence!",
        elements: [
            "Slimy",
            "Slimy",
            "Slimy",
            "Slimy",
            "Slimy",
            "Slimy",
            "Slimy",
            "Slimy",
            "Slimy",
            "Slimy"
        ],
        price: 34820077,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "neodymium": constructCubeDefinition({
        author: "AspectQuote",
        name: "Neodymium Cube",
        properName: true,
        description: "The magnetic-est cube in existence!",
        elements: [
            "Magnetic",
            "Magnetic",
            "Magnetic",
            "Magnetic",
            "Magnetic",
            "Magnetic",
            "Magnetic",
            "Magnetic",
            "Magnetic",
            "Magnetic"
        ],
        price: 9192591,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "parfait": constructCubeDefinition({
        author: "AspectQuote",
        name: "Parfait Cube",
        properName: true,
        description: "The tastiest cube in existence!",
        elements: [
            "Edible",
            "Edible",
            "Edible",
            "Edible",
            "Edible",
            "Edible",
            "Edible",
            "Edible",
            "Edible",
            "Edible"
        ],
        price: 7099605,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "patchwork": constructCubeDefinition({
        author: "AspectQuote",
        name: "Patchwork Cube",
        properName: true,
        description: "The fabric-est cube in existence!",
        elements: [
            "Fabric",
            "Fabric",
            "Fabric",
            "Fabric",
            "Fabric",
            "Fabric",
            "Fabric",
            "Fabric",
            "Fabric",
            "Fabric"
        ],
        price: 21054000,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "permafrost": constructCubeDefinition({
        author: "AspectQuote",
        name: "Permafrost Cube",
        properName: true,
        description: "The coldest cube in existence!",
        elements: [
            "Cold",
            "Cold",
            "Cold",
            "Cold",
            "Cold",
            "Cold",
            "Cold",
            "Cold",
            "Cold",
            "Cold"
        ],
        price: 34010307,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "photon": constructCubeDefinition({
        author: "AspectQuote",
        name: "Photon Cube",
        properName: true,
        description: "The brightest cube in existence!",
        elements: [
            "Light-Emitting",
            "Light-Emitting",
            "Light-Emitting",
            "Light-Emitting",
            "Light-Emitting",
            "Light-Emitting",
            "Light-Emitting",
            "Light-Emitting",
            "Light-Emitting",
            "Light-Emitting"
        ],
        price: 16327593,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "soaking": constructCubeDefinition({
        author: "AspectQuote",
        name: "Soaking Cube",
        properName: true,
        description: "The wettest cube in existence!",
        elements: [
            "Wet",
            "Wet",
            "Wet",
            "Wet",
            "Wet",
            "Wet",
            "Wet",
            "Wet",
            "Wet",
            "Wet"
        ],
        price: 4108097,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "venomous": constructCubeDefinition({
        author: "AspectQuote",
        name: "Venomous Cube",
        properName: true,
        description: "The most poisonous cube in existence!",
        elements: [
            "Poisonous",
            "Poisonous",
            "Poisonous",
            "Poisonous",
            "Poisonous",
            "Poisonous",
            "Poisonous",
            "Poisonous",
            "Poisonous",
            "Poisonous"
        ],
        price: 41192609,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "missingtexture": constructCubeDefinition({
        author: "AspectQuote",
        name: "Missing Cube",
        description: "At least the lighting still kinda works...",
        elements: [
            "Exotic"
        ],
        rarity: "exotic",
        price: 653816586,
        quarkPrice: 2241
    }),
    "holywater": constructCubeDefinition({
        author: "AspectQuote",
        name: "Holy Water Cube",
        description: "Holy? Water? you're dumb. Water can't have holes.",
        elements: [
            "Shiny",
            "Shiny",
            "Shiny",
            "Shiny",
            "Shiny",
            "Wet",
            "Wet",
            "Wet",
            "Wet",
            "Wet",
            "Exotic"
        ],
        rarity: "exotic",
        price: 701185888,
        quarkPrice: 1111
    }),
    "goldenslime": constructCubeDefinition({
        author: "AspectQuote",
        name: "Golden Slime Cube",
        description: "Shiny and Slimy?",
        elements: [
            "Shiny",
            "Shiny",
            "Shiny",
            "Shiny",
            "Shiny",
            "Slimy",
            "Slimy",
            "Slimy",
            "Slimy",
            "Slimy",
            "Exotic"
        ],
        rarity: "exotic",
        price: 670366382,
        quarkPrice: 1474
    }),
    "giantsglasseye": constructCubeDefinition({
        author: "AspectQuote",
        name: "Giant's Glass Eye",
        description: "Thank goodness it can't see me.. right?",
        elements: [
            "Glass",
            "Glass",
            "Glass",
            "Glass",
            "Glass",
            "Haunted",
            "Haunted",
            "Haunted",
            "Haunted",
            "Haunted",
            "Exotic"
        ],
        rarity: "exotic",
        price: 652602650,
        quarkPrice: 1512
    }),
    "supercomputer": constructCubeDefinition({
        author: "AspectQuote",
        name: "Supercomputer Cube",
        description: "It can run a 5,000 cube inventory no sweat!",
        elements: [
            "Electronic",
            "Electronic",
            "Electronic",
            "Electronic",
            "Electronic",
            "Magnetic",
            "Magnetic",
            "Magnetic",
            "Magnetic",
            "Magnetic",
            "Exotic"
        ],
        rarity: "exotic",
        price: 1140989608,
        quarkPrice: 1500
    }),
    "unilithic": constructCubeDefinition({
        author: "Josh Lain",
        name: "Unilithic Cube",
        description: "...",
        elements: [
            "Heavy",
            "Electronic",
            "Haunted",
            "Light-Emitting",
            "Monolithic",
            "Monolithic",
            "Monolithic"
        ],
        rarity: "crafted",
        price: 2585297,
        quarkPrice: 423
    }),
    "mantle": constructCubeDefinition({
        author: "AspectQuote",
        name: "Mantle Cube",
        description: "Just beneath the crust...",
        elements: [
            "Hot",
            "Hot",
            "Stony",
            "Exotic"
        ],
        rarity: "exotic",
        price: 664209683,
        quarkPrice: 1551
    }),
    "brain": constructCubeDefinition({
        author: "Axleon",
        name: "Brain Cube",
        description: "It's... squishy?",
        elements: [
            "Slimy",
            "Wet",
            "Organic"
        ],
        rarity: "crafted",
        price: 2750000,
        quarkPrice: 152
    }),
    "gpu": constructCubeDefinition({
        author: "Axleon",
        name: "GPU Cube",
        description: "It's overpriced.",
        elements: [
            "Electronic",
            "Magnetic",
            "Plastic"
        ],
        rarity: "crafted",
        price: 2500000,
        quarkPrice: 139
    }),
    "cubegarita": constructCubeDefinition({
        author: "Axleon & Aspect",
        name: "Cube-Garita",
        description: "It's like a margarita, but with no drink and just the glass and also it's a cube!",
        elements: [
            "Glass"
        ],
        rarity: "crafted",
        price: 2250000,
        quarkPrice: 136
    }),
    "cave": constructCubeDefinition({
        author: "Axleon",
        name: "Cave Cube",
        description: "It's like stone swiss cheese!",
        elements: [
            "Heavy",
            "Organic",
            "Stony"
        ],
        rarity: "crafted",
        price: 2000000,
        quarkPrice: 142
    }),
    "redgeode": constructCubeDefinition({
        author: "Husky",
        name: "Red Geode Cube",
        description: "Bland on the outside, cool on the inside!",
        elements: [
            "Stony",
            "Shiny"
        ],
        rarity: "crafted",
        price: 1750000,
        quarkPrice: 112
    }),
    "badassfragone": constructCubeDefinition({
        author: "AspectQuote",
        name: "Badass Fragment (Big)",
        description: "Just one part of a whole",
        elements: [
            "Plastic",
            "Badass"
        ],
        rarity: "materialcube",
        price: 1000
    }),
    "badassfragtwo": constructCubeDefinition({
        author: "AspectQuote",
        name: "Badass Fragment (Medium)",
        description: "Just one part of a whole",
        elements: [
            "Plastic",
            "Badass"
        ],
        rarity: "materialcube",
        price: 500
    }),
    "badassfragthree": constructCubeDefinition({
        author: "AspectQuote",
        name: "Badass Fragment (Small)",
        description: "Just one part of a whole",
        elements: [
            "Plastic",
            "Badass"
        ],
        rarity: "materialcube",
        price: 250
    }),
    "capacitor": constructCubeDefinition({
        author: "AspectQuote",
        name: "Capacitor",
        description: "It's a capacitor.",
        elements: [
            "Electronic",
            "Planned"
        ],
        rarity: "materialcube",
        price: 100
    }),
    "neuron": constructCubeDefinition({
        author: "AspectQuote",
        name: "Neuron",
        description: "It's a neuron.",
        elements: [
            "Organic",
            "Wet",
            "Planned"
        ],
        rarity: "materialcube",
        price: 100
    }),
    "pane": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pane",
        description: "It's a glass pane.",
        elements: [
            "Glass",
            "Planned"
        ],
        rarity: "materialcube",
        price: 100
    }),
    "gemmaterial": constructCubeDefinition({
        author: "AspectQuote",
        name: "Gem",
        description: "It's a gem.",
        elements: [
            "Shiny",
            "Planned"
        ],
        rarity: "materialcube",
        price: 100
    }),
    "boulder": constructCubeDefinition({
        author: "AspectQuote",
        name: "Boulder",
        description: "It's a boulder.",
        elements: [
            "Stony",
            "Planned"
        ],
        rarity: "materialcube",
        price: 100
    }),
    "chalcedony": constructCubeDefinition({
        author: "AspectQuote",
        name: "Chalcedony",
        description: "A little gemstone bit.",
        elements: [
            "Shiny",
            "Planned"
        ],
        rarity: "materialcube",
        price: 100
    }),
    "suckers": constructCubeDefinition({
        author: "AspectQuote",
        name: "Suckers",
        description: "An octopus' grippers",
        elements: [
            "Organic",
            "Planned"
        ],
        rarity: "materialcube",
        price: 100
    }),
    "purplecalcite": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Calcite",
        description: "Some small crystals.",
        elements: [
            "Stony",
            "Shiny",
            "Planned"
        ],
        rarity: "materialcube",
        price: 100
    }),
    "pigment": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pigment",
        description: "A pile of reactive dust.",
        elements: [
            "Heavy",
            "Planned"
        ],
        rarity: "materialcube",
        price: 100
    }),
    "caramel": constructCubeDefinition({
        author: "AspectQuote",
        name: "Caramel",
        description: "Sweet candy stuff.",
        elements: [
            "Edible",
            "Planned"
        ],
        rarity: "materialcube",
        price: 100
    }),
    "scales": constructCubeDefinition({
        author: "AspectQuote",
        name: "Scales",
        description: "A pile of smooth scales.",
        elements: [
            "Organic",
            "Planned"
        ],
        rarity: "materialcube",
        price: 100
    }),
    "blacktile": constructCubeDefinition({
        author: "AspectQuote",
        name: "Black Tile",
        description: "It's a black tile.",
        elements: [
            "Plastic",
            "Planned"
        ],
        rarity: "materialcube",
        price: 100
    }),
    "whitetile": constructCubeDefinition({
        author: "AspectQuote",
        name: "White Tile",
        description: "It's a white tile.",
        elements: [
            "Plastic",
            "Planned"
        ],
        rarity: "materialcube",
        price: 100
    }),
    "bits": constructCubeDefinition({
        author: "AspectQuote",
        name: "Bits",
        description: "It's a bunch of 1s and 0s.",
        elements: [
            "Electronic",
            "Planned"
        ],
        rarity: "materialcube",
        price: 100
    }),
    "jasper": constructCubeDefinition({
        author: "Nate Webber",
        name: "Jasper Cube",
        description: "A beautiful red gem",
        elements: [
            "Shiny",
            "Stony"
        ],
        rarity: "crafted",
        quarkPrice: 122,
        price: 2250000
    }),
    "jade": constructCubeDefinition({
        author: "Nate Webber",
        name: "Jade Cube",
        description: "A beautiful green gem",
        elements: [
            "Shiny",
            "Stony"
        ],
        rarity: "crafted",
        quarkPrice: 122,
        price: 2250000
    }),
    "caramelapple": constructCubeDefinition({
        author: "Nate Webber",
        name: "Caramel Apple Cube",
        description: "Honestly a really cool seasonal treat.",
        elements: [
            "Edible",
            "Organic"
        ],
        rarity: "crafted",
        quarkPrice: 180,
        price: 2250000
    }),
    "purplecrystal": constructCubeDefinition({
        author: "Nate Webber",
        name: "Purple Crystal Cube",
        description: "",
        elements: [],
        rarity: "crafted",
        quarkPrice: 44,
        price: 2250000
    }),
    "octopus": constructCubeDefinition({
        author: "Nate Webber",
        name: "Octopus Cube",
        description: "Hentacle Tentai?!?",
        elements: [
            "Organic",
            "Slimy"
        ],
        rarity: "crafted",
        quarkPrice: 144,
        price: 2250000
    }),
    "paintbucket": constructCubeDefinition({
        author: "Nate Webber",
        name: "Paint Bucket Cube",
        description: "It's just a bucket of paint, nothing to see here!",
        elements: [
            "Heavy",
            "Wet"
        ],
        rarity: "crafted",
        quarkPrice: 129,
        price: 2250000
    }),
    "xpcube": constructCubeDefinition({
        author: "Sdoma",
        name: "XP Cube",
        description: "Green Hills FOREVERRRR!",
        elements: [
            "Light-Emitting",
            "Electronic"
        ],
        rarity: "crafted",
        quarkPrice: 151,
        price: 2250000
    }),
    "chessboard": constructCubeDefinition({
        author: "Husky",
        name: "Chessboard Cube",
        description: "Check, mate?",
        elements: [
            "Shiny",
            "Plastic"
        ],
        rarity: "crafted",
        quarkPrice: 149,
        price: 2250000
    }),
    "snek": constructCubeDefinition({
        author: "Philosoraptorus",
        name: "Snek Cube",
        description: "As much as it doesn't look like a regular cube, it's meant to be used in a cubic shape, hence why the whole body including the tail look like cubes. Similar cubes like cube kabob or medusa cube are quite irregular too, making the snake's irregularity acceptable in cube collector... sadly no Gold variant of da snake",
        elements: [
            "Organic",
            "Shiny"
        ],
        rarity: "crafted",
        quarkPrice: 629,
        price: 261763436
    }),
    "crtmonitor": constructCubeDefinition({
        author: "AspectQuote",
        name: "CRT Cube",
        description: "It's projecting!",
        elements: [
            "Electronic",
            "Light-Emitting",
            "Magnetic"
        ],
        rarity: "gold",
        price: 2122271,
        quarkPrice: 401
    }),
    "peppermint": constructCubeDefinition({
        author: "AspectQuote",
        name: "Peppermint Cube",
        description: "Pepper... mint? It's spicy? And sticky...",
        elements: [
            "Edible",
            "Shiny"
        ],
        rarity: "gold",
        price: 2088955,
        quarkPrice: 249
    }),
    "bismuth": constructCubeDefinition({
        author: "AspectQuote",
        name: "Bismuth Cube",
        description: "Lab-grown patterns",
        elements: [
            "Shiny",
            "Heavy",
            "Hard",
            "Pure"
        ],
        rarity: "gold",
        price: 1939321,
        quarkPrice: 148
    }),
    "sheenobsidian": constructCubeDefinition({
        author: "AspectQuote",
        name: "Sheen Obsidian Cube",
        description: "Pretty golden flecks.",
        elements: [
            "Shiny",
            "Heavy",
            "Hard"
        ],
        rarity: "gold",
        price: 2727887,
        quarkPrice: 157
    }),
    "neonoirmk2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Neo-Noir Cube Mk.2",
        description: "It comes from an even more different future.",
        elements: [
            "Electronic",
            "Heavy",
            "Light-Emitting"
        ],
        rarity: "gold",
        price: 2161549,
        quarkPrice: 170
    }),
    "rebar": constructCubeDefinition({
        author: "AspectQuote",
        name: "Rebar Cube",
        description: "Traces of krylon?",
        elements: [
            "Heavy",
            "Magnetic",
            "Hard"
        ],
        rarity: "gold",
        price: 2586009,
        quarkPrice: 185
    }),
    "unpossible": constructCubeDefinition({
        author: "AspectQuote",
        name: "Unpossible Cube",
        properName: true,
        description: "Unpossible is a word. Possibly.",
        elements: [
            "Shiny",
            "Plastic"
        ],
        rarity: "gold",
        price: 1909242,
        quarkPrice: 90
    }),
    "chivalrous": constructCubeDefinition({
        author: "AspectQuote",
        name: "Chivalrous Cube",
        description: "*And they say* chivalry is dead.",
        elements: [
            "Shiny",
            "Magnetic",
            "Heavy"
        ],
        rarity: "gold",
        price: 2370781,
        quarkPrice: 109
    }),
    "blackmarble": constructCubeDefinition({
        author: "AspectQuote",
        name: "Black Marble Cube",
        description: "Gold veins seep through the stone.",
        elements: [
            "Heavy",
            "Stony"
        ],
        rarity: "gold",
        price: 2100472,
        quarkPrice: 162
    }),
    "altar": constructCubeDefinition({
        author: "AspectQuote",
        name: "Altar Cube",
        description: "brb making a sacrifice #modernsociety",
        elements: [
            "Stony",
            "Wet",
            "Heavy"
        ],
        rarity: "gold",
        price: 2150417,
        quarkPrice: 118
    }),
    "pretzelburger": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pretzel Burger Cube",
        description: "Best burger.",
        elements: [
            "Edible",
            "Heavy"
        ],
        rarity: "gold",
        price: 2118271,
        quarkPrice: 220
    }),
    "constellation": constructCubeDefinition({
        author: "AspectQuote",
        name: "Constellation Cube",
        description: "You could have a big dipper! Goin' up and down, and around...",
        elements: [
            "Ancient",
            "Light-Emitting"
        ],
        rarity: "gold",
        price: 2202482,
        quarkPrice: 118
    }),
    "ultrawide": constructCubeDefinition({
        author: "AspectQuote",
        name: "Ultrawide Cube",
        description: "It's wide. For sure.",
        elements: [
            "Plastic"
        ],
        rarity: "gold",
        price: 2018760,
        quarkPrice: 184
    }),
    "coolcat": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cooooool Cat Cube",
        description: "Neckbeard cat",
        elements: [
            "Organic",
            "Haunted"
        ],
        rarity: "gold",
        price: 2018722,
        quarkPrice: 231
    }),
    "pepeclown": constructCubeDefinition({
        author: "AspectQuote",
        name: "PepeClown Cube",
        description: "Cloooooown!!! You're such a CLOOOOOWN duuuude!!!",
        elements: [
            "Makes-Noise",
            "Organic"
        ],
        rarity: "gold",
        price: 1919762,
        quarkPrice: 305
    }),
    "pepecringe": constructCubeDefinition({
        author: "AspectQuote",
        name: "PePain Cube",
        description: "dude you're so cringe. so so cringe.",
        elements: [
            "Makes-Noise",
            "Organic"
        ],
        rarity: "gold",
        price: 2735650,
        quarkPrice: 338
    }),
    "peperee": constructCubeDefinition({
        author: "AspectQuote",
        name: "PepeREE Cube",
        description: "REEEEEEEEEEEEEEEEEEEEEEEEE",
        elements: [
            "Makes-Noise",
            "Organic"
        ],
        rarity: "gold",
        price: 2641715,
        quarkPrice: 203
    }),
    "elf": constructCubeDefinition({
        author: "AspectQuote",
        name: "Elf Cube",
        description: "Making cubes for the little children!",
        elements: [
            "Organic",
            "Fabric"
        ],
        rarity: "relic",
        price: 18685
    }),
    "chimney": constructCubeDefinition({
        author: "AspectQuote",
        name: "Chimney Cube",
        description: "Sooty with santa's... booty?",
        elements: [
            "Stony",
            "Hot"
        ],
        rarity: "cubic",
        price: 141232
    }),
    "vf1": constructCubeDefinition({
        author: "AspectQuote",
        name: "Rosebud Cube",
        description: "Sometimes, it's good to stop and smell it.",
        elements: [
            "Organic",
            "Fresh"
        ],
        rarity: "rare",
        price: 127
    }),
    "vf2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Crocus Cube",
        description: "Full sun, or partial shade.",
        elements: [
            "Organic",
            "Fresh"
        ],
        rarity: "rare",
        price: 135
    }),
    "vf3": constructCubeDefinition({
        author: "AspectQuote",
        name: "Tulip Cube",
        description: "I bet you have tu-lips!",
        elements: [
            "Organic",
            "Fresh"
        ],
        rarity: "rare",
        price: 143
    }),
    "unsignedletter": constructCubeDefinition({
        author: "AspectQuote",
        name: "Unsigned Cube",
        description: "It's a box with an admiration note inside.",
        elements: [
            "Wet",
            "Light"
        ],
        rarity: "epic",
        price: 224
    }),
    "rabbitplush": constructCubeDefinition({
        author: "AspectQuote",
        name: "Plush Rabbit Cube",
        description: "A-freaking-dorable.",
        elements: [
            "Bouncy",
            "Fabric"
        ],
        rarity: "legendary",
        price: 2871
    }),
    "hateful": constructCubeDefinition({
        author: "AspectQuote",
        name: "Hateful Cube",
        description: "The worst aesthetic 💅✨💖",
        elements: [
            "Haunted",
            "Wet",
            "Fabric"
        ],
        rarity: "gold",
        price: 9_358_122,
        quarkPrice: 1127
    }),
    "goodbye": constructCubeDefinition({
        author: "AspectQuote",
        name: "Goodbye Cube",
        description: "Velvet Valet",
        elements: [
            "Shiny",
            "Fabric"
        ],
        rarity: "uncommon",
        price: 21
    }),
    "manncube": constructCubeDefinition({
        author: "AspectQuote",
        name: "MannCube Token",
        description: "For purchasing luck upgrades, among other things.",
        elements: [
            "Heavy",
            "Shiny"
        ],
        rarity: "relic",
        price: 15284
    }),
    "lamentable": constructCubeDefinition({
        author: "AspectQuote",
        name: "Lamentable Cube",
        description: "For those who played coinflip when it was too rigged to play.",
        elements: [
            "Light-Emitting",
            "Magnetic"
        ],
        rarity: "relic",
        price: 14852
    }),
    "tsunami": constructCubeDefinition({
        author: "AspectQuote",
        name: "Tsunami Cube",
        description: "Is it a great wave?",
        elements: [
            "Wet",
            "Wet"
        ],
        rarity: "gold",
        price: 2767183,
        quarkPrice: 56
    }),
    "forestfire": constructCubeDefinition({
        author: "AspectQuote",
        name: "Forest Fire Cube",
        description: "Where will the squirrels live now?!",
        elements: [
            "Hot",
            "Organic"
        ],
        rarity: "cubic",
        price: 128094,
        quarkPrice: cubicSmallQuarkValue
    }),
    "nuked": constructCubeDefinition({
        author: "AspectQuote",
        name: "Nuked Cube",
        description: "A little more than just microwaved.",
        elements: [
            "Hot",
            "Poisonous"
        ],
        rarity: "relic",
        price: 15974
    }),
    "locust": constructCubeDefinition({
        author: "AspectQuote",
        name: "Locust Cube",
        description: "Bugs give me the jeebies.",
        elements: [
            "Organic",
            "Light"
        ],
        rarity: "legendary",
        price: 1298
    }),
    "famine": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube of Famine",
        description: "Ye olde fields have been destroyed.",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "epic",
        price: 287
    }),
    "hurricane": constructCubeDefinition({
        author: "Parallaxx, edited by Aspect",
        name: "Hurricane Cube",
        description: "There is a difference, you know.",
        elements: [
            "Wet",
            "Painted"
        ],
        rarity: "rare",
        price: 291
    }),
    "climatechanged": constructCubeDefinition({
        author: "AspectQuote",
        name: "Climate Changed Cube",
        description: "Hot places got hotter, cold places got colder.",
        elements: [
            "Wet",
            "Hot",
            "Cold"
        ],
        rarity: "uncommon",
        price: 26
    }),
    "wormhole": constructCubeDefinition({
        author: "AspectQuote",
        name: "Wormhole Cube",
        description: "Travelling to the nexus!",
        elements: [
            "Light-Emitting",
            "Dull"
        ],
        price: 11
    }),
    "pear": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pear Cube",
        description: "Can you collect a pair of pears?",
        elements: [
            "Edible",
            "Organic",
            "Fresh"
        ],
        rarity: "rare",
        price: 115
    }),
    "roundearth": constructCubeDefinition({
        author: "AspectQuote",
        name: "Round Earth Cube",
        description: "A ROUND planet? Who would believe that crap?",
        elements: [
            "Wet",
            "Painted"
        ],
        rarity: "epic",
        price: 227
    }),
    "dancefloor": constructCubeDefinition({
        author: "AspectQuote",
        name: "Dance Floor Cube",
        description: "Get down on it!",
        elements: [
            "Electronic",
            "Light-Emitting"
        ],
        rarity: "legendary",
        price: 1907
    }),
    "darkmatter": constructCubeDefinition({
        author: "AspectQuote",
        name: "Dark Matter Cube",
        description: "Something we can't understand, encapsulated.",
        elements: [
            "Heavy",
            "Glass"
        ],
        rarity: "legendary",
        price: 1288
    }),
    "quantum": constructCubeDefinition({
        author: "AspectQuote",
        name: "Quantum Cube",
        description: "The REAL smallest cube in existence, highly radioactive.",
        elements: [
            "Plastic",
            "Poisonous",
            "Light"
        ],
        rarity: "legendary",
        price: 1580
    }),
    "aldrins": constructCubeDefinition({
        author: "AspectQuote",
        name: "Aldrin's Cube",
        description: "Equipment for the intense vacuum of space.",
        elements: [
            "Shiny",
            "Heavy"
        ],
        rarity: "gold",
        price: 2736039,
        quarkPrice: 566
    }),
    "grill": constructCubeDefinition({
        author: "AspectQuote",
        name: "Grill Cube",
        description: "I need a grillfriend",
        elements: [
            "Magnetic",
            "Hot"
        ],
        rarity: "gold",
        price: 2170355,
        quarkPrice: 276
    }),
    "seeno": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube That Sees No Evil",
        description: "See No Evil.",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "legendary",
        price: 1520
    }),
    "hearno": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube That Hears No Evil",
        description: "Hear No Evil.",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "legendary",
        price: 1638
    }),
    "speakno": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube That Speaks No Evil",
        description: "Speak No Evil.",
        elements: [
            "Organic",
            "Dull"
        ],
        rarity: "legendary",
        price: 1762
    }),
    "scrambling": constructCubeDefinition({
        author: "AspectQuote",
        name: "Scrambling Cube",
        description: "'I never realized how much shama's oshamas scramble'",
        elements: [
            "Bouncy",
            "Organic",
            "Pure"
        ],
        rarity: "gold",
        price: 3376681,
        quarkPrice: 390
    }),
    "orangeterra": constructCubeDefinition({
        author: "AspectQuote",
        name: "Orange Terracotta Cube",
        description: "It's gonna be all over ya like...",
        elements: [
            "Heavy",
            "Stony"
        ],
        price: 16
    }),
    "redterra": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Terracotta Cube",
        description: "It's gonna be all over ya like...",
        elements: [
            "Heavy",
            "Stony"
        ],
        price: 16
    }),
    "purpleterra": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Terracotta Cube",
        description: "It's gonna be all over ya like...",
        elements: [
            "Heavy",
            "Stony"
        ],
        price: 16
    }),
    "blueterra": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Terracotta Cube",
        description: "It's gonna be all over ya like...",
        elements: [
            "Heavy",
            "Stony"
        ],
        price: 16
    }),
    "bluespray": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Spray-Paint Cube",
        description: "High and a winner, pay the front line, take the don'ts",
        elements: [
            "Wet",
            "Shiny"
        ],
        rarity: "legendary",
        price: 2133
    }),
    "cyanspray": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cyan Spray-Paint Cube",
        description: "He's coming out again for a new point",
        elements: [
            "Wet",
            "Shiny"
        ],
        rarity: "legendary",
        price: 2153
    }),
    "greenspray": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Spray-Paint Cube",
        description: "Get your bets now, ladies and gentlemen",
        elements: [
            "Wet",
            "Shiny"
        ],
        rarity: "legendary",
        price: 2125
    }),
    "pinkspray": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Spray-Paint Cube",
        description: "Four four the point's marked four",
        elements: [
            "Wet",
            "Shiny"
        ],
        rarity: "legendary",
        price: 2184
    }),
    "redspray": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Spray-Paint Cube",
        description: "Ace Deuce craps wants four x4",
        elements: [
            "Wet",
            "Shiny"
        ],
        rarity: "legendary",
        price: 2180
    }),
    "yellowspray": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Spray-Paint Cube",
        description: "Ace Deuce-, ace-, ace-, deuce- Crap-, crap want four-crap want four",
        elements: [
            "Wet",
            "Shiny"
        ],
        rarity: "legendary",
        price: 2121
    }),
    "rainbowspray": constructCubeDefinition({
        author: "AspectQuote",
        name: "Rainbow Spray-Paint Cube",
        description: "Who wants-who wants the hard four? Five want four (check me out, y'all)",
        elements: [
            "Wet",
            "Shiny"
        ],
        rarity: "exotic",
        price: 138_046_069,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "pier": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pier Cube",
        description: "Don't take a long walk off it",
        elements: [
            "Wet",
            "Heavy"
        ],
        rarity: "gold",
        price: 3579857,
        quarkPrice: 394
    }),
    "blackcat": constructCubeDefinition({
        author: "AspectQuote",
        name: "Black Cat Cube",
        description: "Peering through the darkness.",
        elements: [
            "Organic",
            "Haunted"
        ],
        rarity: "gold",
        price: 3438143,
        quarkPrice: 308
    }),
    "cubepedia": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cubepedia Cube",
        description: "A cube that has every cube!",
        elements: [
            "Heavy",
            "Shiny",
            "Exotic"
        ],
        rarity: "exotic",
        price: 121_252_373,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "meatball": constructCubeDefinition({
        author: "AspectQuote",
        name: "Swedish Cube",
        description: "But does it sell furniture?",
        elements: [
            "Edible",
            "Wet"
        ],
        rarity: "cubic",
        price: 126472
    }),
    "hilbert": constructCubeDefinition({
        author: "AspectQuote",
        name: "Hilbert Cube",
        properName: true,
        description: "Is it impossible? No.",
        elements: [
            "Shiny",
            "Plastic"
        ],
        rarity: "gold",
        price: 1924764,
        quarkPrice: 327
    }),
    "orthographic": constructCubeDefinition({
        author: "AspectQuote",
        name: "Orthographic Cube",
        description: "It's actually different I promise.",
        elements: [
            "Shiny",
            "Plastic"
        ],
        rarity: "legendary",
        price: 2104
    }),
    "greenjar": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Jar Cube",
        description: "It's still good, I'm not really sure why it was thrown out.",
        elements: [
            "Shiny",
            "Magnetic"
        ],
        price: 14
    }),
    "bluejar": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Jar Cube",
        description: "It's still good, I'm not really sure why it was thrown out.",
        elements: [
            "Shiny",
            "Magnetic"
        ],
        price: 14
    }),
    "purplejar": constructCubeDefinition({
        author: "AspectQuote",
        name: "Purple Jar Cube",
        description: "It's still good, I'm not really sure why it was thrown out.",
        elements: [
            "Shiny",
            "Magnetic"
        ],
        price: 14
    }),
    "redjar": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Jar Cube",
        description: "It's still good, I'm not really sure why it was thrown out.",
        elements: [
            "Shiny",
            "Magnetic"
        ],
        price: 14
    }),
    "basesixtyfour": constructCubeDefinition({
        author: "AspectQuote",
        name: "Base64 Cube",
        description: "V2h5IHdvdWxkIHlvdSBnbyBvdXQgb2YgeW91ciB3YXkgdG8gcmVhZCB0aGlzPw==",
        elements: [
            "Plastic",
            "Light"
        ],
        rarity: "epic",
        price: 256
    }),
    "cvsreceipt": constructCubeDefinition({
        author: "AspectQuote",
        name: "Receipt Cube",
        description: "So here's a summary of what you bought. Also here's 4 ads. Also join our club! Also here's a subscription service you can buy...",
        elements: [
            "Fabric",
            "Heavy"
        ],
        rarity: "cubic",
        price: 146811,
        quarkPrice: cubicSmallQuarkValue
    }),
    "picklejar": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pickle Jar Cube",
        description: "So tasty... but I can't OPEN IT!!!",
        elements: [
            "Heavy",
            "Edible",
            "Wet",
            "Reeking"
        ],
        rarity: "cubic",
        price: 138484
    }),
    "rhodesian": constructCubeDefinition({
        author: "AspectQuote",
        name: "Rhodesian Ridgeback Cube",
        description: "Some of that authentic sewer pickle flavor.",
        elements: [
            "Edible",
            "Wet",
            "Poisonous",
            "Reeking",
            "Reeking",
            "Reeking"
        ],
        rarity: "crafted",
        price: 1367740,
        quarkPrice: 34
    }),
    "workingout": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube That Isn't Working Out",
        properName: true,
        description: "Aishite! Aishite!",
        elements: [
            "Haunted",
            "Wet",
            "Exotic"
        ],
        rarity: "exotic",
        price: 138_001_740,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "bomb": constructCubeDefinition({
        author: "9K48, Edits by Aspect",
        name: "Explosive Cube",
        description: "The cube has been planted.",
        elements: [
            "Plastic",
            "Electronic"
        ],
        rarity: "cubic",
        price: 150527,
        quarkPrice: cubicSmallQuarkValue
    }),
    "miniminotaur": constructCubeDefinition({
        author: "Parallaxx",
        name: "Mini Minotaur Cube",
        description: "Giving the tar tar to tim tim.",
        elements: [
            "Edible",
            "Organic"
        ],
        rarity: "cubic",
        price: 120453
    }),
    "paradragon": constructCubeDefinition({
        author: "Parallaxx",
        name: "Fire Dragon Cube",
        description: "Village to burn down not included.",
        elements: [
            "Hot",
            "Heavy"
        ],
        rarity: "gold",
        price: 2148052,
        quarkPrice: 804
    }),
    "rottinglog": constructCubeDefinition({
        author: "Husky",
        name: "Rotting Log Cube",
        description: "It's teeming with small creatures.",
        elements: [
            "Organic",
            "Wet"
        ],
        rarity: "cubic",
        price: 152749,
        quarkPrice: cubicSmallQuarkValue
    }),
    "terrarium": constructCubeDefinition({
        author: "Sdoma",
        name: "Terrarium Cube",
        description: "A tiny ecosystem.",
        elements: [
            "Glass",
            "Wet",
            "Organic"
        ],
        rarity: "cubic",
        price: 145812
    }),
    "millennium": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cube of the Millennium",
        properName: true,
        description: "The 1,000th cube added to CCO. What a journey it's been so far.",
        elements: [
            "Glass",
            "Electronic",
            "Magnetic",
            "Heavy"
        ],
        rarity: "mythic",
        price: 500_777_777,
        quarkPrice: 50_777
    }),
    "stained": constructCubeDefinition({
        author: "AspectQuote",
        name: "Stained Cube",
        properName: true,
        description: "The most painted cube in existence!",
        elements: [
            "Painted",
            "Painted",
            "Painted",
            "Painted",
            "Painted",
            "Painted",
            "Painted",
            "Painted",
            "Painted",
            "Painted"
        ],
        price: 4812766,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "tough": constructCubeDefinition({
        author: "AspectQuote",
        name: "Tough Cube",
        properName: true,
        description: "The hardest cube in existence!",
        elements: [
            "Hard",
            "Hard",
            "Hard",
            "Hard",
            "Hard",
            "Hard",
            "Hard",
            "Hard",
            "Hard",
            "Hard"
        ],
        price: 11941176,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "pillow": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pillow Cube",
        properName: true,
        description: "The lightest cube in existence!",
        elements: [
            "Light",
            "Light",
            "Light",
            "Light",
            "Light",
            "Light",
            "Light",
            "Light",
            "Light",
            "Light"
        ],
        price: 5338636,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "boring": constructCubeDefinition({
        author: "AspectQuote",
        name: "Boring Cube",
        properName: true,
        description: "The dullest cube in existence!",
        elements: [
            "Dull",
            "Dull",
            "Dull",
            "Dull",
            "Dull",
            "Dull",
            "Dull",
            "Dull",
            "Dull",
            "Dull"
        ],
        price: 5536364,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "immaculate": constructCubeDefinition({
        author: "AspectQuote",
        name: "Immaculate Cube",
        properName: true,
        description: "The purest cube in existence!",
        elements: [
            "Pure",
            "Pure",
            "Pure",
            "Pure",
            "Pure",
            "Pure",
            "Pure",
            "Pure",
            "Pure",
            "Pure"
        ],
        price: 12876000,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "brandnew": constructCubeDefinition({
        author: "AspectQuote",
        name: "Brand New Cube",
        properName: true,
        description: "The freshest cube in existence!",
        elements: [
            "Fresh",
            "Fresh",
            "Fresh",
            "Fresh",
            "Fresh",
            "Fresh",
            "Fresh",
            "Fresh",
            "Fresh",
            "Fresh"
        ],
        price: 19333333,
        quarkPrice: ultMatQuarkValue,
        rarity: ultMatRarity
    }),
    "butt": constructCubeDefinition({
        author: "AspectQuote",
        name: "Butt Cube",
        description: "Why is everyone so mean 2 me 💔",
        elements: [
            "Fresh",
            "Organic",
            "Edible"
        ],
        rarity: "cubic",
        price: 172704,
        quarkPrice: cubicSmallQuarkValue
    }),
    "autumnleaf1": constructCubeDefinition({
        author: "AspectQuote",
        name: "Autumn Leaf Cube",
        description: "Crunch Crunch.",
        elements: [
            "Organic",
            "Wet",
            "Fresh"
        ],
        price: 14
    }),
    "autumnleaf2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Autumn Leaf Cube",
        description: "Crunch Crunch.",
        elements: [
            "Organic",
            "Wet",
            "Fresh"
        ],
        price: 14
    }),
    "autumnleaf3": constructCubeDefinition({
        author: "AspectQuote",
        name: "Autumn Leaf Cube",
        description: "Crunch Crunch.",
        elements: [
            "Organic",
            "Wet",
            "Fresh"
        ],
        price: 14
    }),
    "autumnleaf4": constructCubeDefinition({
        author: "AspectQuote",
        name: "Autumn Leaf Cube",
        description: "Crunch Crunch.",
        elements: [
            "Organic",
            "Wet",
            "Fresh"
        ],
        price: 14
    }),
    "coolmush1": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cool Mushroom Cube",
        description: "You seem chill.",
        elements: [
            "Organic",
            "Cold",
            "Hard"
        ],
        rarity: "uncommon",
        price: 34
    }),
    "coolmush2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cool Mushroom Cube",
        description: "You seem chill.",
        elements: [
            "Organic",
            "Cold",
            "Hard"
        ],
        rarity: "uncommon",
        price: 35
    }),
    "firehydrant1": constructCubeDefinition({
        author: "AspectQuote",
        name: "Fire Hydrant Cube",
        description: "Damn.. I'm thirsty... 'How Thirsty...'",
        elements: [
            "Heavy",
            "Hard",
            "Magnetic"
        ],
        rarity: "uncommon",
        price: 41
    }),
    "firehydrant2": constructCubeDefinition({
        author: "AspectQuote",
        name: "Yellow Fire Hydrant Cube",
        description: "Damn.. I'm thirsty... 'How Thirsty...'",
        elements: [
            "Heavy",
            "Hard",
            "Magnetic"
        ],
        rarity: "uncommon",
        price: 41
    }),
    "tumbleweed": constructCubeDefinition({
        author: "AspectQuote",
        name: "Tumbleweed Cube",
        description: "I feel as if this would have issues tumbling.",
        elements: [
            "Light",
            "Dull",
            "Bouncy"
        ],
        rarity: "epic",
        price: 271
    }),
    "nest": constructCubeDefinition({
        author: "AspectQuote",
        name: "Nest Cube",
        description: "For the birds who are all squared away!",
        elements: [
            "Light",
            "Dull",
            "Makes-Noise"
        ],
        rarity: "epic",
        price: 255
    }),
    "brownpaperbag": constructCubeDefinition({
        author: "AspectQuote",
        name: "Paper Bag Cube",
        description: "I wonder if someone's lunch is in there...",
        elements: [
            "Light",
            "Dull"
        ],
        rarity: "legendary",
        price: 1452
    }),
    "compactedspice": constructCubeDefinition({
        author: "AspectQuote",
        name: "Compacted Spice Cube",
        description: "So *that's* why there's a spice shortage!",
        elements: [
            "Pure",
            "Hot"
        ],
        rarity: "legendary",
        price: 1598
    }),
    "pipebomb": constructCubeDefinition({
        author: "AspectQuote",
        name: "Demolitionist's Cube",
        properName: true,
        description: "KA-BOOM! (Would they even still call these 'rollers'?)",
        elements: [
            "Light-Emitting",
            "Heavy",
            "Hard"
        ],
        rarity: "relic",
        price: 11982
    }),
    "jamdanish": constructCubeDefinition({
        author: "AspectQuote",
        name: "Danish Cube",
        description: "Did you know they're called danishes because they're danish?",
        elements: [
            "Edible",
            "Cold",
            "Slimy"
        ],
        rarity: "relic",
        price: 10989
    }),
    "acorn": constructCubeDefinition({
        author: "AspectQuote",
        name: "Acorn Cube",
        description: "I would make a-corny joke here but I can't think of any.",
        elements: [
            "Organic",
            "Shiny",
            "Light"
        ],
        rarity: "cubic",
        price: 152452
    }),
    "splitrail": constructCubeDefinition({
        author: "AspectQuote",
        name: "Split-Rail Cube",
        description: "I wonder what split-rail fences were meant to keep out.",
        elements: [
            "Heavy",
            "Wet",
            "Dull"
        ],
        rarity: "cubic",
        price: 160078
    }),
    "tomatosoup": constructCubeDefinition({
        author: "AspectQuote",
        name: "Tomato Soup Cube",
        description: "The 3rd best soup. Objectively.",
        elements: [
            "Edible",
            "Hot",
            "Wet"
        ],
        rarity: "cubic",
        price: 156755
    }),
    "pumpkinspicelatte": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pumpkin Spice Cube",
        description: "Dang that's tasty. And seasonal!",
        elements: [
            "Edible",
            "Hot",
            "Light",
            "Wet",
            "Glass"
        ],
        rarity: "gold",
        price: 2591349,
        quarkPrice: 455
    }),
    "dogg": constructCubeDefinition({
        author: "AspectQuote",
        name: "Dogg Cube",
        description: "Not the snoop version; we couldn't afford that.",
        elements: [
            "Organic",
            "Haunted",
            "Pure"
        ],
        rarity: "gold",
        price: 2599697,
        quarkPrice: 591
    }),
    "paracone": constructCubeDefinition({
        author: "Parallaxx",
        name: "Traffic Cone 'Cube'",
        description: "HIT IT. HIT IT NOW.",
        elements: [
            "Plastic",
            "Bouncy",
            "Shiny"
        ],
        price: 19
    }),
    "mangocone": constructCubeDefinition({
        author: "MangoKitten",
        name: "Traffic 'Cone' Cube",
        description: "HIT IT. HIT IT NOW.",
        elements: [
            "Plastic",
            "Bouncy",
            "Shiny"
        ],
        price: 19
    }),
    "paranagiri": constructCubeDefinition({
        author: "Parallaxx",
        name: "Nagiri 'Cube'",
        description: "Ricey but not spicy.",
        elements: [
            "Edible",
            "Wet"
        ],
        price: 21
    }),
    "koigrunt": constructCubeDefinition({
        author: "Koipetal",
        name: "Guh Huggh Cube",
        description: "Guh, Gah...",
        elements: [
            "Wet",
            "Makes-Noise",
            "Organic",
            "Exotic"
        ],
        rarity: "exotic",
        price: 116_502_784,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "linkballotbox": constructCubeDefinition({
        author: "Link",
        name: "Ballot Cube",
        description: "Cubey-mon go to the polls!",
        elements: [
            "Heavy",
            "Dull"
        ],
        rarity: "uncommon",
        price: 25
    }),
    "linkboredguy": constructCubeDefinition({
        author: "Link",
        name: "Bored Guy Cube",
        description: "Boooooring!!!",
        elements: [
            "Dull",
            "Organic"
        ],
        rarity: "uncommon",
        price: 21
    }),
    "linkfawkes": constructCubeDefinition({
        author: "Link",
        name: "Revolutionary Cube",
        description: "'Guy' 'Fox'? Is that how you spell it?",
        elements: [
            "Haunted",
            "Hard"
        ],
        rarity: "epic",
        price: 232
    }),
    "linkshoneycomb": constructCubeDefinition({
        author: "Link",
        name: "Honeycomb Cube",
        description: "Why would you want to comb honey? It doesn't even have any hair!",
        elements: [
            "Edible",
            "Shiny",
            "Wet"
        ],
        rarity: "epic",
        price: 244
    }),
    "linksfreoncube": constructCubeDefinition({
        author: "Link",
        name: "Freon Cube",
        description: "Keeps your refrigerator running... is it?",
        elements: [
            "Cold",
            "Cold",
            "Wet"
        ],
        rarity: "legendary",
        price: 1740
    }),
    "linksgem": constructCubeDefinition({
        author: "Link",
        name: "Garnet Cube",
        description: "Sparkles like the ocean... if it was lime green.",
        elements: [
            "Hard",
            "Shiny",
            "Stony"
        ],
        rarity: "legendary",
        price: 1632
    }),
    "linksmilkshake": constructCubeDefinition({
        author: "Link (Edits by Aspect)",
        name: "Draft Cube",
        description: "Tastes terrible.",
        elements: [
            "Poisonous",
            "Glass",
            "Wet",
            "Cold"
        ],
        rarity: "relic",
        price: 12228
    }),
    "mangoindustrial": constructCubeDefinition({
        author: "MangoKitten",
        name: "Industrial Cube",
        description: "I wonder what it manufactures.",
        elements: [
            "Dull",
            "Heavy",
            "Electronic"
        ],
        rarity: "relic",
        price: 12004
    }),
    "linksvines": constructCubeDefinition({
        author: "Link (Edits by Aspect)",
        name: "Vine Cube",
        description: "It seems that vines grew around a cube, but when the cube was removed, the vines retained their shape!",
        elements: [
            "Wet",
            "Organic",
            "Painted"
        ],
        rarity: "relic",
        price: 14205
    }),
    "linksneapolitan": constructCubeDefinition({
        author: "Link (Edits by Aspect)",
        name: "Neapolitan Cube",
        description: "Triple the flavors, triple the price... triple the age.",
        elements: [
            "Edible",
            "Cold",
            "Ancient"
        ],
        rarity: "epic",
        price: 228
    }),
    "linksninja": constructCubeDefinition({
        author: "Link (Edits by Aspect)",
        name: "Ninja Cube",
        description: "Practicing dash-reset tech.",
        elements: [
            "Haunted",
            "Fabric",
            "Organic"
        ],
        rarity: "cubic",
        price: 160140
    }),
    "linksradish": constructCubeDefinition({
        author: "Link (Edits by Aspect)",
        name: "Radish Cube",
        description: "Do you know what this is? It's a radish.",
        elements: [
            "Edible",
            "Organic",
            "Fresh"
        ],
        rarity: "cubic",
        price: 149642,
        quarkPrice: cubicSmallQuarkValue
    }),
    "mangospolluted": constructCubeDefinition({
        author: "MangoKitten",
        name: "Polluted Cube",
        description: "Uh oh. Stinky. (please laugh)",
        elements: [
            "Wet",
            "Poisonous",
            "Slimy"
        ],
        rarity: "cubic",
        price: 172563
    }),
    "sneejcd": constructCubeDefinition({
        author: "sneej",
        name: "CD Cube",
        description: "or is it a DVD?",
        elements: [
            "Plastic",
            "Shiny",
            "Ancient"
        ],
        rarity: "gold",
        price: 1902833,
        quarkPrice: 304
    }),
    "linkswolf": constructCubeDefinition({
        author: "Link",
        name: "Wolf Cube",
        description: "woof.",
        elements: [
            "Organic",
            "Ancient"
        ],
        rarity: "gold",
        price: 2045820,
        quarkPrice: 123
    }),
    "sneejmime": constructCubeDefinition({
        author: "sneej",
        name: "Mime Cube",
        description: "I think it's acting like it's stuck in a cube.",
        elements: [
            "Dull",
            "Painted",
            "Pure"
        ],
        rarity: "gold",
        price: 2421672,
        quarkPrice: 248
    }),
    "hazardous": constructCubeDefinition({
        author: "AspectQuote",
        name: "Hazardous Cube",
        description: "Warning: Major Cube Detected.",
        elements: [
            "Plastic",
            "Plastic",
            "Shiny",
            "Shiny",
            "Hard",
            "Hard",
            "Electronic",
            "Electronic",
            "Exotic"
        ],
        rarity: "exotic",
        price: 804444172,
        quarkPrice: 1703
    }),
    "polkacapsule": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Polka Dotted Cube",
        description: "Dots hither and thither.",
        elements: [
            "Plastic",
            "Magnetic",
            "Heavy"
        ],
        rarity: "epic",
        price: 371
    }),
    "elixir": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Elixir Cube",
        description: "Haha it would be crazy if it was a love potion...",
        elements: [
            "Glass",
            "Poisonous",
            "Wet"
        ],
        rarity: "legendary",
        price: 2073
    }),
    "chalkboard": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Chalkboard Cube",
        description: "Chalk-full of possibilities!",
        elements: [
            "Makes-Noise",
            "Heavy",
            "Painted"
        ],
        rarity: "legendary",
        price: 1721
    }),
    "heartratemonitor": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Vascular Cube",
        description: "I wish they would just hold the stethoscope still!",
        elements: [
            "Electronic",
            "Light-Emitting",
            "Makes-Noise"
        ],
        rarity: "epic",
        price: 266
    }),
    "striped": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Jailed Cube",
        description: "Preparing for the ol' ball and chain.",
        elements: [
            "Fabric"
        ],
        price: 19
    }),
    "houndstooth": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Houndstooth Cube",
        description: "Hmm. Yes. Good pattern. I like it.",
        elements: [
            "Painted"
        ],
        rarity: "uncommon",
        price: 28
    }),
    "barcode": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Barcode Cube",
        description: "*BEEP* Scan failed.",
        elements: [
            "Painted",
            "Light"
        ],
        price: 15
    }),
    "static": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Splatter Cube II",
        description: "Just like mister pollock would make!",
        elements: [
            "Painted",
            "Heavy"
        ],
        rarity: "uncommon",
        price: 25
    }),
    "infested": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Infested Cube",
        description: "You can see their eyes, looking at you.",
        elements: [
            "Haunted",
            "Glass",
            "Organic"
        ],
        rarity: "rare",
        price: 227
    }),
    "topographical": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Topographical Cube",
        description: "An altitude map of the cube-iverse. Appropriately, it is in cube form!",
        elements: [
            "Haunted",
            "Glass",
            "Organic"
        ],
        rarity: "rare",
        price: 255
    }),
    "confetti": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Confetti Cube",
        description: "I never understood confetti. You get that weird-looking explosion then a GIANT mess to clean up?",
        elements: [
            "Light",
            "Plastic",
            "Ancient"
        ],
        rarity: "relic",
        price: 9821
    }),
    "perceiving": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Perceiving Cube",
        description: "It sees things. I think.",
        elements: [
            "Haunted",
            "Organic",
            "Slimy"
        ],
        rarity: "relic",
        price: 11219
    }),
    "general": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "General Cube",
        description: "A high-ranking member of the Cubed Forces. Just look at those medals!",
        elements: [
            "Organic",
            "Fabric",
            "Makes-Noise"
        ],
        rarity: "cubic",
        price: 253659
    }),
    "eclipse": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Eclipse Cube",
        description: "Only very rarely does the eclipse happen.",
        elements: [
            "Light-Emitting",
            "Heavy",
            "Hot"
        ],
        rarity: "cubic",
        price: 270284,
        properName: true,
        quarkPrice: cubicSmallQuarkValue,
        specialSeeds: [
            {
                "idx": [
                    21
                ],
                "multi": 90,
                name: "Cube of The Eclipse"
            }
        ]
    }),
    "twilight": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Twilight Cube",
        description: "The sunset cube if it was good.",
        elements: [
            "Light-Emitting",
            "Painted",
            "Light"
        ],
        rarity: "gold",
        price: 2172855,
        quarkPrice: 159,
        specialSeeds: [
            {
                "idx": [
                    132
                ],
                "multi": 20,
                name: "Sunset Cube II"
            }
        ]
    }),
    "emo": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Emo Cube",
        description: "It's not a phase, mom.",
        elements: [
            "Organic",
            "Painted",
            "Wet"
        ],
        rarity: "gold",
        price: 2400795,
        quarkPrice: 212
    }),
    "crowded": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Crowded Cube",
        description: "Family Picture!",
        elements: [
            "Painted",
            "Glass",
            "Exotic"
        ],
        rarity: "exotic",
        price: 120_876_544,
        quarkPrice: infusionExoticQuarkPrice,
        specialSeeds: [
            {
                "idx": [
                    6, 8, 41, 77, 89, 92
                ],
                "multi": 8,
                name: "Lucky Crowded Cube"
            }
        ]
    }),
    "racerhelmet": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Racing Cube",
        description: "Vroom Vroom, my friend.",
        elements: [
            "Painted",
            "Glass",
            "Plastic",
            "Hard"
        ],
        rarity: "cubic",
        price: 215832
    }),
    "missingno": constructCubeDefinition({
        author: "AspectQuote",
        name: "MISSINGNO. Cube",
        description: "...",
        elements: [
            "Electronic"
        ],
        price: 1
    }),
    "cowardly": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cowardly Cube",
        description: "Ware wa Nanji, Nanji wa Ware.",
        elements: [
            "Haunted",
            "Ancient",
            "Stony"
        ],
        rarity: "cubic",
        price: 188512,
        quarkPrice: cubicSmallQuarkValue
    }),
    "ooshersrainbow": constructCubeDefinition({
        author: "IOOSHERI",
        name: "Rainbow Cube",
        description: "Someone used too much paint on this.",
        elements: [
            "Painted",
            "Plastic",
            "Light"
        ],
        price: 12
    }),
    "ooshersmagma": constructCubeDefinition({
        author: "IOOSHERI",
        name: "Outer Core Cube",
        description: "Nahahahah... das hot.",
        elements: [
            "Hot",
            "Hot",
            "Stony"
        ],
        price: 13
    }),
    "ooshersmime": constructCubeDefinition({
        author: "IOOSHERI",
        name: "Pantomime Cube",
        description: "He's great at parties.",
        elements: [
            "Haunted",
            "Painted",
            "Organic"
        ],
        price: 15
    }),
    "ooshersfountain": constructCubeDefinition({
        author: "IOOSHERI, Edits by Aspect",
        name: "Fountain Cube",
        description: "Toss qubits in for good luck!",
        elements: [
            "Stony",
            "Wet",
            "Makes-Noise"
        ],
        rarity: "uncommon",
        price: 82
    }),
    "oosherstree": constructCubeDefinition({
        author: "IOOSHERI, Edits by Aspect",
        name: "Bonsai Cube",
        description: "You BETTER make sure it's trimmed regularly!",
        elements: [
            "Organic",
            "Ancient",
            "Heavy"
        ],
        rarity: "epic",
        price: 362
    }),
    "oosherscloud": constructCubeDefinition({
        author: "IOOSHERI",
        name: "Stratosphere Cube",
        description: "Compressing the atmosphere isn't your job.",
        elements: [
            "Light",
            "Wet"
        ],
        rarity: "epic",
        price: 374
    }),
    "ooshers3dprinter": constructCubeDefinition({
        author: "IOOSHERI",
        name: "3D Printer Cube",
        description: "3D printer cube 3D prints more cubes to collect.",
        elements: [
            "Heavy",
            "Electronic",
            "Hot"
        ],
        rarity: "relic",
        price: 17562
    }),
    "ooshersfossil": constructCubeDefinition({
        author: "IOOSHERI",
        name: "Fossil Cube",
        description: "9/10 Archaeologists say this isn't a real fossil. 9/10 Archaeologists are stupid.",
        elements: [
            "Ancient",
            "Dull",
            "Heavy"
        ],
        rarity: "relic",
        price: 16992
    }),
    "ooshersglitched": constructCubeDefinition({
        author: "IOOSHERI",
        name: "Abberation Cube",
        properName: true,
        description: "Put on your 3D glasses for the full experience.",
        elements: [
            "Light-Emitting",
            "Light",
            "Electronic"
        ],
        rarity: "cubic",
        price: 229233,
        quarkPrice: 30
    }),
    "linksboil": constructCubeDefinition({
        author: "Link",
        name: "Boiling Cube",
        description: "I've seen this somewhere before...",
        elements: [
            "Hot",
            "Glass"
        ],
        rarity: "uncommon",
        price: 76
    }),
    "linksbongo": constructCubeDefinition({
        author: "Link",
        name: "Bongo Cube",
        description: "Bing-Bangin' on my Bongo til' I Bong-Bung.",
        elements: [
            "Makes-Noise",
            "Light"
        ],
        rarity: "uncommon",
        price: 71
    }),
    "linksmud": constructCubeDefinition({
        author: "Link",
        name: "Muddy Cube",
        description: "I guess you could say... it's... MUDDYING the waters...",
        elements: [
            "Dull",
            "Wet",
            "Organic"
        ],
        rarity: "uncommon",
        price: 65
    }),
    "linksflowers": constructCubeDefinition({
        author: "Link",
        name: "Homegrown Cube",
        description: "A bit of growing up to do.",
        elements: [
            "Light-Emitting",
            "Heavy",
            "Painted"
        ],
        rarity: "legendary",
        price: 1702
    }),
    "linkssprout": constructCubeDefinition({
        author: "Link",
        name: "Sprouting Cube",
        description: "Photosynthetic.",
        elements: [
            "Organic",
            "Wet",
            "Fresh"
        ],
        rarity: "legendary",
        price: 1682
    }),
    "linksriver": constructCubeDefinition({
        author: "Link",
        name: "River Cube",
        description: "Are rivers always in flow state?",
        elements: [
            "Wet",
            "Organic",
            "Stony"
        ],
        rarity: "legendary",
        price: 1500
    }),
    "linksbutterfly": constructCubeDefinition({
        author: "Link",
        name: "Butterfly Cube",
        description: "Snipe jackpot with this thing, call it the butterfly effect.",
        elements: [
            "Painted",
            "Plastic",
            "Light"
        ],
        rarity: "relic",
        price: 15058
    }),
    "linkslightning": constructCubeDefinition({
        author: "Link",
        name: "Rainy Day Cube",
        description: "Save it for one.",
        elements: [
            "Wet",
            "Dull",
            "Cold"
        ],
        rarity: "cubic",
        price: 215823,
        quarkPrice: 34
    }),
    "linkslobster": constructCubeDefinition({
        author: "Link",
        name: "Lobster Cube",
        description: "Lobter.",
        elements: [
            "Organic",
            "Fresh",
            "Wet"
        ],
        rarity: "cubic",
        price: 265822,
        quarkPrice: 21
    }),
    "linksskeleton": constructCubeDefinition({
        author: "Link",
        name: "Skeletal Cube",
        description: "Thanks mister cube.",
        elements: [
            "Dull",
            "Hard",
            "Fresh"
        ],
        rarity: "gold",
        price: 3621793,
        quarkPrice: 214
    }),
    "linkskimono": constructCubeDefinition({
        author: "Link",
        name: "Kimono Cube",
        description: "OMG!!! THIS IS SO SUGOI!!! IT'S LIKE IM REALLY KATAJIKENAI!!! <(* _* )<",
        elements: [
            "Fabric",
            "Light",
            "Shiny"
        ],
        rarity: "gold",
        price: 3358238,
        quarkPrice: 279
    }),
    "bozoblue": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Clown Cube",
        description: "How did the scarecrow lose the fight? He got the stuffing beat out of him!",
        elements: [
            "Painted",
            "Fabric"
        ],
        price: 78
    }),
    "bozored": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Clown Cube",
        description: "Why do wrestler's pants keep falling down? They keep losing their belts.",
        elements: [
            "Painted",
            "Fabric"
        ],
        price: 78
    }),
    "bozopink": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Clown Cube",
        description: "Why can't a leopard hide? Because they're always spotted!",
        elements: [
            "Painted",
            "Fabric"
        ],
        price: 78
    }),
    "bozogreen": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Clown Cube",
        description: "Who can drink 5L of petrol without any issues? Jerry can.",
        elements: [
            "Painted",
            "Fabric"
        ],
        price: 78
    }),
    "unicycle": constructCubeDefinition({
        author: "AspectQuote",
        name: "Unicycle Cube",
        description: "They didn't sell many of these. I wonder why!",
        elements: [
            "Bouncy",
            "Magnetic",
            "Dull"
        ],
        rarity: "legendary",
        price: 889
    }),
    "joker": constructCubeDefinition({
        author: "AspectQuote",
        name: "Joker Cube",
        description: "The power of the wild card.",
        elements: [
            "Light",
            "Painted",
            "Shiny"
        ],
        rarity: "gold",
        price: 3194067,
        quarkPrice: 109
    }),
    "milk": constructCubeDefinition({
        author: "AspectQuote",
        name: "Milk Cube",
        description: "Imagine if they made 100% milk",
        elements: [
            "Glass",
            "Wet"
        ],
        rarity: "epic",
        price: 60
    }),
    "milkpink": constructCubeDefinition({
        author: "AspectQuote",
        name: "Strawberry Milk Cube",
        description: "Tasty milk",
        elements: [
            "Glass",
            "Wet"
        ],
        rarity: "legendary",
        price: 151
    }),
    "milkbrown": constructCubeDefinition({
        author: "AspectQuote",
        name: "Chocolate Milk Cube",
        description: "Choccy melk",
        elements: [
            "Glass",
            "Wet"
        ],
        rarity: "epic",
        price: 77
    }),
    "platelet": constructCubeDefinition({
        author: "AspectQuote",
        name: "Platelet",
        description: "Despite being called a platelet, it's a red blood cell.",
        elements: [
            "Organic",
            "Wet",
            "Eerie"
        ],
        rarity: "materialcube",
        price: 200
    }),
    "cauldronfrag": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cauldron Fragment",
        description: "A twisted piece of metal.",
        elements: [
            "Heavy",
            "Magnetic",
            "Eerie"
        ],
        rarity: "materialcube",
        price: 200
    }),
    "cobweb": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cobweb",
        description: "A dusty cobweb.",
        elements: [
            "Ancient",
            "Dull",
            "Eerie"
        ],
        rarity: "materialcube",
        price: 200
    }),
    "cornsyrup": constructCubeDefinition({
        author: "AspectQuote",
        name: "Corn Syrup",
        description: "High in fructose.",
        elements: [
            "Edible",
            "Slimy",
            "Eerie"
        ],
        rarity: "materialcube",
        price: 200
    }),
    "cocooned": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cocooned Cube",
        description: "Wrapped up in a sticky situation.",
        elements: [
            "Wet",
            "Slimy",
            "Plastic",
            "Eerie"
        ],
        rarity: "crafted",
        price: halloweenCubePrice
    }),
    "cauldron": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cauldron Cube",
        description: "You could fit so many children in this bad boy.",
        elements: [
            "Heavy",
            "Hot",
            "Magnetic",
            "Eerie"
        ],
        rarity: "crafted",
        price: halloweenCubePrice
    }),
    "candycorn": constructCubeDefinition({
        author: "AspectQuote",
        name: "Candy Corn Cube",
        description: "Do you start eating from the white side or the orange side?",
        elements: [
            "Edible",
            "Slimy",
            "Dull",
            "Eerie"
        ],
        rarity: "crafted",
        price: halloweenCubePrice
    }),
    "blood": constructCubeDefinition({
        author: "AspectQuote",
        name: "Hemoglobin Cube",
        description: "Cube for the Cube god!",
        elements: [
            "Slimy",
            "Organic",
            "Eerie"
        ],
        rarity: "crafted",
        price: halloweenCubePrice
    }),
    "hydrodipped": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Hydrodipped Cube",
        description: "A cube that was painted using a special technique involving water.",
        elements: [
            "Plastic",
            "Painted",
            "Shiny"
        ],
        rarity: "legendary",
        price: 2572
    }),
    "steampunk": constructCubeDefinition({
        author: "AspectQuote",
        name: "Steampunk Cube",
        description: "...so it's just boiling water?",
        elements: [
            "Electronic",
            "Magnetic",
            "Heavy",
            "Light-Emitting"
        ],
        rarity: "relic",
        price: 8196516
    }),
    "cutjade": constructCubeDefinition({
        author: "AspectQuote",
        name: "Cut Jade Cube",
        description: "Polished to perfection.",
        elements: [
            "Shiny",
            "Glass"
        ],
        rarity: "relic",
        price: 8209651
    }),
    "redsporty": constructCubeDefinition({
        author: "AspectQuote",
        name: "Red Sporty Cube",
        description: "A cube painted with a sporty and textured splatter pattern.",
        elements: [
            "Plastic",
            "Painted"
        ],
        rarity: "epic",
        price: 13305
    }),
    "bluesporty": constructCubeDefinition({
        author: "AspectQuote",
        name: "Blue Sporty Cube",
        description: "A cube painted with a sporty and textured splatter pattern.",
        elements: [
            "Plastic",
            "Painted"
        ],
        rarity: "epic",
        price: 13305
    }),
    "pinksporty": constructCubeDefinition({
        author: "AspectQuote",
        name: "Pink Sporty Cube",
        description: "A cube painted with a sporty and textured splatter pattern.",
        elements: [
            "Plastic",
            "Painted"
        ],
        rarity: "epic",
        price: 13305
    }),
    "greensporty": constructCubeDefinition({
        author: "AspectQuote",
        name: "Green Sporty Cube",
        description: "A cube painted with a sporty and textured splatter pattern.",
        elements: [
            "Plastic",
            "Painted"
        ],
        rarity: "epic",
        price: 13305
    }),
    "sweeper": constructCubeDefinition({
        author: "Slax",
        seededIcon: true,
        name: "Sweeper Cube",
        description: "FLAGGED!",
        elements: [
            "Electronic",
            "Glass"
        ],
        rarity: "epic",
        price: 390
    }),
    "circumscribed": constructCubeDefinition({
        author: "Slax",
        seededIcon: true,
        name: "Circumscribed Cube",
        description: "Touching! ...at certain points.",
        elements: [
            "Electronic",
            "Plastic"
        ],
        rarity: "uncommon",
        price: 26
    }),
    "complexion": constructCubeDefinition({
        author: "Slax",
        seededIcon: true,
        name: "Cube of Complexion",
        properName: true,
        description: "All of the bestagons.",
        elements: [
            "Electronic",
            "Plastic"
        ],
        rarity: "cubic",
        price: 180450,
        quarkPrice: cubicSmallQuarkValue
    }),
    "dragoncurve": constructCubeDefinition({
        author: "Slax",
        seededIcon: true,
        name: "Dragon Curve Cube",
        description: "Sadly doesn't breathe fire.",
        elements: [
            "Electronic",
            "Hot"
        ],
        rarity: "gold",
        price: 2258912,
        quarkPrice: 192
    }),
    "hemholtz": constructCubeDefinition({
        author: "Slax",
        seededIcon: true,
        name: "Hemholtz's Cube",
        description: "The world's first slanted cube!",
        elements: [
            "Electronic",
            "Plastic"
        ],
        rarity: "rare",
        price: 360
    }),
    "hilbertcurve": constructCubeDefinition({
        author: "Slax",
        seededIcon: true,
        name: "Hilbert Curve Cube",
        description: "I can't stop inspecting Hilbert's curves.",
        elements: [
            "Electronic",
            "Plastic"
        ],
        rarity: "gold",
        price: 2357523,
        quarkPrice: 230
    }),
    "imperialpattern": constructCubeDefinition({
        author: "Slax",
        seededIcon: true,
        name: "Imperial Cube",
        description: "Purple means expensive.",
        elements: [
            "Electronic",
            "Plastic"
        ],
        rarity: "legendary",
        price: 429
    }),
    "mandelbrot": constructCubeDefinition({
        author: "Slax",
        seededIcon: true,
        name: "Mandelbrot Cube",
        description: "recursiverecursiverecursiverecur...",
        elements: [
            "Electronic",
            "Plastic"
        ],
        rarity: "cubic",
        price: 169287,
        specialSeeds: [
            {
                "idx": [
                    43, 98, 112
                ],
                "multi": 15,
                name: "Abyssal Mandelbrot Cube"
            }
        ]
    }),
    "menger": constructCubeDefinition({
        author: "Slax",
        seededIcon: true,
        name: "Menger Sponge Cube",
        description: "Menger? I hardly know her!",
        elements: [
            "Electronic",
            "Plastic"
        ],
        rarity: "relic",
        price: 9677
    }),
    "negativespace": constructCubeDefinition({
        author: "Slax",
        seededIcon: true,
        name: "Negative Space Cube",
        description: "Strangely, doesn't have any negative space.",
        elements: [
            "Electronic",
            "Plastic"
        ],
        rarity: "rare",
        price: 312
    }),
    "sierpinski": constructCubeDefinition({
        author: "Slax",
        seededIcon: true,
        name: "Sierpinski Cube",
        description: "Quit handing me a friggin' fractal, yo.",
        elements: [
            "Electronic",
            "Plastic"
        ],
        rarity: "relic",
        price: 8942
    }),
    "spearmint": constructCubeDefinition({
        author: "Slax",
        seededIcon: true,
        name: "Spearmint Cube",
        description: "Tastes minty. Still not edible, like an air freshener.",
        elements: [
            "Electronic",
            "Plastic"
        ],
        rarity: "epic",
        price: 185
    }),
    "tilated": constructCubeDefinition({
        author: "Slax",
        seededIcon: true,
        name: "Iterated Cube",
        description: "Design is iterative. Maybe design more.",
        elements: [
            "Electronic",
            "Plastic"
        ],
        rarity: "uncommon",
        price: 59
    }),
    "transitional": constructCubeDefinition({
        author: "Slax",
        seededIcon: true,
        name: "Transitional Cube",
        description: "In-between? Sorta.",
        elements: [
            "Electronic",
            "Plastic"
        ],
        price: 19
    }),
    "translational": constructCubeDefinition({
        author: "Slax",
        seededIcon: true,
        name: "Translational Cube",
        description: "Using h and k to move a little up and to the right.",
        elements: [
            "Electronic",
            "Plastic"
        ],
        price: 18
    }),
    "conway": constructCubeDefinition({
        author: "Aspect",
        seededIcon: true,
        name: "Cube of Life",
        properName: true,
        description: "As if by...",
        elements: [
            "Electronic",
            "Plastic",
            "Exotic"
        ],
        rarity: "exotic",
        price: 121_918_295,
        quarkPrice: infusionExoticQuarkPrice
    }),
    "moonrock": constructCubeDefinition({
        name: "Moon Rock Cube",
        description: "Not safe for inhalation.",
        author: "AspectQuote",
        price: 12,
        elements: [
            "Heavy",
            "Stony"
        ]
    }),
    "baled": constructCubeDefinition({
        name: "Bale Cube",
        description: "We got a snapper!",
        author: "AspectQuote",
        price: 15,
        elements: [
            "Heavy",
            "Painted"
        ]
    }),
    "toothpaste": constructCubeDefinition({
        name: "Toothpaste Cube",
        description: "9/10 dentists don't recommend!",
        author: "AspectQuote",
        price: 9,
        elements: [
            "Edible",
            "Slimy"
        ]
    }),
    "bullet": constructCubeDefinition({
        name: "Bullet Cube",
        description: "Cube Calibre",
        author: "AspectQuote",
        price: 20,
        elements: [
            "Shiny",
            "Magnetic"
        ]
    }),
    "earthenware": constructCubeDefinition({
        name: "Earthenware Cube",
        description: "Tastes... earthy. Hints of dirt... is that manure I'm getting?",
        author: "AspectQuote",
        seededIcon: true,
        price: 27,
        elements: [
            "Ancient",
            "Heavy"
        ]
    }),
    "tooth": constructCubeDefinition({
        name: "Tooth Cube",
        description: "Gnashing.",
        author: "AspectQuote",
        rarity: "uncommon",
        price: 39,
        elements: [
            "Organic",
            "Hard"
        ]
    }),
    "moss": constructCubeDefinition({
        name: "Moss Cube",
        description: "Strangely, it isn't edible.",
        author: "AspectQuote",
        rarity: "uncommon",
        price: 44,
        elements: [
            "Organic"
        ]
    }),
    "silhouette": constructCubeDefinition({
        name: "Silhouette Cube",
        description: "It's recognizable.",
        author: "AspectQuote",
        rarity: "uncommon",
        price: 29,
        elements: [
            "Light-Emitting",
            "Light"
        ]
    }),
    "elecoutlet": constructCubeDefinition({
        name: "Electrical Outlet Cube",
        description: "Does it match your region?",
        author: "AspectQuote",
        rarity: "uncommon",
        price: 40,
        elements: [
            "Electronic",
            "Plastic"
        ]
    }),
    "etruscan": constructCubeDefinition({
        name: "Etruscan Cube",
        description: "600-500 B.C.",
        author: "AspectQuote",
        rarity: "rare",
        price: 124,
        elements: [
            "Ancient",
            "Ancient"
        ]
    }),
    "coiledwire": constructCubeDefinition({
        name: "Coiled Wire Cube",
        description: "Time to scrap the copper for other investments!",
        author: "AspectQuote",
        rarity: "rare",
        price: 99,
        elements: [
            "Heavy",
            "Plastic",
            "Magnetic"
        ]
    }),
    "loud": constructCubeDefinition({
        name: "Loud Cube",
        description: "It's looking for eric.",
        author: "AspectQuote",
        rarity: "rare",
        price: 130,
        elements: [
            "Haunted",
            "Makes-Noise"
        ]
    }),
    "mitoch": constructCubeDefinition({
        name: "Mitochondria Cube",
        description: "It's the powerhouse of the collection.",
        author: "AspectQuote",
        rarity: "rare",
        price: 139,
        elements: [
            "Organic",
            "Slimy"
        ]
    }),
    "marsrock": constructCubeDefinition({
        name: "Mars Rock Cube",
        description: "Moon rocks are sooo last season.",
        author: "AspectQuote",
        rarity: "epic",
        price: 230,
        elements: [
            "Heavy",
            "Stony"
        ]
    }),
    "staccups": constructCubeDefinition({
        name: "Stacked Cups Cube",
        description: "Stored efficiently.",
        author: "AspectQuote",
        rarity: "epic",
        price: 248,
        elements: [
            "Plastic",
            "Painted"
        ]
    }),
    "meascup": constructCubeDefinition({
        name: "Measuring Cup Cube",
        description: "It doesn't even measure in one-cup increments.",
        author: "AspectQuote",
        rarity: "epic",
        price: 256,
        elements: [
            "Plastic",
            "Light"
        ]
    }),
    "deepfried": constructCubeDefinition({
        name: "Deep-Fried Cube",
        description: "Funnel cake is much better.",
        author: "AspectQuote",
        rarity: "epic",
        price: 285,
        elements: [
            "Plastic",
            "Edible"
        ]
    }),
    "lime": constructCubeDefinition({
        name: "Lime Cube",
        description: "Easy peasy lime squeezy.",
        author: "AspectQuote",
        rarity: "legendary",
        price: 1802,
        elements: [
            "Edible",
            "Organic"
        ]
    }),
    "sofa": constructCubeDefinition({
        name: "Sofa Cube",
        description: "A miniature couch.",
        author: "AspectQuote",
        rarity: "legendary",
        price: 1444,
        elements: [
            "Fabric",
            "Heavy"
        ]
    }),
    "half": constructCubeDefinition({
        name: "Half-Cube",
        description: "Ok but can we get a vertical version?",
        author: "AspectQuote",
        rarity: "legendary",
        price: 1722,
        elements: [
            "Pure",
            "Plastic"
        ]
    }),
    "open": constructCubeDefinition({
        name: "OPEN Cube",
        description: "Come in! We need the business.",
        author: "AspectQuote",
        rarity: "legendary",
        price: 1899,
        elements: [
            "Electronic",
            "Light-Emitting",
            "Magnetic"
        ]
    }),
    "cultist": constructCubeDefinition({
        name: "Cultist Cube",
        description: "It worships cubes.",
        author: "AspectQuote",
        rarity: "relic",
        price: 17552,
        elements: [
            "Haunted",
            "Organic",
            "Fabric"
        ]
    }),
    "geiger": constructCubeDefinition({
        name: "Geiger Counter Cube",
        description: "For some reason, it's ticking all the time.",
        author: "AspectQuote",
        rarity: "relic",
        price: 18128,
        elements: [
            "Magnetic",
            "Painted",
            "Electronic",
            "Makes-Noise"
        ]
    }),
    "ethernet": constructCubeDefinition({
        name: "Ethernet Cube",
        description: "$6 ethernet cable vs $400 wifi router.",
        author: "AspectQuote",
        rarity: "relic",
        price: 18507,
        elements: [
            "Plastic",
            "Electronic",
            "Light-Emitting"
        ]
    }),
    "shrimp": constructCubeDefinition({
        name: "Shrimp Cube",
        description: "You're telling me a shrimp cubed this?",
        author: "AspectQuote",
        rarity: "relic",
        price: 18950,
        elements: [
            "Edible",
            "Edible",
            "Organic"
        ]
    }),
    "flashbang": constructCubeDefinition({
        name: "Flashbang Cube",
        description: "If you look away from it, it doesn't deafen you! Wait...",
        author: "AspectQuote",
        rarity: "cubic",
        price: 189060,
        elements: [
            "Heavy",
            "Magnetic",
            "Light-Emitting",
            "Light-Emitting",
            "Light-Emitting"
        ]
    }),
    "manual": constructCubeDefinition({
        name: "Manual Cube",
        description: "It contains all the niche knowledge of Cube Collector.",
        author: "AspectQuote",
        rarity: "cubic",
        price: 151920,
        quarkPrice: cubicSmallQuarkValue,
        elements: [
            "Heavy",
            "Ancient"
        ]
    }),
    "unimpressed": constructCubeDefinition({
        name: "Unimpressed Cube",
        description: "-_-",
        author: "AspectQuote",
        rarity: "cubic",
        price: 162545,
        elements: [
            "Haunted",
            "Plastic"
        ]
    }),
    "thief": constructCubeDefinition({
        name: "Thief Cube",
        description: "It steals.",
        author: "AspectQuote",
        rarity: "gold",
        price: 2_524_121,
        quarkPrice: 801,
        elements: [
            "Makes-Noise",
            "Fabric",
            "Organic"
        ]
    }),
    "phone": constructCubeDefinition({
        name: "Phone Cube",
        description: "A wretched string of numbers I can't forget.",
        author: "AspectQuote",
        rarity: "gold",
        price: 2_455_881,
        quarkPrice: 673,
        elements: [
            "Makes-Noise",
            "Electronic",
            "Plastic"
        ]
    }),
    "goldthief": constructCubeDefinition({
        name: "Golden Thief Cube",
        description: "It steals... in style!",
        author: "AspectQuote",
        rarity: "exotic",
        price: 148_000_169,
        quarkPrice: infusionExoticQuarkPrice,
        elements: [
            "Makes-Noise",
            "Fabric",
            "Organic",
            "Heavy"
        ]
    }),
    "sprout": constructCubeDefinition({
        name: "Sprout Cube",
        description: "*turns into a cubetato and rolls away*",
        author: "Koipetal",
        rarity: "uncommon",
        price: 18,
        elements: [
            "Organic",
            "Organic",
            "Heavy"
        ]
    })
};
export const allCubeIDs = Object.keys(cubeSchema);
export function validateCubeID(str) {
    return str in cubeSchema;
}
