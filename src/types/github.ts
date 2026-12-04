export interface GitHubRepository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;

  owner: {
    login: string;
    avatar_url: string;
  };
}
