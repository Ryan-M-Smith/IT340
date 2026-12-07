
export default function Badge({ bg, border, children }) {
	return (
		<span className="badge" style={{
			backgroundColor: bg,
			border: `0.1rem solid ${border}`,
			color: border
		}}>
			{children}
		</span>
	);
}