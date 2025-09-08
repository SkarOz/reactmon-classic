import Red from './Red';
import Player from './Player';

export default function Map({ playerPosition }) {
  return (
    <div
      style={{
        position: 'relative',
        width: '320px',
        height: '320px',
        backgroundColor: 'lightgreen',
        border: '2px solid black',
        margin: '20px auto',
      }}
    >
      <Player x={playerPosition.x} y={playerPosition.y} />
      <Red />
    </div>
  );
}
