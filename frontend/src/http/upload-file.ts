import axios from "axios";

type UploadFileParams = {
  file: File;
};

type UploadFileOptions = {
  signal: AbortSignal;
};

export async function uploadFile(
  { file }: UploadFileParams,
  options?: UploadFileOptions,
) {
  const formData = new FormData();

  formData.append("file", file);

  const response = await axios.post<{ url: string }>(
    "http://localhost:3333/uploads",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      signal: options?.signal,
    },
  );

  return { url: response.data.url };
}
