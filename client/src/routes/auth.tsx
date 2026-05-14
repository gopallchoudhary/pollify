import { createFileRoute } from "@tanstack/react-router";
import Auth from "../components/Auth";

export const Route = createFileRoute("/auth")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="flex flex-col items-center justify-center gap-4 h-screen bg-amber-300">
			<Auth />
		</div>
	);
}
