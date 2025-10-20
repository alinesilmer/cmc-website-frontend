const API_URL: string = "";

export type ISODateString = string;

export interface Usuario {
  email: string;
  nombre: string;
  role: string;
}

export interface Noticia {
  id: string;
  titulo: string;
  contenido: string;       
  resumen: string;
  autor: string;
  publicada: boolean;
  fechaCreacion: ISODateString;
  fechaActualizacion: ISODateString;
  imagen?: string;
  archivo?: string;          
}

export interface NoticiaCreate {
  titulo: string;
  contenido: string;
  resumen: string;
  imagen?: string;
  archivo?: string;
  publicada?: boolean;
}

export interface NoticiaUpdate {
  titulo?: string;
  contenido?: string;
  resumen?: string;
  imagen?: string;
  archivo?: string;
  publicada?: boolean;
}

export interface LoginResponse {
  token: string;
  user: Usuario;
  mensaje?: string;
}

export interface VerifyResponse {
  valido: boolean;
  user?: Usuario;
}

async function fetchJson<T>(input: string, init?: RequestInit): Promise<T> {
  const res = await fetch(input, init);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status} ${res.statusText} — ${text}`);
  }
  const data: unknown = await res.json();
  return data as T;
}

export const api = {
  login(email: string, password: string) {
    return fetchJson<LoginResponse>(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
  },

  verificarToken(token: string) {
    return fetchJson<VerifyResponse>(`${API_URL}/api/auth/verificar`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
  },

  obtenerNoticias() {
    return fetchJson<Noticia[]>(`${API_URL}/api/noticias`, { cache: "no-store" });
  },

  obtenerNoticia(id: string) {
    return fetchJson<Noticia>(`${API_URL}/api/noticias/${encodeURIComponent(id)}`, {
      cache: "no-store",
    });
  },

  crearNoticia(token: string, noticia: NoticiaCreate) {
    return fetchJson<{ mensaje: string; id: string; noticia: Noticia }>(`${API_URL}/api/noticias`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(noticia),
    });
  },

  actualizarNoticia(token: string, id: string, noticia: NoticiaUpdate) {
    return fetchJson<{ mensaje: string }>(`${API_URL}/api/noticias/${encodeURIComponent(id)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(noticia),
    });
  },

  eliminarNoticia(token: string, id: string) {
    return fetchJson<{ mensaje: string }>(`${API_URL}/api/noticias/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async subirArchivo(token: string, file: File) {
    const form = new FormData();
    form.append("file", file);
    const res = await fetch(`${API_URL}/api/uploads`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: form,
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`HTTP ${res.status} ${res.statusText} — ${text}`);
    }
    return (await res.json()) as { url: string; mimetype: string; filename: string };
  },
};
