import axios from "axios"

export const getRepos = async (username: string) => {
  const res = await axios.get(`https://api.github.com/users/${username}/repos`)
  return res.data
}
