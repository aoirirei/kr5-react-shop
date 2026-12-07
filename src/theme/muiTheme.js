// настраивает цвета и шрифты светлой и тёмной тем.
import {createTheme} from '@mui/material/styles';

export const makeTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: {main: mode === 'dark' ? '#9acbb3' : '#35634d'},
      background:
        mode === 'dark'
          ? {default: '#14231c', paper: '#20362b'}
          : {default: '#f5f6f2', paper: '#ffffff'},
    },
    shape: {borderRadius: 10},
    typography: {
      fontFamily: 'Arial, sans-serif',
      button: {textTransform: 'none', fontSize: '0.875rem'},
      caption: {fontSize: '0.875rem'},
      overline: {fontSize: '0.875rem'},
    },
    components: {
      MuiAppBar: {
        styleOverrides: {
          colorPrimary: ({theme}) =>
            theme.palette.mode === 'dark'
              ? {
                  backgroundColor: '#305640',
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
