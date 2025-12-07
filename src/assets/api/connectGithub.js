export async function fetchRepoList(page = 1) {
  const today = new Date();
  const prev10Day = new Date(today.setDate(today.getDate() - 10));
  const totalDay = prev10Day.toISOString().slice(0, 10);

  const url = `https://api.github.com/search/repositories?q=created:>${totalDay}&sort=stars&order=desc&page=${page}`;
  const response = await fetch(url);
  if (!response.ok) {
    // console.log("data fetch:", response);
    throw new Error("Failed to fetch github repos");
  }
  if (response.status === 403) {
    throw new Error("Rate limit exceeded. Please wait a minute");
  }
  return response.json();
}
