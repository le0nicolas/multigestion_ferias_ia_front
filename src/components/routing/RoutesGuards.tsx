import{Navigate,Outlet,useLocation}from'react-router';import{useAuth}from'../../context/AuthContext';import{LoadingScreen}from'../common/Common';
export function ProtectedRoute(){const{authenticated,loading}=useAuth();const l=useLocation();if(loading)return<LoadingScreen label="Verificando sesión..."/>;return authenticated?<Outlet/>:<Navigate to="/login" replace state={{from:l.pathname}}/>}
export function GuestRoute(){const{authenticated,loading}=useAuth();if(loading)return<LoadingScreen/>;return authenticated?<Navigate to="/" replace/>:<Outlet/>}
