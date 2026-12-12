import { useEffect, useMemo, useState } from "react";

import PlantCard from "./PlantCard.jsx";

const getStoredFavorites = () => {
	try {
		const favorites = JSON.parse(localStorage.getItem("favoritePlantIds") || "[]");
		return Array.isArray(favorites) ? favorites.filter((id) => typeof id === "string") : [];
	} catch {
		return [];
	}
};

export default function PlantDirectory({ canManage = false, onEdit, onDelete, refreshKey = 0 }) {
	const [plants, setPlants] = useState([]);
	const [search, setSearch] = useState("");
	const [sunlightFilter, setSunlightFilter] = useState("");
	const [soilFilter, setSoilFilter] = useState("");
	const [bloomSeasonFilter, setBloomSeasonFilter] = useState("");
	const [favoritePlantIds, setFavoritePlantIds] = useState(getStoredFavorites);
	const [showFavorites, setShowFavorites] = useState(false);
	const [nameSortAscending, setNameSortAscending] = useState(true);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		let cancelled = false;

		const fetchPlants = async () => {
			setLoading(true);
			setError("");

			try {
				const response = await fetch(`/api/plants?search=${encodeURIComponent(search)}`);
				if (!response.ok) {
					throw new Error(`Error fetching plants: ${response.statusText}`);
				}

				const data = await response.json();
				if (!cancelled) {
					setPlants(data);
				}
			} catch (fetchError) {
				if (!cancelled) {
					setError(fetchError.message || "Failed to load plants.");
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		fetchPlants();
		return () => {
			cancelled = true;
		};
	}, [search, refreshKey]);

	useEffect(() => {
		localStorage.setItem("favoritePlantIds", JSON.stringify(favoritePlantIds));
	}, [favoritePlantIds]);

	const filteredPlants = useMemo(
		() => plants.filter((plant) =>
			(!sunlightFilter || plant.sunlight === sunlightFilter) &&
			(!soilFilter || plant.soil === soilFilter) &&
			(!bloomSeasonFilter || plant.bloomSeason === bloomSeasonFilter) &&
			(!showFavorites || favoritePlantIds.includes(plant._id))
		),
		[plants, sunlightFilter, soilFilter, bloomSeasonFilter, showFavorites, favoritePlantIds]
	);

	const sortedPlants = useMemo(
		() => [...filteredPlants].sort((first, second) => {
			const nameOrder = first.name.localeCompare(second.name, undefined, { sensitivity: "base" });
			return nameSortAscending ? nameOrder : -nameOrder;
		}),
		[filteredPlants, nameSortAscending]
	);

	const toggleFavorite = (id) => {
		setFavoritePlantIds((currentIds) =>
			currentIds.includes(id)
				? currentIds.filter((favoriteId) => favoriteId !== id)
				: [...currentIds, id]
		);
	};

	const deletePlant = async (id) => {
		const deleted = await onDelete(id);
		if (deleted) {
			setFavoritePlantIds((currentIds) => currentIds.filter((favoriteId) => favoriteId !== id));
		}
	};

	return (
		<section className="catalog" aria-label="Plant directory">
			<div className="catalog-header">
				<div>
					<h2>Plant Directory</h2>
					<p>{filteredPlants.length} plants found</p>
				</div>

				<div className="catalog-controls">
					<button
						className="name-sort-button"
						type="button"
						aria-label={`Sort by name ${nameSortAscending ? "A to Z" : "Z to A"}`}
						onClick={() => setNameSortAscending((ascending) => !ascending)}
					>
						Name: {nameSortAscending ? "A-Z" : "Z-A"}
					</button>

					<select className="sunlight-filter" aria-label="Filter by sunlight" value={sunlightFilter} onChange={(event) => setSunlightFilter(event.target.value)}>
						<option value="">All sunlight</option>
						<option>Full Sun</option>
						<option>Partial Shade</option>
						<option>Full Shade</option>
					</select>

					<select className="soil-filter" aria-label="Filter by soil" value={soilFilter} onChange={(event) => setSoilFilter(event.target.value)}>
						<option value="">All soil types</option>
						<option>Moist</option>
						<option>Well-drained</option>
						<option>Average to dry</option>
					</select>

					<select className="bloom-filter" aria-label="Filter by bloom season" value={bloomSeasonFilter} onChange={(event) => setBloomSeasonFilter(event.target.value)}>
						<option value="">All bloom seasons</option>
						<option>Spring</option>
						<option>Spring to Summer</option>
						<option>Summer</option>
						<option>Summer to Fall</option>
						<option>Late Summer to Fall</option>
						<option>Fall</option>
						<option>Year-round</option>
					</select>

					<button
						className={`favorites-filter${showFavorites ? " is-active" : ""}`}
						type="button"
						aria-pressed={showFavorites}
						onClick={() => setShowFavorites((showing) => !showing)}
					>
						{showFavorites ? "Showing favorites" : "Show favorites"} ({favoritePlantIds.length})
					</button>

					<input
						className="search"
						type="search"
						placeholder="Search plants"
						aria-label="Search plants"
						value={search}
						onChange={(event) => setSearch(event.target.value)}
					/>
				</div>
			</div>

			{error && <p className="error" role="alert">{error}</p>}
			{loading && <p role="status">Loading plants...</p>}
			{!loading && !error && filteredPlants.length === 0 && <p>No plants found.</p>}

			<div className="plant-list">
				{sortedPlants.map((plant) => (
					<PlantCard
						key={plant._id}
						plant={plant}
						isFavorite={favoritePlantIds.includes(plant._id)}
						onToggleFavorite={toggleFavorite}
						canManage={canManage}
						onEdit={onEdit}
						onDelete={deletePlant}
					/>
				))}
			</div>
		</section>
	);
}
