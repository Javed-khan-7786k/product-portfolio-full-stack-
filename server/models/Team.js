import mongoose from 'mongoose';

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Team member name is required'],
    trim: true
  },
  role: {
    type: String,
    required: [true, 'Role/Title is required'],
    default: 'Developer'
  },
  img: {
    type: String,
    required: [true, 'Image URL or file path is required']
  },
  desc: {
    type: String,
    required: [true, 'Bio description is required']
  },
  instagramLink: {
    type: String,
    default: 'https://www.instagram.com/javed_khan_7786/'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Team = mongoose.models.Team || mongoose.model('Team', teamSchema);

export default Team;
