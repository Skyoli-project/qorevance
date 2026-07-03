import { createServerFn } from "@tanstack/react-start";
import { getRequestHost, getRequestProtocol } from "@tanstack/react-start/server";

export const getRequestOrigin = createServerFn({ method: "GET" }).handler(() => {
  const protocol = getRequestProtocol();
  const host = getRequestHost();
  return `${protocol}://${host}`;
});
