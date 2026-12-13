interface GithubStats {
  publicRepos: number;
  followers: number;
  following: number;
  publicGists: number;
  avatar: string;
  name: null | string;
  bio: null | string;
}

export type { GithubStats };