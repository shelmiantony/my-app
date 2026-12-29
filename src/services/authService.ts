import axios from "axios";
export const registerUser = async (data: {
  name: string;
  email: string;
  password: string;
}) => {
  const response = await axios.post("/api/auth/register", data);
  return response.data;
};
