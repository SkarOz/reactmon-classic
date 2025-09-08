export default function Player({ x, y }) {
  const style = {
    position: 'absolute',
    left: `${x * 32}px`,
    top: `${y * 32}px`,
    width: '32px',
    height: '32px',
    backgroundColor: 'yellow',
  };

  return <div style={style} />;
}
