import React from 'react';

export default function Red() {
  const style = {
    position: 'absolute',
    left: `${5 * 32}px`,
    top: `${5 * 32}px`,
    width: '32px',
    height: '32px',
    backgroundColor: 'red',
  };

  return <div style={style} />;
}
