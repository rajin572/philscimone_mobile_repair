/* eslint-disable @typescript-eslint/no-explicit-any */
import { jwtDecode } from "jwt-decode";

export const decodedToken = (token: string): any => {
  if (!token) return null;
  return jwtDecode(token);
};
