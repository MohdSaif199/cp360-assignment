import axios from "axios";

export const getUserService = () => {
  try {
    return axios.get("https://jsonplaceholder.typicode.com/users");
  } catch (err) {
    console.log(err?.message);
  }
};
