import { useDocument, useDocuments, type AutomergeUrl } from "@automerge/react";
import { useState, type FC } from "react";
import { useRootDoc } from "../contextProviders/RootDocUrlContext";
import { type GameDoc, type RootDoc } from "../documents";

export type GamesPageProps = {
	createGame: (name: string) => void;
	selectGame: (gameUrl: AutomergeUrl) => void;
};
export const GamesPage: FC<GamesPageProps> = ({ createGame, selectGame }) => {
	const rootDocUrl = useRootDoc();
	const [rootDoc] = useDocument<RootDoc>(rootDocUrl, { suspense: true });
	const [games] = useDocuments<GameDoc>(rootDoc?.games || []);

	const [newGameName, setNewGameName] = useState<string>("");

	return (
		<>
			<h1>Games Page</h1>
			<p>Select a game!</p>
			<ul>
				{Array.from(games.entries()).map(([url, game]) => (
					<li key={url}>
						<strong>{game.name}</strong>{" "}
						<span style={{ color: "#5e5e5eff" }}>{url}</span>
						<button type="button" onClick={() => selectGame(url)}>
							select
						</button>
					</li>
				))}
			</ul>
			<input
				type="text"
				onChange={(e) => setNewGameName(e.target.value)}
				value={newGameName}
			/>
			<button
				onClick={() => {
					createGame(newGameName);
					setNewGameName("");
				}}
				type="submit"
			>
				New Game
			</button>
		</>
	);
};
