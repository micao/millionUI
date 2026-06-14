import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';

class Identicon extends PureComponent {
  componentDidMount() {
    this.drawCanvas();
  }

  getRelativeNumber(num, inMax, outMax) {
    return Math.round((num / inMax) * outMax);
  }

  getStringHashCode(text) {
    let hash = 0;
    let i;
    let l;
    let chr;
    for (i = 0, l = text.length; i < l; i += 1) {
      chr = text.charCodeAt(i);
      hash = ((hash << 5) - hash) + chr;
      hash |= 0;
    }
    return Math.abs(hash);
  }

  getValuesArray(hash, maxValue) {
    return String(hash)
      .split('')
      .map((char, i, arr) => {
        const next = i === arr.length - 1 ? arr[0] : i;
        const num = parseInt(String(char) + next, 10);
        return this.getRelativeNumber(num, 99, maxValue);
      });
  }

  drawCanvas() {
    const {
      colors,
      circles,
      name,
      size,
    } = this.props;
    const halfSize = Math.round(size / 2);
    const hashedName = this.getStringHashCode(name);
    const colorsArray = this.getValuesArray(hashedName, colors.length - 1);

    let drawedCirclesCounter = circles;

    const ctx = this.canvas.getContext('2d');

    // Constrain canvas to round form;
    ctx.beginPath();
    ctx.arc(halfSize, halfSize, halfSize, 0, Math.PI * 2, true);
    ctx.clip();

    // Draw circles;
    while (drawedCirclesCounter) {
      const circleSize = (size / circles) * drawedCirclesCounter;
      ctx.beginPath();
      ctx.fillStyle = colors[colorsArray[this.getRelativeNumber(
        drawedCirclesCounter, circles, colorsArray.length - 1,
      )]];
      ctx.arc(halfSize, halfSize, circleSize / 2, 0, Math.PI * 2, true);
      ctx.fill();
      drawedCirclesCounter -= 1;
    }
  }

  render() {
    const { size } = this.props;
    return (
      <canvas
        width={size}
        height={size}
        ref={el => this.canvas = el}
      />
    );
  }
}

Identicon.propTypes = {
  colors: PropTypes.arrayOf(PropTypes.string),
  circles: PropTypes.number,
  name: PropTypes.string,
  size: PropTypes.number,
};

Identicon.defaultProps = {
  colors: [
    '#00c29e',
    '#00c1ff',
    '#ffe39f',
    '#042337',
    '#ffb653',
    '#cf5061',
  ],
  circles: 20,
  name: 'plop',
  size: 150,
};

export default Identicon;
