const API_KEY = process.env.RAPIDAPI_KEY || "placeholder";
const API_HOST = process.env.RAPIDAPI_HOST || "api-football-v1.p.rapidapi.com";
const BASE_URL = `https://${API_HOST}/v3`;

export async function fetchFootballApi(endpoint: string, params: Record<string, string> = {}) {
  const url = new URL(`${BASE_URL}${endpoint}`);
  Object.entries(params).forEach(([key, value]) => url.searchParams.append(key, value));

  const response = await fetch(url.toString(), {
    headers: {
      "X-RapidAPI-Key": API_KEY,
      "X-RapidAPI-Host": API_HOST,
    },
    next: { revalidate: 3600 }, // Cache for 1 hour
  });

  if (!response.ok) {
    if (API_KEY === "placeholder") {
      return getMockData(endpoint);
    }
    throw new Error(`API-Football error: ${response.status}`);
  }

  return response.json();
}

function getMockData(endpoint: string) {
  // Returns highly realistic mock data so UI development can proceed
  if (endpoint.includes("/players/topscorers")) {
    return {
      response: [
        { 
          player: { id: 1, name: "Erling Haaland", age: 24, photo: "https://media.api-sports.io/football/players/1100.png" }, 
          statistics: [{ goals: { total: 27 }, assists: { total: 5 }, games: { rating: "8.1" }, team: { name: "Manchester City", logo: "https://media.api-sports.io/football/teams/50.png"} }] 
        },
        { 
          player: { id: 2, name: "Kylian Mbappé", age: 25, photo: "https://media.api-sports.io/football/players/278.png" }, 
          statistics: [{ goals: { total: 25 }, assists: { total: 6 }, games: { rating: "8.3" }, team: { name: "Real Madrid", logo: "https://media.api-sports.io/football/teams/541.png"} }] 
        },
        { 
          player: { id: 3, name: "Jude Bellingham", age: 21, photo: "https://media.api-sports.io/football/players/114.png" }, 
          statistics: [{ goals: { total: 18 }, assists: { total: 10 }, games: { rating: "8.5" }, team: { name: "Real Madrid", logo: "https://media.api-sports.io/football/teams/541.png"} }] 
        },
      ]
    };
  }
  
  if (endpoint.includes("/fixtures/statistics")) {
     return {
       response: [
         { type: "Ball Possession", value: "54%" },
         { type: "Total Shots", value: "15" },
       ]
     }
  }

  return { response: [] };
}
