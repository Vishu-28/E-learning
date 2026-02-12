const express = require('express');
const router = express.Router();
const SkillProgress = require('../models/SkillProgress');

// Mock auth middleware
const auth = (req, res, next) => {
    req.user = { id: req.headers['user-id'] || '65cb9f1d9f1d9f1d9f1d9f1d' };
    next();
};

// @route   GET api/user/dashboard
router.get('/dashboard', auth, async (req, res) => {
    try {
        const progress = await SkillProgress.find({ userId: req.user.id });
        res.json(progress);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route   POST api/user/quiz-submit
router.post('/quiz-submit', auth, async (req, res) => {
    const { skillId, topicId, score } = req.body;

    try {
        const skill = await SkillProgress.findById(skillId);
        if (!skill) return res.status(404).json({ msg: 'Skill not found' });

        let topicFound = false;
        let nextTopicToUnlock = null;
        let foundCurrent = false;

        // Ordered levels to find "next"
        const order = ['beginner', 'intermediate', 'advanced'];

        for (let l = 0; l < order.length; l++) {
            const levelName = order[l];
            for (let m = 0; m < skill.levels[levelName].length; m++) {
                const module = skill.levels[levelName][m];
                for (let t = 0; t < module.topics.length; t++) {
                    const topic = module.topics[t];

                    if (foundCurrent && !nextTopicToUnlock) {
                        nextTopicToUnlock = topic;
                        break;
                    }

                    if (topic.topic_id === topicId) {
                        topicFound = true;
                        topic.quizScore = score;
                        if (score >= 7) {
                            topic.status = "completed";
                            foundCurrent = true;
                        } else {
                            topic.status = "in_progress";
                        }
                    }
                }
                if (nextTopicToUnlock) break;
            }
            if (nextTopicToUnlock) break;
        }

        if (nextTopicToUnlock && score >= 7) {
            nextTopicToUnlock.status = "unlocked";
        }

        // Recalculate progress
        let totalTopics = 0;
        let completedTopics = 0;
        order.forEach(level => {
            skill.levels[level].forEach(module => {
                totalTopics += module.topics.length;
                completedTopics += module.topics.filter(t => t.status === "completed").length;
            });
        });

        skill.progressPercentage = Math.round((completedTopics / totalTopics) * 100);
        skill.lastAccessed = Date.now();

        await skill.save();
        res.json(skill);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
