import axios from "axios";

type UploadFileParams = {
  file: File;
};

export async function uploadFile({ file }: UploadFileParams) {
  const formData = new FormData();

  formData.append("file", file);

  const response = await axios.post<{ url: string }>(
    "http://localhost:3333/uploads",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return { url: response.data.url };
}
