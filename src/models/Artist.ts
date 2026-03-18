import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const ArtistSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  photo: {
    type: String,
    default: '',
  },
  information: {
    type: String,
    default: '',
  },
});

const Artist = mongoose.models.Artist || mongoose.model('Artist', ArtistSchema);

export default Artist;