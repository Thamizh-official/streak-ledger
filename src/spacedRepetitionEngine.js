/**
 * SuperMemo SM-2 Spaced Repetition Scheduling Engine
 * Implements cognitive decay modeling and optimal card review intervals
 * based on user recall ratings (0 to 5 quality scores).
 */

class SpacedRepetitionEngine {
    constructor() {
        this.defaultEaseFactor = 2.5;
        this.minEaseFactor = 1.3;
    }

    /**
     * Compute next review schedule based on SuperMemo SM-2 algorithm
     * @param {number} quality - User recall quality (0 = total blackout, 5 = perfect recall)
     * @param {number} repetitions - Consecutive correct recall count
     * @param {number} previousInterval - Days since last review
     * @param {number} previousEaseFactor - Current card ease factor
     */
    calculateNextReview(quality, repetitions = 0, previousInterval = 1, previousEaseFactor = 2.5) {
        // Quality must be an integer from 0 to 5
        const q = Math.max(0, Math.min(5, Math.round(quality)));

        let newRepetitions = repetitions;
        let newInterval = 1;
        let newEaseFactor = previousEaseFactor;

        // If recall was successful (quality >= 3)
        if (q >= 3) {
            if (repetitions === 0) {
                newInterval = 1;
            } else if (repetitions === 1) {
                newInterval = 6;
            } else {
                newInterval = Math.round(previousInterval * previousEaseFactor);
            }
            newRepetitions = repetitions + 1;
        } else {
            // Failed recall: reset repetitions to zero and schedule review tomorrow
            newRepetitions = 0;
            newInterval = 1;
        }

        // Update Ease Factor (EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)))
        newEaseFactor = previousEaseFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
        if (newEaseFactor < this.minEaseFactor) {
            newEaseFactor = this.minEaseFactor;
        }

        const nextReviewDate = new Date();
        nextReviewDate.setDate(nextReviewDate.getDate() + newInterval);

        return {
            quality: q,
            repetitions: newRepetitions,
            intervalDays: newInterval,
            easeFactor: parseFloat(newEaseFactor.toFixed(2)),
            nextReviewDate: nextReviewDate.toISOString().split('T')[0],
            retentionEstimate: this.estimateRetentionProbability(newInterval)
        };
    }

    /**
     * Estimate memory retention probability using Ebbinghaus forgetting curve
     */
    estimateRetentionProbability(elapsedDays, memoryStrength = 10) {
        // R = e^(-t / S)
        const probability = Math.exp(-elapsedDays / memoryStrength);
        return parseFloat((Math.min(1.0, Math.max(0.1, probability)) * 100).toFixed(1));
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = SpacedRepetitionEngine;
}
