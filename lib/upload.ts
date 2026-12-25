import { headers } from "next/headers";

export async function uploadFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${process.env.BETTER_AUTH_URL}/api/upload`, {
    method: "POST",
    headers: { cookie: (await headers()).get("cookie") ?? "" },
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Upload failed");
  }

  const data = await res.json();

  return data.url as string;
}
