import mongoose, { Types } from 'mongoose';
import Artist from './Artist';

const Schema = mongoose.Schema;

const AlbumSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  artist: {
    type: Schema.Types.ObjectId,
    ref: 'Artist',
    required: true,
    validate: {
      validator: async (value: Types.ObjectId) => Artist.findById(value),
      message: 'Artist does not exist!',
    },
  },
  year: {
    type: Number,
    required: true,
  },
  coverImage: {
    type: String,
    default: '',
  },
});

const Album = mongoose.models.Album || mongoose.model('Album', AlbumSchema);

export default Album;