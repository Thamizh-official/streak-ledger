/**
 * Streak Ledger Telemetry & Study Analytics Service
 * Formats study histories, tracks consistency indices, calculates XP distribution,
 * and generates downloadable student performance audit dossiers.
 */

class StreakAnalyticsExportService {
    constructor() {
        this.storageKey = 'streak_ledger_logs';
    }

    /**
     * Compute comprehensive student study telemetry summary
     */
    generateStudyAuditSummary(sessionLogs = [], currentStreak = 0, totalXp = 0) {
        const totalCardsStudied = sessionLogs.reduce((sum, s) => sum + (s.cardsStudied || 0), 0);
        const knownCardsCount = sessionLogs.reduce((sum, s) => sum + (s.knownCount || 0), 0);
        const masteryRate = totalCardsStudied > 0 
            ? parseFloat(((knownCardsCount / totalCardsStudied) * 100).toFixed(1)) 
            : 0;

        // Current Level derived from XP (Level = floor(sqrt(XP / 50)) + 1)
        const currentLevel = Math.floor(Math.sqrt(totalXp / 50)) + 1;
        const xpForNextLevel = Math.pow(currentLevel, 2) * 50;

        return {
            currentStreakDays: currentStreak,
            totalExperiencePoints: totalXp,
            studentLevel: currentLevel,
            levelProgressPercent: Math.min(100, Math.round((totalXp / xpForNextLevel) * 100)),
            totalCardsReviewed: totalCardsStudied,
            overallMasteryRate: `${masteryRate}%`,
            badgesUnlocked: this.evaluateBadges(currentStreak, totalCardsStudied, currentLevel),
            generatedAt: new Date().toISOString()
        };
    }

    /**
     * Evaluate retro ink-stamp badges unlocked
     */
    evaluateBadges(streakDays, totalCards, level) {
        const badges = [];
        if (totalCards >= 1) badges.push({ id: 'first_stamp', name: 'First Stamp', date: 'Awarded' });
        if (streakDays >= 7) badges.push({ id: 'week_streak', name: 'One Week Streak', date: 'Awarded' });
        if (totalCards >= 100) badges.push({ id: 'century', name: 'Century Club', date: 'Awarded' });
        if (streakDays >= 30) badges.push({ id: 'month_master', name: 'Monthly Scholar', date: 'Awarded' });
        if (level >= 10) badges.push({ id: 'high_scholar', name: 'High Scholar', date: 'Awarded' });
        return badges;
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = StreakAnalyticsExportService;
}
