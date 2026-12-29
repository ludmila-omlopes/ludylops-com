export type Series = {
  title: string;
  meta: string;
  url: string;
  thumbnailUrl: string;
};

function playlistUrl(listId: string): string {
  return `https://www.youtube.com/playlist?list=${listId}`;
}

// Campaigns played from start to finish on LudylopsGames.
export const SERIES: Series[] = [
  {
    title: "Elden Ring",
    meta: "campanha atual",
    url: playlistUrl("PLfOjr4Ef6xKE"),
    thumbnailUrl: "https://i.ytimg.com/vi/x7M0lWIUiT0/hqdefault.jpg",
  },
  {
    title: "Clair Obscur",
    meta: "34 episódios",
    url: playlistUrl("PL2vL7fUizS0EjanZx_a93TLagKFIzBqlO"),
    thumbnailUrl: "https://i.ytimg.com/vi/0qCMko_SwpE/hqdefault.jpg",
  },
  {
    title: "Silksong",
    meta: "71 episódios",
    url: playlistUrl("PL2vL7fUizS0EKF3wKNFuNt8kycTH7ptyh"),
    thumbnailUrl: "https://i.ytimg.com/vi/_5Szqwevsho/hqdefault.jpg",
  },
  {
    title: "Blue Prince",
    meta: "puzzle e investigação",
    url: playlistUrl("PL2vL7fUizS0GTtSSHmvSXQ3lxHXSCJWBk"),
    thumbnailUrl: "https://i.ytimg.com/vi/OrfnIJedOh4/hqdefault.jpg",
  },
];
