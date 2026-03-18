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