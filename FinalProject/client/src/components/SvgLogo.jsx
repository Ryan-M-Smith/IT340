export default function SvgLogo() {
	return (
		<div className="home-art" aria-hidden="true">
			<svg viewBox="0 0 400 360" focusable="false">
				<defs>
					<linearGradient id="leaf" x1="0" x2="1" y1="0" y2="1">
						<stop offset="0" stopColor="#9abe8d" />
						<stop offset="1" stopColor="#537a5a" />
					</linearGradient>
					<linearGradient id="pot" x1="0" x2="1" y1="0" y2="1">
						<stop offset="0" stopColor="#dfb18a" />
						<stop offset="1" stopColor="#c78f6c" />
					</linearGradient>
				</defs>

				<circle cx="200" cy="180" r="158" fill="#edf5eb" />
				<ellipse cx="200" cy="324" rx="76" ry="10" fill="#dce8d9" />

				<path d="M200 283 C198 235 204 188 201 126" fill="none" stroke="#537a5a" strokeWidth="6" strokeLinecap="round" />
				<path d="M199 225 C177 208 157 191 143 174" fill="none" stroke="#537a5a" strokeWidth="4" strokeLinecap="round" />
				<path d="M202 194 C224 178 246 164 266 157" fill="none" stroke="#537a5a" strokeWidth="4" strokeLinecap="round" />

				<path d="M200 142 C169 122 163 84 187 53 C218 72 227 110 200 142Z" fill="#537a5a" />
				<path d="M199 222 C165 221 136 203 114 174 C143 151 179 165 199 222Z" fill="#9abe8d" />
				<path d="M202 194 C215 159 247 140 287 146 C280 180 247 202 202 194Z" fill="url(#leaf)" />

				<path d="M200 127 C197 104 194 82 189 65" fill="none" stroke="#edf5eb" strokeWidth="2" strokeLinecap="round" opacity=".8" />
				<path d="M190 211 C169 195 150 184 129 176" fill="none" stroke="#edf5eb" strokeWidth="2" strokeLinecap="round" opacity=".8" />
				<path d="M215 190 C237 174 257 162 279 152" fill="none" stroke="#edf5eb" strokeWidth="2" strokeLinecap="round" opacity=".8" />

				<path d="M143 282 H257 L246 318 Q244 326 236 326 H164 Q156 326 154 318Z" fill="url(#pot)" />
				<path d="M137 278 Q200 270 263 278 L259 288 Q200 296 141 288Z" fill="#b8795b" />
			</svg>
		</div>
	);
}
