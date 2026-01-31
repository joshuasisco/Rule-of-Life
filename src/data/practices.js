export const categories = [
  {
    id: 'prayer',
    name: 'Prayer',
    icon: 'Heart',
    color: 'rose',
    description: 'Cultivating an ongoing conversation with God through various forms of prayer.',
    verse: '"Rejoice always, pray continually, give thanks in all circumstances." - 1 Thessalonians 5:16-18'
  },
  {
    id: 'scripture',
    name: 'Scripture',
    icon: 'BookOpen',
    color: 'amber',
    description: 'Engaging with God\'s Word to know Him and be transformed by His truth.',
    verse: '"Your word is a lamp for my feet, a light on my path." - Psalm 119:105'
  },
  {
    id: 'sabbath',
    name: 'Sabbath & Rest',
    icon: 'Moon',
    color: 'indigo',
    description: 'Intentional rest and cessation from work to delight in God and His creation.',
    verse: '"Come to me, all you who are weary and burdened, and I will give you rest." - Matthew 11:28'
  },
  {
    id: 'solitude',
    name: 'Solitude & Silence',
    icon: 'TreePine',
    color: 'emerald',
    description: 'Withdrawing from noise and activity to be alone with God.',
    verse: '"Be still, and know that I am God." - Psalm 46:10'
  },
  {
    id: 'fasting',
    name: 'Fasting',
    icon: 'Utensils',
    color: 'orange',
    description: 'Abstaining from food or other things to focus on God and spiritual growth.',
    verse: '"When you fast, put oil on your head and wash your face." - Matthew 6:17'
  },
  {
    id: 'community',
    name: 'Community',
    icon: 'Users',
    color: 'blue',
    description: 'Living in authentic relationship with other believers for mutual growth.',
    verse: '"And let us consider how we may spur one another on toward love and good deeds." - Hebrews 10:24'
  },
  {
    id: 'generosity',
    name: 'Generosity',
    icon: 'Gift',
    color: 'teal',
    description: 'Freely giving of your time, talents, and treasures to bless others.',
    verse: '"Each of you should give what you have decided in your heart to give." - 2 Corinthians 9:7'
  },
  {
    id: 'simplicity',
    name: 'Simplicity',
    icon: 'Minimize2',
    color: 'slate',
    description: 'Choosing to live with less to have more space for God and others.',
    verse: '"Do not store up for yourselves treasures on earth." - Matthew 6:19'
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    icon: 'Home',
    color: 'warmth',
    description: 'Opening your home and life to welcome others as Christ welcomed you.',
    verse: '"Share with the Lord\'s people who are in need. Practice hospitality." - Romans 12:13'
  }
];

