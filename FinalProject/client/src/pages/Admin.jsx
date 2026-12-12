import { useState } from "react";

import PlantDirectory from "../components/PlantDirectory.jsx";

const emptyForm = {
	name: "",
	scientificName: "",
	description: "",
	sunlight: "",
	soil: "",
	height: "",
	bloomSeason: ""
};

export default function Admin({ user }) {
	const [formData, setFormData] = useState(emptyForm);
	const [editingId, setEditingId] = useState(null);
	const [refreshKey, setRefreshKey] = useState(0);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [message, setMessage] = useState("");
	const isEditing = editingId !== null;

	const authHeaders = () => {
		const token = localStorage.getItem("token");
		return token ? { Authorization: `Bearer ${token}` } : {};
	};

	const resetForm = () => {
		setFormData(emptyForm);
		setEditingId(null);
	};

	const onChange = (event) => {
		const { name, value } = event.target;
		setFormData((previous) => ({ ...previous, [name]: value }));
	};

	const onSubmit = async (event) => {
		event.preventDefault();
		setLoading(true);
		setError("");
		setMessage("");

		const method = isEditing ? "PUT" : "POST";
		const url = isEditing ? `/api/plants/${editingId}` : "/api/plants";
		const body = { ...formData, height: Number(formData.height) };

		try {
			const response = await fetch(url, {
				method,
				headers: { "Content-Type": "application/json", ...authHeaders() },
				body: JSON.stringify(body)
			});
			const data = await response.json();

			if (!response.ok) {
				throw new Error(data.message || `Error saving plant: ${response.statusText}`);
			}

			resetForm();
			setMessage(`Plant ${isEditing ? "updated" : "created"} successfully.`);
			setRefreshKey((key) => key + 1);
		} catch (submitError) {
			setError(submitError.message || "Failed to save plant.");
		} finally {
			setLoading(false);
		}
	};

	const editPlant = (plant) => {
		setFormData({
			...emptyForm,
			...plant,
			height: String(plant.height)
		});

		setEditingId(plant._id);
		setMessage("");
		setError("");

		window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
	};

	const deletePlant = async (id) => {
		if (!window.confirm("Are you sure you want to delete this plant?")) {
			return false;
		}

		setLoading(true);
		setError("");
		setMessage("");

		try {
			const response = await fetch(`/api/plants/${id}`, {
				method: "DELETE",
				headers: authHeaders()
			});
			const data = await response.json();

			if (!response.ok) {
				throw new Error(data.message || `Error deleting plant: ${response.statusText}`);
			}

			if (editingId === id) {
				resetForm();
			}
			setMessage("Plant deleted successfully.");
			setRefreshKey((key) => key + 1);
			return true;
		} catch (deleteError) {
			setError(deleteError.message || "Failed to delete plant.");
			return false;
		} finally {
			setLoading(false);
		}
	};

	return (
		<main className="container admin-container">
			<header className="hero">
				<p className="hero-text">Native Plant Administration</p>
				<h1>Manage the plant catalog</h1>
				<p>Signed in as {user.name}. Add new plants or update existing directory entries.</p>
			</header>

			{(error || message) && (
				<p className={error ? "error" : "message"} role={error ? "alert" : "status"}>
					{error || message}
				</p>
			)}

			<div className="admin-workspace">
				<section className="panel editor-panel">
					<h2>{isEditing ? "Edit Plant" : "Add Plant"}</h2>
					<form className="plant-form" onSubmit={onSubmit}>
						<label htmlFor="name">
							Common name
							<input id="name" name="name" value={formData.name} onChange={onChange} required />
						</label>

						<label htmlFor="scientificName">
							Scientific name
							<input id="scientificName" name="scientificName" value={formData.scientificName} onChange={onChange} required />
						</label>

						<label htmlFor="sunlight">
							Sunlight
							<select id="sunlight" name="sunlight" value={formData.sunlight} onChange={onChange} required>
								<option value="">Select sunlight</option>
								<option>Full Sun</option>
								<option>Partial Shade</option>
								<option>Full Shade</option>
							</select>
						</label>

						<label htmlFor="soil">
							Soil
							<select id="soil" name="soil" value={formData.soil} onChange={onChange} required>
								<option value="">Select soil</option>
								<option>Moist</option>
								<option>Well-drained</option>
								<option>Average to dry</option>
							</select>
						</label>

						<label htmlFor="height">
							Height (feet)
							
							<input id="height" name="height" type="number" min="0" step="0.01" value={formData.height} onChange={onChange} required />
						</label>

						<label htmlFor="bloomSeason">
							Bloom season
							
							<select id="bloomSeason" name="bloomSeason" value={formData.bloomSeason} onChange={onChange} required>
								<option value="">Select bloom season</option>
								<option>Spring</option>
								<option>Spring to Summer</option>
								<option>Summer</option>
								<option>Summer to Fall</option>
								<option>Late Summer to Fall</option>
								<option>Fall</option>
								<option>Year-round</option>
							</select>
						</label>

						<label className="wide" htmlFor="description">
							Description
							<textarea id="description" name="description" value={formData.description} onChange={onChange} required/>
						</label>

						<div className="wide form-actions">
							<button type="submit" disabled={loading}>
								{isEditing ? "Update plant" : "Create plant"}
							</button>

							{isEditing && <button type="button" onClick={resetForm}> Cancel </button>}
						</div>
					</form>
				</section>

				<PlantDirectory
					canManage
					onEdit={editPlant}
					onDelete={deletePlant}
					refreshKey={refreshKey}
				/>
			</div>
		</main>
	);
}
