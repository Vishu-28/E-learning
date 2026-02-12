const mongoose = require('mongoose');

const TopicSchema = new mongoose.Schema({
    topic_id: String,
    title: String,
    short_description: String,
    estimated_hours: String,
    status: {
        type: String,
        enum: ["locked", "unlocked", "in_progress", "completed"],
        default: "locked"
    },
    quizScore: {
        type: Number,
        default: 0
    }
});

const LevelSchema = new mongoose.Schema({
    module_title: String,
    topics: [TopicSchema]
});

const SkillProgressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    skillName: {
        type: String,
        required: true
    },
    educationLevel: {
        type: String,
        required: true
    },
    levels: {
        beginner: [LevelSchema],
        intermediate: [LevelSchema],
        advanced: [LevelSchema]
    },
    progressPercentage: {
        type: Number,
        default: 0
    },
    lastAccessed: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('SkillProgress', SkillProgressSchema);
