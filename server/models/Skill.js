import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Skill name is required'],
    trim: true
  },
  icon: {
    type: String,
    required: [true, 'FontAwesome icon class is required'],
    default: 'fa-desktop'
  },
  desc: {
    type: String,
    required: [true, 'Skill description is required']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Skill = mongoose.models.Skill || mongoose.model('Skill', skillSchema);

export default Skill;
