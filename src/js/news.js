/**
 * High School Football Sim - News System
 * Handles news generation, storage, and display for the Newspaper UI
 */

// =============================================
// NEWS DATA STORE
// =============================================

const NewsSystem = {
    // All news stories, categorized by feed
    stories: {
        'my-team': [],
        'league': [],
        'state': [],
        'national': []
    },

    // News story types and their icons
    storyTypes: {
        game: { icon: 'fa-football-ball', class: 'game' },
        injury: { icon: 'fa-user-injured', class: 'injury' },
        recruiting: { icon: 'fa-user-graduate', class: 'recruiting' },
        transfer: { icon: 'fa-exchange-alt', class: 'transfer' },
        award: { icon: 'fa-award', class: 'award' },
        milestone: { icon: 'fa-star', class: 'milestone' },
        general: { icon: 'fa-newspaper', class: 'general' }
    },

    // Current active feed
    activeFeed: 'my-team'
};

// =============================================
// NEWS GENERATION
// =============================================

/**
 * Create a news story object
 */
function createNewsStory(options) {
    const {
        type = 'general',
        category = 'News',
        headline,
        summary,
        feed = 'my-team',
        week = window.GameState?.currentWeek || 1,
        season = window.GameState?.currentSeason || 1,
        featured = false,
        breaking = false,
        teamLogo = null,
        relatedTeams = []
    } = options;

    return {
        id: `news_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        type,
        category,
        headline,
        summary,
        feed,
        week,
        season,
        timestamp: Date.now(),
        featured,
        breaking,
        teamLogo,
        relatedTeams,
        read: false
    };
}

/**
 * Add a news story to the system
 */
function addNewsStory(story) {
    if (!NewsSystem.stories[story.feed]) {
        NewsSystem.stories[story.feed] = [];
    }

    // Add to beginning (most recent first)
    NewsSystem.stories[story.feed].unshift(story);

    // Also add to relevant secondary feeds
    if (story.feed === 'my-team') {
        // Team news also appears in league
        const leagueCopy = { ...story, id: story.id + '_league' };
        NewsSystem.stories['league'].unshift(leagueCopy);
    }

    // Limit stories per feed to prevent memory issues
    const MAX_STORIES_PER_FEED = 50;
    Object.keys(NewsSystem.stories).forEach(feed => {
        if (NewsSystem.stories[feed].length > MAX_STORIES_PER_FEED) {
            NewsSystem.stories[feed] = NewsSystem.stories[feed].slice(0, MAX_STORIES_PER_FEED);
        }
    });

    // Update UI if on news page
    updateNewsUI();

    return story;
}

/**
 * Generate news after a game result
 */
function generateGameNews(gameResult) {
    const {
        homeTeam,
        awayTeam,
        homeScore,
        awayScore,
        isHomeGame,
        isLeagueGame,
        isPlayoff,
        isRivalry,
        playerStats
    } = gameResult;

    const myTeam = window.GameState?.team?.displayName || 'Your Team';
    const isMyGame = homeTeam === myTeam || awayTeam === myTeam;
    const won = (isHomeGame && homeScore > awayScore) || (!isHomeGame && awayScore > homeScore);
    const margin = Math.abs(homeScore - awayScore);
    const isBlowout = margin >= 21;
    const isNailbiter = margin <= 3;

    // Generate appropriate headline
    let headline = '';
    let summary = '';
    let featured = false;
    let breaking = false;

    if (isMyGame) {
        const opponent = isHomeGame ? awayTeam : homeTeam;
        const myScore = isHomeGame ? homeScore : awayScore;
        const oppScore = isHomeGame ? awayScore : homeScore;

        if (won) {
            if (isBlowout) {
                headline = `${myTeam} Dominates ${opponent} in Blowout Victory`;
                summary = `The ${myTeam} put on a clinic, defeating ${opponent} ${myScore}-${oppScore} in a dominant performance.`;
            } else if (isNailbiter) {
                headline = `${myTeam} Survives Thriller Against ${opponent}`;
                summary = `In a game that came down to the wire, ${myTeam} edged out ${opponent} ${myScore}-${oppScore}.`;
                featured = true;
            } else {
                headline = `${myTeam} Defeats ${opponent}`;
                summary = `${myTeam} secured a solid victory over ${opponent}, winning ${myScore}-${oppScore}.`;
            }
        } else {
            if (isBlowout) {
                headline = `${myTeam} Suffers Blowout Loss to ${opponent}`;
                summary = `${opponent} handed ${myTeam} a tough loss, winning ${oppScore}-${myScore}.`;
            } else if (isNailbiter) {
                headline = `${myTeam} Falls Short in Heartbreaker`;
                summary = `Despite a valiant effort, ${myTeam} lost a close one to ${opponent}, ${oppScore}-${myScore}.`;
            } else {
                headline = `${myTeam} Falls to ${opponent}`;
                summary = `${opponent} defeated ${myTeam} ${oppScore}-${myScore} in ${isLeagueGame ? 'league' : 'non-league'} action.`;
            }
        }

        if (isRivalry) {
            headline = headline.replace('Defeats', 'Conquers Rival');
            headline = headline.replace('Falls to', 'Falls to Rival');
            featured = true;
        }

        if (isPlayoff) {
            headline = '[PLAYOFFS] ' + headline;
            breaking = true;
        }

        addNewsStory(createNewsStory({
            type: 'game',
            category: isPlayoff ? 'Playoffs' : (isLeagueGame ? 'League Game' : 'Non-League'),
            headline,
            summary,
            feed: 'my-team',
            featured,
            breaking
        }));
    }

    // Generate league news for other games
    if (!isMyGame && isLeagueGame) {
        const winner = homeScore > awayScore ? homeTeam : awayTeam;
        const loser = homeScore > awayScore ? awayTeam : homeTeam;
        const winScore = Math.max(homeScore, awayScore);
        const loseScore = Math.min(homeScore, awayScore);

        addNewsStory(createNewsStory({
            type: 'game',
            category: 'League Game',
            headline: `${winner} Defeats ${loser}`,
            summary: `${winner} won ${winScore}-${loseScore} in league action.`,
            feed: 'league'
        }));
    }
}

/**
 * Generate news for an injury
 */
function generateInjuryNews(injury) {
    const {
        playerName,
        position,
        injuryType,
        weeksOut,
        isStarter
    } = injury;

    const myTeam = window.GameState?.team?.displayName || 'Your Team';
    const severity = weeksOut >= 4 ? 'severe' : (weeksOut >= 2 ? 'moderate' : 'minor');

    let headline = '';
    let summary = '';
    let breaking = weeksOut >= 4;

    if (severity === 'severe') {
        headline = `INJURY REPORT: ${playerName} Out ${weeksOut}+ Weeks`;
        summary = `${myTeam} ${position} ${playerName} suffered a ${injuryType} and will be sidelined for at least ${weeksOut} weeks. ${isStarter ? 'This is a significant blow to the team.' : ''}`;
    } else if (severity === 'moderate') {
        headline = `${playerName} Sidelined With ${injuryType}`;
        summary = `${myTeam} will be without ${position} ${playerName} for ${weeksOut} weeks due to a ${injuryType}.`;
    } else {
        headline = `Minor Injury Update: ${playerName}`;
        summary = `${playerName} is dealing with a minor ${injuryType} and is expected to return soon.`;
    }

    addNewsStory(createNewsStory({
        type: 'injury',
        category: 'Injury Report',
        headline,
        summary,
        feed: 'my-team',
        breaking
    }));
}

/**
 * Generate news for recruiting events
 */
function generateRecruitingNews(recruitingEvent) {
    const {
        recruitName,
        position,
        stars,
        eventType, // 'commit', 'visit', 'offer', 'decommit'
        school
    } = recruitingEvent;

    const myTeam = window.GameState?.team?.displayName || 'Your Team';
    let headline = '';
    let summary = '';
    let featured = stars >= 4;

    switch (eventType) {
        case 'commit':
            headline = `${stars}-Star ${position} ${recruitName} Commits to ${myTeam}`;
            summary = `${recruitName}, a ${stars}-star ${position} prospect, has committed to play for ${myTeam}. ${stars >= 4 ? 'This is a major recruiting win for the program.' : ''}`;
            break;
        case 'visit':
            headline = `Top Prospect ${recruitName} Visits ${myTeam}`;
            summary = `${stars}-star ${position} ${recruitName} made an official visit to ${myTeam} this week.`;
            break;
        case 'offer':
            headline = `${myTeam} Extends Offer to ${recruitName}`;
            summary = `The coaching staff has offered ${stars}-star ${position} ${recruitName}.`;
            break;
        case 'decommit':
            headline = `${recruitName} Decommits from ${myTeam}`;
            summary = `${position} prospect ${recruitName} has reopened their recruitment after decommitting from ${myTeam}.`;
            break;
    }

    addNewsStory(createNewsStory({
        type: 'recruiting',
        category: 'Recruiting',
        headline,
        summary,
        feed: 'my-team',
        featured
    }));
}

/**
 * Generate news for player awards
 */
function generateAwardNews(award) {
    const {
        playerName,
        position,
        awardName,
        awardType // 'weekly', 'season', 'career'
    } = award;

    const myTeam = window.GameState?.team?.displayName || 'Your Team';

    addNewsStory(createNewsStory({
        type: 'award',
        category: 'Awards',
        headline: `${playerName} Named ${awardName}`,
        summary: `${myTeam} ${position} ${playerName} has been recognized as ${awardName}.`,
        feed: 'my-team',
        featured: awardType !== 'weekly'
    }));
}

/**
 * Generate random state/national news (for flavor)
 */
function generateRandomNews(feed = 'state') {
    const stateNews = [
        {
            headline: 'Top-Ranked Team Falls in Upset',
            summary: 'The state\'s #1 ranked team suffered a shocking loss to an unranked opponent in a game that has playoff implications.',
            type: 'game',
            category: 'State News'
        },
        {
            headline: 'Record-Breaking Performance Friday Night',
            summary: 'A quarterback threw for 6 touchdowns and over 400 yards, setting a new state record for a single game.',
            type: 'milestone',
            category: 'Records'
        },
        {
            headline: 'Weather Delays Multiple Games',
            summary: 'Severe weather across the region has led to postponements and delays for several high school football games.',
            type: 'general',
            category: 'Weather'
        },
        {
            headline: 'Star Running Back Commits to FBS Program',
            summary: 'One of the state\'s top recruits has made his college decision, committing to a major Division I program.',
            type: 'recruiting',
            category: 'Recruiting'
        }
    ];

    const nationalNews = [
        {
            headline: 'National Player of the Year Watch List Released',
            summary: 'The first edition of the national high school player of the year watch list has been released, featuring the top 50 players in the country.',
            type: 'award',
            category: 'National'
        },
        {
            headline: 'Historic Program Celebrates Championship Anniversary',
            summary: 'A legendary high school football program is celebrating the anniversary of their state championship dynasty.',
            type: 'general',
            category: 'National'
        },
        {
            headline: 'New Playoff Format Announced for Next Season',
            summary: 'High school athletic associations across the country are considering changes to their playoff formats.',
            type: 'general',
            category: 'National'
        },
        {
            headline: 'Transfer Portal Shaking Up Recruiting',
            summary: 'The high school transfer market continues to evolve, with more players changing schools mid-career.',
            type: 'transfer',
            category: 'National'
        }
    ];

    const newsPool = feed === 'national' ? nationalNews : stateNews;
    const randomStory = newsPool[Math.floor(Math.random() * newsPool.length)];

    addNewsStory(createNewsStory({
        ...randomStory,
        feed
    }));
}

// =============================================
// NEWS UI FUNCTIONS
// =============================================

/**
 * Initialize the news system
 */
function initNewsSystem() {
    // Set up tab switching
    document.querySelectorAll('.news-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const feed = tab.dataset.feed;
            switchNewsFeed(feed);
        });
    });

    // Generate some initial news if empty
    if (Object.values(NewsSystem.stories).every(arr => arr.length === 0)) {
        generateInitialNews();
    }

    updateNewsUI();
}

/**
 * Generate initial news stories for a new game
 */
function generateInitialNews() {
    const myTeam = window.GameState?.team?.displayName || 'Your Team';
    const season = window.GameState?.currentSeason || 1;

    // Welcome story
    addNewsStory(createNewsStory({
        type: 'general',
        category: 'Season Preview',
        headline: `${myTeam} Prepares for New Season`,
        summary: `The ${myTeam} is gearing up for the upcoming season with high expectations. Fans are eager to see how the team performs under the leadership of the coaching staff.`,
        feed: 'my-team',
        featured: true
    }));

    // Generate some state and national flavor
    generateRandomNews('state');
    generateRandomNews('state');
    generateRandomNews('national');
    generateRandomNews('national');
}

/**
 * Switch between news feeds
 */
function switchNewsFeed(feed) {
    NewsSystem.activeFeed = feed;

    // Update tab states
    document.querySelectorAll('.news-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.feed === feed);
    });

    // Update feed visibility
    document.querySelectorAll('.news-feed').forEach(feedEl => {
        feedEl.classList.toggle('active', feedEl.dataset.feed === feed);
    });
}

/**
 * Update the news UI with current stories
 */
function updateNewsUI() {
    // Update date display
    const dateEl = document.getElementById('news-date');
    if (dateEl && window.GameState) {
        dateEl.textContent = `Week ${window.GameState.currentWeek || 1} • Season ${window.GameState.currentSeason || 1}`;
    }

    // Update each feed
    Object.keys(NewsSystem.stories).forEach(feed => {
        const listEl = document.getElementById(`news-${feed}`);
        const countEl = document.getElementById(`${feed}-count`);
        const stories = NewsSystem.stories[feed];

        if (countEl) {
            countEl.textContent = `${stories.length} ${stories.length === 1 ? 'story' : 'stories'}`;
        }

        if (listEl) {
            if (stories.length === 0) {
                listEl.innerHTML = `
                    <div class="news-empty">
                        <i class="fas fa-newspaper"></i>
                        <p>No news stories yet</p>
                    </div>
                `;
            } else {
                listEl.innerHTML = stories.map(story => renderNewsStory(story)).join('');
            }
        }
    });
}

/**
 * Render a single news story
 */
function renderNewsStory(story) {
    const typeInfo = NewsSystem.storyTypes[story.type] || NewsSystem.storyTypes.general;
    const timeAgo = getTimeAgo(story.timestamp);

    const badges = [];
    if (story.breaking) badges.push('<span class="news-story-badge breaking">Breaking</span>');
    if (story.featured) badges.push('<span class="news-story-badge featured">Featured</span>');

    return `
        <article class="news-story ${story.featured ? 'featured' : ''} ${story.breaking ? 'breaking' : ''}">
            <div class="news-story-header">
                <div class="news-story-icon ${typeInfo.class}">
                    <i class="fas ${typeInfo.icon}"></i>
                </div>
                <div class="news-story-content">
                    <div class="news-story-meta">
                        ${badges.join('')}
                        <span class="news-story-category">${story.category}</span>
                        <span class="news-story-time">${timeAgo}</span>
                    </div>
                    <h3 class="news-story-headline">${story.headline}</h3>
                    <p class="news-story-summary">${story.summary}</p>
                </div>
            </div>
        </article>
    `;
}

/**
 * Get human-readable time ago string
 */
function getTimeAgo(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return new Date(timestamp).toLocaleDateString();
}

/**
 * Clear all news (for new game)
 */
function clearAllNews() {
    Object.keys(NewsSystem.stories).forEach(feed => {
        NewsSystem.stories[feed] = [];
    });
    updateNewsUI();
}

// =============================================
// INITIALIZE
// =============================================

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Delay initialization to ensure other scripts are loaded
    setTimeout(initNewsSystem, 500);
});

// =============================================
// EXPORTS
// =============================================

window.NewsSystem = NewsSystem;
window.createNewsStory = createNewsStory;
window.addNewsStory = addNewsStory;
window.generateGameNews = generateGameNews;
window.generateInjuryNews = generateInjuryNews;
window.generateRecruitingNews = generateRecruitingNews;
window.generateAwardNews = generateAwardNews;
window.generateRandomNews = generateRandomNews;
window.updateNewsUI = updateNewsUI;
window.switchNewsFeed = switchNewsFeed;
window.clearAllNews = clearAllNews;
window.initNewsSystem = initNewsSystem;
