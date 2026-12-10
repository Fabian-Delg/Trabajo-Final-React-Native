/* ============ AVISOS ============ */
// Mensaje que manda la API (o uno genérico si no hay conexión)
export const mensajeApi = (error) =>
    error.response?.data?.mensaje || "No se pudo conectar con el servidor";

// Recibe { campo: mensajeDeError | null }, guarda los errores para pintarlos
// debajo de cada campo y devuelve true si todo está bien
export const validar = (reglas, setErrores) => {
    const errores = {};
    Object.entries(reglas).forEach(([campo, error]) => {
        if (error) errores[campo] = error;
    });
    setErrores(errores);
    return Object.keys(errores).length === 0;
};

/* ============ FILTROS al escribir (evitan negativos y letras) ============ */
export const soloEnteros = (t) => t.replace(/[^0-9]/g, "");
export const soloDecimales = (t) => {
    const limpio = t.replace(/[^0-9.]/g, "");
    const [entero, ...resto] = limpio.split(".");
    return resto.length ? entero + "." + resto.join("").slice(0, 2) : entero;
};

/* ============ REGLAS (devuelven un texto de error o null) ============ */
const LETRAS = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s'.-]+$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const texto = (valor, campo, { min = 1, max = 100, soloLetras = false } = {}) => {
    const v = String(valor ?? "").trim();
    if (!v) return `${campo} es obligatorio`;
    if (v.length < min) return `${campo} debe tener mínimo ${min} caracteres`;
    if (v.length > max) return `${campo} debe tener máximo ${max} caracteres`;
    if (soloLetras && !LETRAS.test(v)) return `${campo} solo puede tener letras`;
    if (!soloLetras && !/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(v)) return `${campo} debe incluir letras`;
    return null;
};

export const numero = (valor, campo, { min = 0, max = 1000000, entero = true } = {}) => {
    const v = String(valor ?? "").trim();
    if (v === "") return `${campo} es obligatorio`;
    const n = Number(v);
    if (Number.isNaN(n)) return `${campo} debe ser un número`;
    if (entero && !Number.isInteger(n)) return `${campo} debe ser un número entero`;
    if (n < min) return `${campo} debe ser mínimo ${min}`;
    if (n > max) return `${campo} debe ser máximo ${max}`;
    return null;
};

export const correo = (valor) => {
    const v = String(valor ?? "").trim();
    if (!v) return "El correo es obligatorio";
    if (v.length > 100) return "El correo debe tener máximo 100 caracteres";
    if (!EMAIL.test(v)) return "El correo no tiene un formato válido";
    return null;
};

export const clave = (valor) => {
    const v = String(valor ?? "");
    if (!v) return "La contraseña es obligatoria";
    if (v.length < 8) return "La contraseña debe tener mínimo 8 caracteres";
    if (v.length > 50) return "La contraseña debe tener máximo 50 caracteres";
    if (!/[A-Za-z]/.test(v) || !/[0-9]/.test(v)) return "La contraseña debe tener letras y números";
    return null;
};

export const seleccion = (valor, campo) => (valor ? null : `Debes seleccionar ${campo}`);

// Fecha AAAA-MM-DD real, sin futuro y con un máximo de días hacia atrás
export const fecha = (valor, campo = "La fecha", { maxDiasAtras = 365 } = {}) => {
    const v = String(valor ?? "").trim();
    if (!v) return `${campo} es obligatoria`;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return `${campo} debe tener el formato AAAA-MM-DD`;
    const [a, m, d] = v.split("-").map(Number);
    const f = new Date(a, m - 1, d);
    if (f.getFullYear() !== a || f.getMonth() !== m - 1 || f.getDate() !== d) return `${campo} no existe en el calendario`;
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    if (f > hoy) return `${campo} no puede ser futura`;
    if ((hoy - f) / 86400000 > maxDiasAtras) return `${campo} no puede ser de hace más de ${maxDiasAtras} días`;
    return null;
};

// Evita nombres repetidos (ignora mayúsculas y el registro que se está editando)
export const repetido = (lista, campo, valor, idEdit, mensaje) =>
    lista.some((i) => String(i[campo]).trim().toLowerCase() === String(valor).trim().toLowerCase() && i.id !== idEdit)
        ? mensaje
        : null;
