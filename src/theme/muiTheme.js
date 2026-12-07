// настраивает цвета и шрифты светлой и тёмной тем.
import {createTheme} from '@mui/material/styles';

export const makeTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: {main: mode === 'dark' ? '#f4a9d0' : '#b12c77'},
      background:
        mode === 'dark'
          ? {default: '#251520', paper: '#382334'}
          : {default: '#fff5fa', paper: '#ffffff'},
    },
    shape: {borderRadius: 10},
    typography: {
      fontFamily: 'Arial, sans-serif',
      button: {textTransform: 'none', fontSize: '0.875rem'},
      caption: {fontSize: '0.875rem'},
      overline: {fontSize: '0.875rem'},
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          ':root': {'--product-image-background': mode === 'dark' ? '#4b3044' : '#f4e5ee'},
        },
      },
      MuiAppBar: {
        styleOverrides: {
          colorPrimary: ({theme}) =>
            theme.palette.mode === 'dark'
              ? {
                  backgroundColor: '#61294c',
                  backgroundImage: 'none',
                }
              : {},
        },
      },
      MuiButton: {
        styleOverrides: {sizeSmall: {fontSize: '0.875rem'}},
      },
      MuiChip: {
        styleOverrides: {root: {fontSize: '0.875rem'}},
      },
      MuiFormHelperText: {
        styleOverrides: {root: {fontSize: '0.875rem'}},
      },
    },
  });
