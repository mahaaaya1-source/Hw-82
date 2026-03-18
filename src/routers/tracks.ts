import express from 'express';
import Track from '../models/Track';
import Album from '../models/Album';
import { TrackMutation } from '../types';

const tracksRouter = express.Router();

tracksRouter.get('/', async (req, res) => {
  try {
    const albumId = req.query.album as string | undefined;
    const artistId = req.query.artist as string | undefined;

    if (albumId) {
      const tracks = await Track.find({ album: albumId }).populate({
        path: 'album',
        populate: {
          path: 'artist',
          select: 'name photo information',
        },
      });

      return res.send(tracks);
    }

    if (artistId) {
      const albums = await Album.find({ artist: artistId }).select('_id');
      const albumIds = albums.map((album) => album._id);

      const tracks = await Track.find({ album: { $in: albumIds } }).populate({
        path: 'album',
        populate: {
          path: 'artist',
          select: 'name photo information',
        },
      });

      return res.send(tracks);
    }

    const tracks = await Track.find().populate({
      path: 'album',
      populate: {
        path: 'artist',
        select: 'name photo information',
      },
    });

    return res.send(tracks);
  } catch {
    return res.sendStatus(500);
  }
});

tracksRouter.post('/', async (req, res) => {
  const trackData: TrackMutation = {
    title: req.body.title,
    album: req.body.album,
    duration: req.body.duration,
  };

  const track = new Track(trackData);

  try {
    await track.save();
    return res.send(track);
  } catch (e) {
    return res.status(400).send(e);
  }
});

export default tracksRouter;