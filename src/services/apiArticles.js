import axios from "axios";

const MEDIUM_USERNAME = "aashikantkumar2";
const API_URL = `https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@${MEDIUM_USERNAME}`;

function stripHtml(html) {
  return html ? html.replace(/<[^>]*>/g, "").trim() : "";
}

export async function getArticles() {
  try {
    const response = await axios.get(API_URL);
    const items = response.data.items || [];
    return items.map((item) => ({
      id: item.guid,
      title: item.title,
      url: item.link,
      image: item.thumbnail,
      desc: stripHtml(item.description).slice(0, 150) + "…",
    }));
  } catch (error) {
    throw Error("Failed to get Articles");
  }
}
