const API_URL=import.meta.env.VITE_API_URL??'http://localhost:3000';
export class ApiError extends Error {
  public readonly status: number;
  public readonly payload?: unknown;

  constructor(
    message: string,
    status: number,
    payload?: unknown,
  ) {
    super(message);

    this.name = 'ApiError';
    this.status = status;
    this.payload = payload;
  }
}
interface ApiOptions extends RequestInit{auth?:boolean}
function msg(payload:unknown){if(payload&&typeof payload==='object'&&'message' in payload){const m=(payload as {message?:unknown}).message;if(Array.isArray(m))return m.join('. ');if(typeof m==='string')return m;}return 'Ocurrió un error inesperado';}
export async function apiRequest<T>(path:string,options:ApiOptions={}):Promise<T>{const{auth=true,headers,...rest}=options;const h=new Headers(headers);if(rest.body&&!h.has('Content-Type'))h.set('Content-Type','application/json');if(auth){const token=sessionStorage.getItem('accessToken');if(token)h.set('Authorization',`Bearer ${token}`)}const r=await fetch(`${API_URL}${path}`,{...rest,headers:h});if(r.status===204)return undefined as T;const payload=r.headers.get('content-type')?.includes('application/json')?await r.json():await r.text();if(!r.ok){if(r.status===401&&auth){sessionStorage.clear();window.dispatchEvent(new Event('multigestion:unauthorized'));}throw new ApiError(msg(payload),r.status,payload)}return payload as T;}
