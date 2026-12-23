export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  disabled: boolean;
  topics: string[];
  pushed_at: string;
  updated_at: string;
}

export interface Repository {
  id: string;
  name: string;
  description: string;
  language: string | null;
  stars: number;
  topics: string[];
  url: string;
  updatedAt: string;
}
