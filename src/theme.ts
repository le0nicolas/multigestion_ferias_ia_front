import { alpha, createTheme } from '@mui/material/styles';
export const theme = createTheme({
  cssVariables: true,
  palette: { mode:'light', primary:{main:'#4f46e5',light:'#818cf8',dark:'#3730a3'}, secondary:{main:'#0891b2'}, background:{default:'#f6f7fb',paper:'#fff'}, success:{main:'#15803d'}, warning:{main:'#b45309'}, error:{main:'#b91c1c'}, text:{primary:'#172033',secondary:'#667085'} },
  shape:{borderRadius:16},
  typography:{ fontFamily:'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', h1:{fontWeight:800},h2:{fontWeight:800},h3:{fontWeight:800},h4:{fontWeight:800},h5:{fontWeight:750},button:{fontWeight:700,textTransform:'none'} },
  components:{
    MuiButton:{defaultProps:{disableElevation:true},styleOverrides:{root:{minHeight:42,borderRadius:12,paddingInline:18}}},
    MuiCard:{styleOverrides:{root:{border:'1px solid',borderColor:alpha('#667085',.12),boxShadow:'0 8px 30px rgba(16,24,40,.055)'}}},
    MuiPaper:{styleOverrides:{rounded:{borderRadius:16}}},
    MuiTextField:{defaultProps:{size:'small'}},
    MuiDialogTitle:{styleOverrides:{root:{fontWeight:750}}},
    MuiChip:{styleOverrides:{root:{fontWeight:700}}},
    MuiTableCell:{styleOverrides:{head:{color:'#667085',fontWeight:700,background:'#fafbfc'}}},
  },
});
