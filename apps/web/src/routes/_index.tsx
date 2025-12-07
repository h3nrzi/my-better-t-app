import { useEffect, useState } from "react";
import type { Route } from "./+types/_index";

const TITLE_TEXT = `
 ██████╗ ███████╗████████╗████████╗███████╗██████╗
 ██╔══██╗██╔════╝╚══██╔══╝╚══██╔══╝██╔════╝██╔══██╗
 ██████╔╝█████╗     ██║      ██║   █████╗  ██████╔╝
 ██╔══██╗██╔══╝     ██║      ██║   ██╔══╝  ██╔══██╗
 ██████╔╝███████╗   ██║      ██║   ███████╗██║  ██║
 ╚═════╝ ╚══════╝   ╚═╝      ╚═╝   ╚══════╝╚═╝  ╚═╝

 ████████╗    ███████╗████████╗ █████╗  ██████╗██╗  ██╗
 ╚══██╔══╝    ██╔════╝╚══██╔══╝██╔══██╗██╔════╝██║ ██╔╝
    ██║       ███████╗   ██║   ███████║██║     █████╔╝
    ██║       ╚════██║   ██║   ██╔══██║██║     ██╔═██╗
    ██║       ███████║   ██║   ██║  ██║╚██████╗██║  ██╗
    ╚═╝       ╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝
 `;

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "my-better-t-app" },
		{ name: "description", content: "my-better-t-app is a web application" },
	];
}

export default function Home() {
	const [users, setUsers] = useState<any[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetch(`${import.meta.env.VITE_API_URL || "http://localhost:3000"}/users`)
			.then((res) => res.json())
			.then((data) => {
				setUsers(data);
				setLoading(false);
			})
			.catch(() => setLoading(false));
	}, []);

	return (
		<div className="container mx-auto max-w-3xl px-4 py-2">
			<pre className="overflow-x-auto font-mono text-sm">{TITLE_TEXT}</pre>
			<div className="grid gap-6">
				<section className="rounded-lg border p-4">
					<h2 className="mb-4 text-lg font-medium">Users from API</h2>
					{loading ? (
						<p>Loading...</p>
					) : (
						<ul className="space-y-2">
							{users.map((user) => (
								<li key={user.id} className="rounded border p-3">
									<div className="font-medium">{user.name}</div>
									<div className="text-sm text-muted-foreground">{user.email}</div>
								</li>
							))}
						</ul>
					)}
				</section>
			</div>
		</div>
	);
}
