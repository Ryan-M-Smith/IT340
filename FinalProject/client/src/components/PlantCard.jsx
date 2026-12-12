import { FiEdit2, FiStar, FiTrash2 } from "react-icons/fi";

import Badge from "./Badge.jsx";

export default function PlantCard({ plant, isFavorite, onToggleFavorite, canManage, onEdit, onDelete }) {
	return (
		<article className="plant-card">
			<div className="card-header">
				<h3>{plant.name}</h3>
			</div>

			<div className="card-body">
				<p><em>{plant.scientificName}</em></p>
				<p>{plant.description}</p>

				<div className="badge-row">
					<Badge bg="#fff9c4" accent="#f0b112"> {plant.sunlight} </Badge>
					<Badge bg="#7fb8d5" accent="#205068"> {plant.soil} </Badge>
					<Badge bg="#b7f5ae" accent="#266a1c"> {plant.height} feet </Badge>
					<Badge bg="#fff3e0" accent="#ef6c00"> {plant.bloomSeason} </Badge>
				</div>
			</div>

			<div className="card-actions">
				<button
					className={`icon-action favorite-button${isFavorite? " is-favorite" : ""}`}
					type="button"
					aria-label={`${isFavorite ? "Remove" : "Add"} ${plant.name} ${isFavorite? "from" : "to"} favorites`}
					aria-pressed={isFavorite}
					onClick={() => onToggleFavorite(plant._id)}
				>
					<FiStar className="action-icon" size={16} fill={isFavorite? "currentColor" : "none"} aria-hidden="true" />
					<span> {isFavorite? "Saved" : "Save"} </span>
				</button>

				{canManage && (
					<>
						<button className="icon-action" type="button" aria-label={`Edit ${plant.name}`} onClick={() => onEdit(plant)}>
							<FiEdit2 className="action-icon" size={16} aria-hidden="true"/>
							<span> Edit </span>
						</button>

						<button className="icon-action" type="button" aria-label={`Delete ${plant.name}`} onClick={() => onDelete(plant._id)}>
							<FiTrash2 className="action-icon" size={16} aria-hidden="true"/>
							<span> Delete </span>
						</button>
					</>
				)}
			</div>
		</article>
	);
}
