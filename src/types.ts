export interface ArtistMutation {
  name: string;
  photo: string;
  information: string;
}

export interface AlbumMutation {
  title: string;
  artist: string;
  year: number;
  coverImage: string;
}

export interface TrackMutation {
  title: string;
  album: string;
  duration: string;
}

export interface UserFields {
  username: string;
  password: string;
  token: string;
}

export interface TrackHistoryMutation {
  user: string;
  track: string;
  datetime: Date;
}