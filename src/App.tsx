import { useState, useEffect } from "react";
import client from "./colyseusClient";
import { Room } from "colyseus.js";
import TrackRow from "./components/TrackRow";

export default function App() {
  const [room, setRoom] = useState<Room | null>(null);
  const [gameState, setGameState] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);

  const joinGame = async () => {
    setIsSearching(true);
    try {
      const r = await client.joinOrCreate("race_room");
      setRoom(r);

      r.onStateChange((state) => {
        setGameState(state.toJSON());
      });
    } catch (e) {
      console.error("Matchmaking failed:", e);
      setIsSearching(false);
    }
  };

  const handleDrive = () => {
    if (room && gameState?.status === "racing") {
      room.send("drive");
    }
  };

  if (!room) {
    return (
      <div>
        <h1>type gaem</h1>
        <p>1v1 type gaem</p>
        <button onClick={joinGame} disabled={isSearching}>
          {isSearching ? "searching for opponent..." : "start"}
        </button>
      </div>
    );
  }

  const myId = room.sessionId;
  const players = gameState?.players || {};
  const me = players[myId];
  const opponent = Object.values(players).find(
    (p: any) => p.sessionId !== myId
  ) as any;

  return (
    <div>
      <div>
        <div>session: {myId}</div>
        <div>
          {gameState?.status === "waiting"
            ? "waiting for other player"
            : "racing"}
        </div>
      </div>

      <div>
        <TrackRow
          lablel="opponent"
          progress={opponent?.progress || 0}
          color="bg-rose-500"
          isMe={false}
        />
        <TrackRow
          lablel="you"
          progress={me?.progress || 0}
          color="bg-emerald-400"
          isMe={true}
        />
      </div>

      <div>
        <button onPointerDown={handleDrive}>click</button>
      </div>
    </div>
  );
}