export const suggestedPractices = {
  prayer: [
    { id: 'prayer-1', text: 'Begin each day with 10 minutes of quiet prayer', rhythm: 'daily' },
    { id: 'prayer-2', text: 'Practice the Lord\'s Prayer slowly and reflectively', rhythm: 'daily' },
    { id: 'prayer-3', text: 'Keep a prayer journal to record requests and answers', rhythm: 'daily' },
    { id: 'prayer-4', text: 'Pray with my spouse/family before bed', rhythm: 'daily' },
    { id: 'prayer-5', text: 'Practice breath prayer throughout the day', rhythm: 'daily' },
    { id: 'prayer-6', text: 'Attend a prayer meeting or prayer group', rhythm: 'weekly' },
    { id: 'prayer-7', text: 'Pray through the Psalms systematically', rhythm: 'weekly' },
    { id: 'prayer-8', text: 'Practice extended prayer (30+ minutes)', rhythm: 'weekly' },
    { id: 'prayer-9', text: 'Go on a prayer walk in my neighborhood', rhythm: 'weekly' },
    { id: 'prayer-10', text: 'Participate in a day of prayer and fasting', rhythm: 'monthly' },
    { id: 'prayer-11', text: 'Pray for missionaries and global church', rhythm: 'monthly' },
    { id: 'prayer-12', text: 'Attend a prayer retreat', rhythm: 'quarterly' },
  ],
  scripture: [
    { id: 'scripture-1', text: 'Read a chapter of the Bible each morning', rhythm: 'daily' },
    { id: 'scripture-2', text: 'Memorize one verse per week', rhythm: 'weekly' },
    { id: 'scripture-3', text: 'Practice Lectio Divina with a passage', rhythm: 'daily' },
    { id: 'scripture-4', text: 'Listen to an audio Bible during commute', rhythm: 'daily' },
    { id: 'scripture-5', text: 'Study a book of the Bible in depth', rhythm: 'weekly' },
    { id: 'scripture-6', text: 'Join a Bible study group', rhythm: 'weekly' },
    { id: 'scripture-7', text: 'Read through the Bible in a year', rhythm: 'daily' },
    { id: 'scripture-8', text: 'Journal about what I\'m learning in Scripture', rhythm: 'daily' },
    { id: 'scripture-9', text: 'Read a Christian book that explores Scripture', rhythm: 'monthly' },
    { id: 'scripture-10', text: 'Attend a Bible teaching conference', rhythm: 'quarterly' },
  ],
  sabbath: [
    { id: 'sabbath-1', text: 'Take a full 24-hour Sabbath rest each week', rhythm: 'weekly' },
    { id: 'sabbath-2', text: 'Put away all screens for Sabbath', rhythm: 'weekly' },
    { id: 'sabbath-3', text: 'Prepare for Sabbath the day before', rhythm: 'weekly' },
    { id: 'sabbath-4', text: 'Sleep 7-8 hours each night', rhythm: 'daily' },
    { id: 'sabbath-5', text: 'Take a 10-minute rest break during work', rhythm: 'daily' },
    { id: 'sabbath-6', text: 'Enjoy a leisurely family meal on Sabbath', rhythm: 'weekly' },
    { id: 'sabbath-7', text: 'Spend time in nature on Sabbath', rhythm: 'weekly' },
    { id: 'sabbath-8', text: 'Take a vacation or retreat', rhythm: 'quarterly' },
    { id: 'sabbath-9', text: 'Practice "holy leisure" - activities that restore my soul', rhythm: 'weekly' },
    { id: 'sabbath-10', text: 'Reflect and review the week on Sabbath', rhythm: 'weekly' },
  ],
  solitude: [
    { id: 'solitude-1', text: 'Spend 15 minutes in silence before God', rhythm: 'daily' },
    { id: 'solitude-2', text: 'Take a solo walk without phone or music', rhythm: 'daily' },
    { id: 'solitude-3', text: 'Practice centering prayer', rhythm: 'daily' },
    { id: 'solitude-4', text: 'Spend a morning or afternoon alone with God', rhythm: 'weekly' },
    { id: 'solitude-5', text: 'Go on a personal retreat day', rhythm: 'monthly' },
    { id: 'solitude-6', text: 'Practice the "daily office" (fixed-hour prayer)', rhythm: 'daily' },
    { id: 'solitude-7', text: 'Wake up 30 minutes early for quiet time', rhythm: 'daily' },
    { id: 'solitude-8', text: 'Find a "thin place" for regular solitude', rhythm: 'weekly' },
    { id: 'solitude-9', text: 'Practice a media fast', rhythm: 'weekly' },
    { id: 'solitude-10', text: 'Attend a silent retreat', rhythm: 'quarterly' },
  ],
  fasting: [
    { id: 'fasting-1', text: 'Fast from one meal weekly', rhythm: 'weekly' },
    { id: 'fasting-2', text: 'Practice a 24-hour fast', rhythm: 'monthly' },
    { id: 'fasting-3', text: 'Fast from social media for a day', rhythm: 'weekly' },
    { id: 'fasting-4', text: 'Fast from entertainment/TV for a week', rhythm: 'monthly' },
    { id: 'fasting-5', text: 'Practice intermittent fasting as spiritual discipline', rhythm: 'daily' },
    { id: 'fasting-6', text: 'Fast from complaining for a day', rhythm: 'weekly' },
    { id: 'fasting-7', text: 'Participate in church-wide fast', rhythm: 'quarterly' },
    { id: 'fasting-8', text: 'Fast from purchasing non-essentials', rhythm: 'monthly' },
    { id: 'fasting-9', text: 'Do a Daniel fast (vegetables and water only)', rhythm: 'quarterly' },
    { id: 'fasting-10', text: 'Fast from news and media', rhythm: 'weekly' },
  ],
  community: [
    { id: 'community-1', text: 'Attend worship service each week', rhythm: 'weekly' },
    { id: 'community-2', text: 'Participate in a small group or life group', rhythm: 'weekly' },
    { id: 'community-3', text: 'Have a meal with another believer', rhythm: 'weekly' },
    { id: 'community-4', text: 'Call or text to encourage someone', rhythm: 'daily' },
    { id: 'community-5', text: 'Serve on a ministry team at church', rhythm: 'weekly' },
    { id: 'community-6', text: 'Meet with an accountability partner', rhythm: 'weekly' },
    { id: 'community-7', text: 'Practice confession with a trusted friend', rhythm: 'monthly' },
    { id: 'community-8', text: 'Invite someone new to church or small group', rhythm: 'monthly' },
    { id: 'community-9', text: 'Participate in a church-wide event', rhythm: 'monthly' },
    { id: 'community-10', text: 'Go on a mission trip or service project', rhythm: 'quarterly' },
  ],
  generosity: [
    { id: 'generosity-1', text: 'Tithe 10% of income to the church', rhythm: 'weekly' },
    { id: 'generosity-2', text: 'Give to someone in need spontaneously', rhythm: 'weekly' },
    { id: 'generosity-3', text: 'Volunteer time to serve others', rhythm: 'weekly' },
    { id: 'generosity-4', text: 'Support a child through a sponsorship program', rhythm: 'monthly' },
    { id: 'generosity-5', text: 'Give an encouraging word to someone each day', rhythm: 'daily' },
    { id: 'generosity-6', text: 'Donate items I no longer need', rhythm: 'monthly' },
    { id: 'generosity-7', text: 'Give above and beyond tithe to special offerings', rhythm: 'quarterly' },
    { id: 'generosity-8', text: 'Leave generous tips as an act of blessing', rhythm: 'weekly' },
    { id: 'generosity-9', text: 'Share my talents freely with others', rhythm: 'weekly' },
    { id: 'generosity-10', text: 'Create a giving plan for the year', rhythm: 'quarterly' },
  ],
  simplicity: [
    { id: 'simplicity-1', text: 'Declutter one area of my home', rhythm: 'weekly' },
    { id: 'simplicity-2', text: 'Practice "one in, one out" with possessions', rhythm: 'daily' },
    { id: 'simplicity-3', text: 'Limit screen time to set hours', rhythm: 'daily' },
    { id: 'simplicity-4', text: 'Say "no" to protect my priorities', rhythm: 'weekly' },
    { id: 'simplicity-5', text: 'Review and reduce subscriptions/commitments', rhythm: 'monthly' },
    { id: 'simplicity-6', text: 'Practice contentment - avoid impulse purchases', rhythm: 'daily' },
    { id: 'simplicity-7', text: 'Create margin in my schedule', rhythm: 'weekly' },
    { id: 'simplicity-8', text: 'Eat simple meals', rhythm: 'weekly' },
    { id: 'simplicity-9', text: 'Review finances and simplify budget', rhythm: 'monthly' },
    { id: 'simplicity-10', text: 'Do a major declutter of home', rhythm: 'quarterly' },
  ],
  hospitality: [
    { id: 'hospitality-1', text: 'Invite someone over for a meal', rhythm: 'weekly' },
    { id: 'hospitality-2', text: 'Greet newcomers at church warmly', rhythm: 'weekly' },
    { id: 'hospitality-3', text: 'Host a small group or gathering', rhythm: 'monthly' },
    { id: 'hospitality-4', text: 'Bring a meal to someone in need', rhythm: 'monthly' },
    { id: 'hospitality-5', text: 'Learn and remember people\'s names', rhythm: 'daily' },
    { id: 'hospitality-6', text: 'Keep my home ready for unexpected guests', rhythm: 'weekly' },
    { id: 'hospitality-7', text: 'Host a neighborhood gathering', rhythm: 'quarterly' },
    { id: 'hospitality-8', text: 'Welcome a stranger or new neighbor', rhythm: 'monthly' },
    { id: 'hospitality-9', text: 'Practice the ministry of presence - really listening', rhythm: 'daily' },
    { id: 'hospitality-10', text: 'Open my home for a church event', rhythm: 'quarterly' },
  ],
};

export const rhythmLabels = {
  daily: 'Daily',
  weekly: 'Weekly',
  monthly: 'Monthly',
  quarterly: 'Quarterly'
};

export const rhythmDescriptions = {
  daily: 'Practices I will do every day to stay connected to God',
  weekly: 'Practices I will engage in each week to deepen my faith',
  monthly: 'Practices I will prioritize once a month for spiritual growth',
  quarterly: 'Seasonal practices to refresh and recalibrate my spiritual life'
};
