import express from 'express';
import Album from '../models/Album';
import { AlbumMutation } from '../types';

const albumsRouter = express.Router();

albumsRouter.get('/', async (req, res) => {
  try {
    const artistId = req.query.artist as string | undefined;

    if (artistId) {
      const albums = await Album.find({ artist: artistId }).populate('artist', 'name photo information');
      return res.send(albums);
    }

    const albums = await Album.find().populate('artist', 'name photo information');
    return res.send(albums);
  } catch {
    return res.sendStatus(500);
  }
});

albumsRouter.get('/:id', async (req, res) => {
  try {
    const album = await Album.findById(req.params.id).populate('artist', 'name photo information');

    if (!album) {
      return res.status(404).send({ error: 'Album not found' });
    }

    return res.send(album);
  } catch {
    return res.sendStatus(500);
  }
});

albumsRouter.post('/', async (req, res) => {
  const albumData: AlbumMutation = {
    title: req.body.title,
    artist: req.body.artist,
    year: Number(req.body.year),
    coverImage: req.body.coverImage || '',
  };

  const album = new Album(albumData);

  try {
    await album.save();
    return res.send(album);
  } catch (e) {
    return res.status(400).send(e);
  }
});

export default albumsRouter;