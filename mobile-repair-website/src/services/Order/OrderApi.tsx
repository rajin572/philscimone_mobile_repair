"use server";
import { fetchWithAuth } from "@/lib/fetchWraper";

/* eslint-disable @typescript-eslint/no-explicit-any */
export const serviceOrder = async (req: { body: any; params: any }) => {
  try {
    const res = await fetchWithAuth(`/serviceOrder`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json", // Add content type header for JSON
      },
      body: JSON.stringify(req.body),
    });
    const result = await res.json();

    console.log(result)

    return result;
  } catch (error: any) {
    return Error(error);
  }
};
