export default {
  breakpoints: {
    sm: '576px',
    md: '768px',
    lg: '992px',
    xl: '1200px',
  },
  colors: {
    solid: {
      main: '#22CEFA',
      white: '#FFFFFF',
      dark: '#2E2E2E',
      grey: '#4E4E4E',
      lightGrey: '#8c8c96',
      veryLightGrey: '#e7e7e7',
      magenta: '#ff2361',
      green: '#52DD00',
    },
    gradient: {
      main:
        'background: rgb(0,162,224); background: linear-gradient(45deg, #0072FF 0%, #00C6FF 100%)',
    },
  },
  margins: {
    0: '0',
    5: '.5rem',
    10: '1rem',
    15: '1.5rem',
    20: '2rem',
    25: '2.5rem',
  },
  sizes: {
    header: {
      height: {
        min: '75px',
        max: '90px',
        mobile: '60px',
      },
    },
  },
  components: {
    cards: {
      borderRadius: '4px',
      shadow: '2px 2px 10px 3px rgba(0,0,0,.1)',
    },
    modal: {
      borderRadius: '4px',
      shadow: '2px 2px 10px 3px rgba(0,0,0,.1)',
    },
  },
};
