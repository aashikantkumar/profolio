import axios from "axios";
const API_USER_URL = "https://api.github.com/users/aashikantkumar";
const API_REPOS_URL = "https://api.github.com/users/aashikantkumar/repos";

export async function getUser() {
  try {
    const responseUser = await axios.get(`${API_USER_URL}`, { timeout: 8000 });
    const responseRepos = await axios.get(`${API_REPOS_URL}`, {
      timeout: 8000,
    });
    return [responseUser.data, responseRepos.data];
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
}
