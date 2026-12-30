import { afterEach, describe, expect, it, vi } from "vitest";
import { esRutaDemostrativaCompartida, esRutaProductiva, modoShell } from "./entrada";

afterEach(() => vi.unstubAllGlobals());

describe("RF-01 · separación por URL, nunca por bandera de navegador", () => {
  it.each([
    "/plan-de-accion/entrada",
    "/plan-de-accion/cierre",
    "/plan-de-accion/workspace/hero-act-01-auditoria-checkout",
    "/seguimiento/entrada",
    "/seguimiento/hero-act-01-auditoria-checkout",
    "/seguimiento/hero-act-01-auditoria-checkout/",
  ])("%s conserva contexto demo con o sin sesión, también en SSR", (ruta) => {
    vi.stubGlobal("window", undefined);
    expect(esRutaDemostrativaCompartida(ruta)).toBe(true);
    expect(esRutaProductiva(ruta)).toBe(false);
    expect(modoShell(ruta, false)).toBe("DEMO");
    expect(modoShell(ruta, true)).toBe("DEMO");
  });

  it.each([
    "/plan-de-accion", "/seguimiento", "/plan-de-accion/", "/seguimiento/",
    "/plan-de-transformacion", "/empresa", "/capacidad/OP-01", "/expediente",
    "/diagnostico-productivo", "/resultados-productivos",
    "/plan-de-accion/workspace", "/seguimiento/entrada/ajeno",
  ])("%s sigue productiva aunque exista una bandera de demo", (ruta) => {
    const getItem = vi.fn(() => '{"activo":true}');
    vi.stubGlobal("window", { localStorage: { getItem } });
    expect(esRutaDemostrativaCompartida(ruta)).toBe(false);
    expect(esRutaProductiva(ruta)).toBe(true);
    expect(modoShell(ruta, false)).toBe("PRODUCCION");
    expect(modoShell(ruta, true)).toBe("PRODUCCION");
    expect(getItem).not.toHaveBeenCalled();
  });
});