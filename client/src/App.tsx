import { useDocument, useRepo, type AutomergeUrl } from "@automerge/react";
import { useEffect, type FC } from "react";
import { useRootDoc } from "./contextProviders/RootDocUrlContext";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { GameLayout } from "./layouts/GameLayout";
import { CharactersPage } from "./pages/CharactersPage";
import { GamesPage } from "./pages/GamesPage";
import {
	defaultGameDoc,
	loadGameFromURL,
	storeGameInURL,
	type RootDoc,
} from "./documents";

// export type AppProps = {
// };
export const App: FC = () => {
	const repo = useRepo();
	const rootDocUrl = useRootDoc();
	const [rootDoc, changeRootDoc] = useDocument<RootDoc>(rootDocUrl, {
		suspense: true,
	});

	// when this loads, select doc in url hash
	useEffect(() => {
		const preSelectedGameDoc = loadGameFromURL();
		if (preSelectedGameDoc != rootDoc.selectedGame) {
			changeRootDoc((d) => {
				d.selectedGame = preSelectedGameDoc;
				if (
					preSelectedGameDoc &&
					!d.games.some((url) => url == preSelectedGameDoc)
				) {
					d.games.push(preSelectedGameDoc);
				}
			});
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const selectGame = (selectedGame: AutomergeUrl) => {
		if (!rootDoc.games.some((url) => url == selectedGame)) {
			console.error(
				`Tried to select a game that's not in the games list: ${selectedGame}`,
			);
			return;
		}
		changeRootDoc((d) => {
			d.selectedGame = selectedGame;
		});
		storeGameInURL(selectedGame);
	};

	const createGame = (name: string) => {
		const newGame = repo.create({
			...defaultGameDoc(),
			name: name,
		}).url;
		changeRootDoc((d) => {
			d.games.push(newGame);
		});
	};

	return (
		<BrowserRouter>
			<Routes>
				<Route
					path="/games"
					element={
						<GamesPage createGame={createGame} selectGame={selectGame} />
					}
				/>
				<Route element={<GameLayout selectedGame={rootDoc.selectedGame} />}>
					<Route path="/characters" element={<CharactersPage />} />
				</Route>
				<Route path="*" element={<Navigate to="/games" />} />
			</Routes>
		</BrowserRouter>
	);
};
