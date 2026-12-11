
export default function Badge({ bg, accent, children }) {
	return (
		<span className="badge" style={{
			backgroundColor: bg,
			border: `0.1rem solid ${accent}`,
			color: accent
		}}>
			{children}
		</span>
	);
}