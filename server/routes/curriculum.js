const express = require('express');
const router = express.Router();
const SkillProgress = require('../models/SkillProgress');
const { generateRoadmap } = require('../services/geminiService');
const { generateTopicContent } = require('../services/groqService');
// Simple middleware to simulate Auth (will replace with real JWT later in a cleanup)
// For now, assume userId is passed in body for testing or use a hardcoded one if needed
// But let's actually use a mock auth for routes

const auth = (req, res, next) => {
    // Mocking auth for now - will integrate real JWT properly soon
    req.user = { id: req.headers['user-id'] || '65cb9f1d9f1d9f1d9f1d9f1d' };
    next();
};

// @route   POST api/curriculum/generate
// @desc    Generate a new roadmap
router.post('/generate', auth, async (req, res) => {
    const { education_level, skill_name, goal, duration } = req.body;

    try {
        const roadmapData = await generateRoadmap(educationLevel = education_level, skillName = skill_name, goal, duration);

        // Unlock the FIRST topic in beginner
        if (roadmapData.levels.beginner.length > 0 && roadmapData.levels.beginner[0].topics.length > 0) {
            roadmapData.levels.beginner[0].topics[0].status = "unlocked";
        }

        const newSkillProgress = new SkillProgress({
            userId: req.user.id,
            skillName: skill_name,
            educationLevel: education_level,
            levels: roadmapData.levels,
            progressPercentage: 0
        });

        await newSkillProgress.save();
        res.json(newSkillProgress);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/curriculum/topic/:skillId/:topicId
// @desc    Get detailed content for a topic (Groq)
router.get('/topic/:skillId/:topicId', auth, async (req, res) => {
    try {
        const { skillId, topicId } = req.params;
        const skillProgress = await SkillProgress.findById(skillId);

        if (!skillProgress) return res.status(404).json({ msg: 'Skill not found' });

        // Find the topic title
        let topicTitle = "";
        ['beginner', 'intermediate', 'advanced'].forEach(level => {
            skillProgress.levels[level].forEach(module => {
                const topic = module.topics.find(t => t.topic_id === topicId);
                if (topic) topicTitle = topic.title;
            });
        });

        if (!topicTitle) return res.status(404).json({ msg: 'Topic not found' });

        const content = await generateTopicContent(
            skillProgress.skillName,
            topicTitle,
            skillProgress.educationLevel
        );

        res.json(content);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
