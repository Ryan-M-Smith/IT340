import dotenv from "dotenv";
import mongoose from "mongoose";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import Plant from "./models/plant.js";
import User from "./models/user.js";

dotenv.config({ path: resolve(dirname(fileURLToPath(import.meta.url)), "../.env") });

const plants = [
	{
		name: "Cardinal Flower",
		scientificName: "Lobelia cardinalis",
		description: "Slender spikes of bright red, irregularly shaped flowers draw our attention along stream banks and around the edges of wetlands. The cardinal flower likes to grow in clumps and because of its shape is pollinated by hummingbirds.",
		sunlight: "Full Sun",
		soil: "Moist",
		height: 2,
		bloomSeason: "Summer"
	},

	{
		name: "Scarlet Beebalm",
		scientificName: "Monarda didyma",
		description: "A moisture-loving perennial with vivid crimson blooms and highly aromatic mint-scented foliage. It forms dense colonies in moist thickets and stream edges, serving as a prime nectar source for hummingbirds and swallowtail butterflies.",
		sunlight: "Partial Shade",
		soil: "Moist",
		height: 3,
		bloomSeason: "Summer"
	},

	{
		name: "Eastern Red Columbine",
		scientificName: "Aquilegia canadensis",
		description: "A woodland perennial featuring distinctive nodding red and yellow bell-like blossoms with backward-projecting spurs. It thrives in well-drained rocky woods, slopes, and cliffs across Pennsylvania.",
		sunlight: "Partial Shade",
		soil: "Well-drained",
		height: 2,
		bloomSeason: "Spring"
	},

	{
		name: "Wild Bergamot",
		scientificName: "Monarda fistulosa",
		description: "An aromatic herbaceous perennial with lavender to purple tubular flowers arranged in ragged crown-like terminal heads. Commonly found in sunny meadows, roadsides, and woodland borders, it is deer-resistant and loved by pollinators.",
		sunlight: "Full Sun",
		soil: "Average to dry",
		height: 4,
		bloomSeason: "Summer"
	},
	
	{
		name: "Spotted Joe-Pye-Weed",
		scientificName: "Eutrochium maculatum",
		description: "This wildflower is distinguished from other similar species by its deep purple or purple-spotted stem. The leaves of this species are about 8 inches long, thick and toothed and arise in whorls of four to five from a stem with a solid interior.",
		sunlight: "Full Sun",
		soil: "Moist",
		height: 6,
		bloomSeason: "Summer"
	},

	{
		name: "Purple Coneflower",
		scientificName: "Echinacea purpurea",
		description: "A prairie perennial with vivid purple petals and a raised copper-colored center that attracts butterflies and seed-eating birds.",
		sunlight: "Full Sun",
		soil: "Average to dry",
		height: 4,
		bloomSeason: "Summer"
	},

	{
		name: "Black-eyed Susan",
		scientificName: "Rudbeckia hirta",
		description: "Golden, daisy-like flowers with dark centers bring long-lasting color to sunny meadows and provide nectar for pollinators.",
		sunlight: "Full Sun",
		soil: "Well-drained",
		height: 3,
		bloomSeason: "Summer to Fall"
	},

	{
		name: "New England Aster",
		scientificName: "Symphyotrichum novae-angliae",
		description: "A tall fall-blooming perennial with purple flowers that provides an important late-season nectar source for bees and butterflies.",
		sunlight: "Full Sun",
		soil: "Moist",
		height: 6,
		bloomSeason: "Late Summer to Fall"
	},

	{
		name: "Virginia Bluebells",
		scientificName: "Mertensia virginica",
		description: "A spring ephemeral with clusters of pink buds that open into blue, bell-shaped flowers in moist woodland gardens.",
		sunlight: "Partial Shade",
		soil: "Moist",
		height: 2,
		bloomSeason: "Spring"
	},

	{
		name: "Christmas Fern",
		scientificName: "Polystichum acrostichoides",
		description: "An evergreen woodland fern whose leathery fronds add year-round texture to shaded gardens and slopes.",
		sunlight: "Full Shade",
		soil: "Well-drained",
		height: 2,
		bloomSeason: "Year-round"
	},

	{
		name: "Wild Ginger",
		scientificName: "Asarum canadense",
		description: "A low-growing woodland groundcover with large heart-shaped leaves that thrives in cool, shaded, consistently moist soil.",
		sunlight: "Full Shade",
		soil: "Moist",
		height: 1,
		bloomSeason: "Spring"
	}
];

try {
	const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/PlantDatabase";
	await mongoose.connect(mongoUri);
	
	await Plant.bulkWrite(plants.map(plant => ({
		updateOne: {
			filter: { scientificName: plant.scientificName },
			update: { $set: plant },
			upsert: true
		}
	})));
	const { deletedCount } = await User.deleteMany({});
	console.log(`Seeded ${plants.length} plants and deleted ${deletedCount} member accounts.`);
} catch (error) {
	console.error("Error seeding database:", error);
	process.exitCode = 1;
} finally {
	await mongoose.disconnect();
}
