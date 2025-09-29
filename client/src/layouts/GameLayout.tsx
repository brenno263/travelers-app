import { Navigate, Outlet } from "react-router-dom";
import type { FC } from "react";
import type { AutomergeUrl } from "@automerge/react";
import { GameUrlContext } from "../contextProviders/GameUrlContext";

export type GameLayoutProps = {
	selectedGame: AutomergeUrl | null;
};
export const GameLayout: FC<GameLayoutProps> = ({ selectedGame }) => {
	if (!selectedGame) {
		return <Navigate to="/game" />;
	}
	return (
		<GameUrlContext value={selectedGame}>
			<p>Navbar</p>
			<Outlet />
			<p>Footer</p>
		</GameUrlContext>
	);
};
