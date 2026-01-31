// Everwell Church Rhythms - 5 Phase 34-Week Discipleship Program
// "Learn the unforced rhythms of grace." - Matthew 11:28-30 MSG

export const phases = [
  {
    id: 'foundational',
    name: 'Foundational Rhythms',
    weeks: 4,
    color: 'blue',
    description: 'Building the essential practices that form the foundation of your walk with Jesus.',
    icon: 'Foundation'
  },
  {
    id: 'freedom',
    name: 'Freedom Rhythms',
    weeks: 7,
    color: 'purple',
    description: 'Practices that bring freedom and release from the things that hold us back.',
    icon: 'Bird'
  },
  {
    id: 'family',
    name: 'Family Rhythms',
    weeks: 9,
    color: 'rose',
    description: 'Growing in community and healthy relationships with others.',
    icon: 'Users'
  },
  {
    id: 'formational',
    name: 'Formational Rhythms',
    weeks: 5,
    color: 'amber',
    description: 'Ancient practices that form us more deeply into the image of Christ.',
    icon: 'Flame'
  },
  {
    id: 'fruitful',
    name: 'Fruitful Rhythms',
    weeks: 9,
    color: 'emerald',
    description: 'Cultivating the fruit of the Spirit in our daily lives.',
    icon: 'Leaf'
  }
];

export const categories = [
  // FOUNDATIONAL RHYTHMS (4 weeks)
  {
    id: 'prayer',
    name: 'Prayer',
    phase: 'foundational',
    icon: 'Heart',
    color: 'blue',
    description: 'Cultivating an ongoing conversation with God through various forms of prayer.',
    verse: '"Rejoice always, pray continually, give thanks in all circumstances." - 1 Thessalonians 5:16-18'
  },
  {
    id: 'scripture',
    name: 'Scripture',
    phase: 'foundational',
    icon: 'BookOpen',
    color: 'blue',
    description: 'Engaging with God\'s Word to know Him and be transformed by His truth.',
    verse: '"Your word is a lamp for my feet, a light on my path." - Psalm 119:105'
  },
  {
    id: 'fellowship',
    name: 'Fellowship',
    phase: 'foundational',
    icon: 'Users',
    color: 'blue',
    description: 'Living in authentic community with other believers for mutual encouragement.',
    verse: '"And let us consider how we may spur one another on toward love and good deeds." - Hebrews 10:24'
  },
  {
    id: 'worship',
    name: 'Worship',
    phase: 'foundational',
    icon: 'Music',
    color: 'blue',
    description: 'Offering our whole lives as an act of worship and praise to God.',
    verse: '"Worship the Lord with gladness; come before him with joyful songs." - Psalm 100:2'
  },

  // FREEDOM RHYTHMS (7 weeks)
  {
    id: 'silence',
    name: 'Silence',
    phase: 'freedom',
    icon: 'VolumeX',
    color: 'purple',
    description: 'Withdrawing from noise and activity to listen for God\'s voice.',
    verse: '"Be still, and know that I am God." - Psalm 46:10'
  },
  {
    id: 'obedience',
    name: 'Obedience & Submission',
    phase: 'freedom',
    icon: 'CheckCircle',
    color: 'purple',
    description: 'Surrendering our will to God and following His leading.',
    verse: '"If you love me, keep my commands." - John 14:15'
  },
  {
    id: 'gratitude',
    name: 'Gratitude',
    phase: 'freedom',
    icon: 'Sparkles',
    color: 'purple',
    description: 'Cultivating a heart of thanksgiving in all circumstances.',
    verse: '"Give thanks in all circumstances; for this is God\'s will for you." - 1 Thessalonians 5:18'
  },
  {
    id: 'confession',
    name: 'Confession',
    phase: 'freedom',
    icon: 'MessageCircle',
    color: 'purple',
    description: 'Honestly acknowledging our sins and struggles before God and trusted others.',
    verse: '"Confess your sins to each other and pray for each other so that you may be healed." - James 5:16'
  },
  {
    id: 'simplicity',
    name: 'Balance & Simplicity',
    phase: 'freedom',
    icon: 'Scale',
    color: 'purple',
    description: 'Choosing to live with less to have more space for God and what matters most.',
    verse: '"Do not store up for yourselves treasures on earth." - Matthew 6:19'
  },
  {
    id: 'fasting',
    name: 'Fasting',
    phase: 'freedom',
    icon: 'Utensils',
    color: 'purple',
    description: 'Abstaining from food or other things to focus on God and spiritual growth.',
    verse: '"When you fast, put oil on your head and wash your face." - Matthew 6:17'
  },
  {
    id: 'sabbath',
    name: 'Sabbath',
    phase: 'freedom',
    icon: 'Moon',
    color: 'purple',
    description: 'Intentional rest and cessation from work to delight in God and His creation.',
    verse: '"Come to me, all you who are weary and burdened, and I will give you rest." - Matthew 11:28'
  },

  // FAMILY RHYTHMS (9 weeks)
  {
    id: 'forgiveness',
    name: 'Forgiveness',
    phase: 'family',
    icon: 'HeartHandshake',
    color: 'rose',
    description: 'Releasing others from the debts they owe us, as Christ forgave us.',
    verse: '"Forgive as the Lord forgave you." - Colossians 3:13'
  },
  {
    id: 'service',
    name: 'Service',
    phase: 'family',
    icon: 'HandHeart',
    color: 'rose',
    description: 'Using our gifts and time to serve others and meet practical needs.',
    verse: '"Serve one another humbly in love." - Galatians 5:13'
  },
  {
    id: 'intercession',
    name: 'Intercession',
    phase: 'family',
    icon: 'Handshake',
    color: 'rose',
    description: 'Standing in the gap through prayer on behalf of others.',
    verse: '"I urge...that petitions, prayers, intercession...be made for all people." - 1 Timothy 2:1'
  },
  {
    id: 'listening',
    name: 'Listening',
    phase: 'family',
    icon: 'Ear',
    color: 'rose',
    description: 'Being fully present and attentive to others and to God\'s voice.',
    verse: '"Everyone should be quick to listen, slow to speak." - James 1:19'
  },
  {
    id: 'altar',
    name: 'Altar',
    phase: 'family',
    icon: 'Flame',
    color: 'rose',
    description: 'Creating sacred spaces and moments to encounter God as a family.',
    verse: '"As for me and my household, we will serve the Lord." - Joshua 24:15'
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    phase: 'family',
    icon: 'Home',
    color: 'rose',
    description: 'Opening your home and life to welcome others as Christ welcomed you.',
    verse: '"Share with the Lord\'s people who are in need. Practice hospitality." - Romans 12:13'
  },
  {
    id: 'reconciliation',
    name: 'Reconciliation',
    phase: 'family',
    icon: 'Link',
    color: 'rose',
    description: 'Actively pursuing the restoration of broken relationships.',
    verse: '"God...reconciled us to himself through Christ and gave us the ministry of reconciliation." - 2 Corinthians 5:18'
  },
  {
    id: 'generosity',
    name: 'Generosity',
    phase: 'family',
    icon: 'Gift',
    color: 'rose',
    description: 'Freely giving of your time, talents, and treasures to bless others.',
    verse: '"Each of you should give what you have decided in your heart to give." - 2 Corinthians 9:7'
  },
  {
    id: 'honor',
    name: 'Honor & Celebration',
    phase: 'family',
    icon: 'Award',
    color: 'rose',
    description: 'Recognizing the value in others and celebrating God\'s work in their lives.',
    verse: '"Honor one another above yourselves." - Romans 12:10'
  },

  // FORMATIONAL RHYTHMS (5 weeks)
  {
    id: 'lectio',
    name: 'Lectio Divina',
    phase: 'formational',
    icon: 'BookOpen',
    color: 'amber',
    description: 'Sacred reading - slowly reading Scripture to hear God speak personally.',
    verse: '"Open my eyes that I may see wonderful things in your law." - Psalm 119:18'
  },
  {
    id: 'examen',
    name: 'Examen',
    phase: 'formational',
    icon: 'Search',
    color: 'amber',
    description: 'A daily practice of prayerful reflection on where God was present in your day.',
    verse: '"Search me, God, and know my heart; test me and know my anxious thoughts." - Psalm 139:23'
  },
  {
    id: 'solitude',
    name: 'Solitude',
    phase: 'formational',
    icon: 'TreePine',
    color: 'amber',
    description: 'Extended time alone with God to deepen intimacy and hear His voice.',
    verse: '"Very early in the morning, while it was still dark, Jesus...went off to a solitary place." - Mark 1:35'
  },
  {
    id: 'meditation',
    name: 'Meditation & Contemplation',
    phase: 'formational',
    icon: 'Brain',
    color: 'amber',
    description: 'Dwelling deeply on Scripture and God\'s presence with focused attention.',
    verse: '"I meditate on your precepts and consider your ways." - Psalm 119:15'
  },
  {
    id: 'ruleoflife',
    name: 'Rule of Life',
    phase: 'formational',
    icon: 'ListChecks',
    color: 'amber',
    description: 'An intentional plan of spiritual practices that shape your daily rhythms.',
    verse: '"Teach us to number our days, that we may gain a heart of wisdom." - Psalm 90:12'
  },

  // FRUITFUL RHYTHMS (9 weeks) - Fruit of the Spirit
  {
    id: 'love',
    name: 'Love',
    phase: 'fruitful',
    icon: 'Heart',
    color: 'emerald',
    description: 'The unconditional, self-giving love that reflects God\'s heart.',
    verse: '"Love is patient, love is kind...it always protects, always trusts, always hopes." - 1 Corinthians 13:4-7'
  },
  {
    id: 'joy',
    name: 'Joy',
    phase: 'fruitful',
    icon: 'Smile',
    color: 'emerald',
    description: 'Deep gladness rooted in God\'s presence, not circumstances.',
    verse: '"The joy of the Lord is your strength." - Nehemiah 8:10'
  },
  {
    id: 'peace',
    name: 'Peace',
    phase: 'fruitful',
    icon: 'Feather',
    color: 'emerald',
    description: 'The supernatural calm that comes from trusting in God\'s sovereignty.',
    verse: '"The peace of God, which transcends all understanding, will guard your hearts." - Philippians 4:7'
  },
  {
    id: 'patience',
    name: 'Patience',
    phase: 'fruitful',
    icon: 'Clock',
    color: 'emerald',
    description: 'Endurance and long-suffering that trusts in God\'s timing.',
    verse: '"Be completely humble and gentle; be patient, bearing with one another in love." - Ephesians 4:2'
  },
  {
    id: 'kindness',
    name: 'Kindness',
    phase: 'fruitful',
    icon: 'HeartHandshake',
    color: 'emerald',
    description: 'Tender-hearted compassion expressed through our words and actions.',
    verse: '"Be kind and compassionate to one another." - Ephesians 4:32'
  },
  {
    id: 'gentleness',
    name: 'Gentleness',
    phase: 'fruitful',
    icon: 'Feather',
    color: 'emerald',
    description: 'Strength under control, responding with grace instead of harshness.',
    verse: '"Let your gentleness be evident to all." - Philippians 4:5'
  },
  {
    id: 'goodness',
    name: 'Goodness',
    phase: 'fruitful',
    icon: 'Star',
    color: 'emerald',
    description: 'Moral excellence and integrity that reflects God\'s character.',
    verse: '"Let your light shine before others, that they may see your good deeds." - Matthew 5:16'
  },
  {
    id: 'faithfulness',
    name: 'Faithfulness',
    phase: 'fruitful',
    icon: 'Shield',
    color: 'emerald',
    description: 'Unwavering commitment and reliability in our relationship with God and others.',
    verse: '"Be faithful, even to the point of death, and I will give you life as your victor\'s crown." - Revelation 2:10'
  },
  {
    id: 'selfcontrol',
    name: 'Self-Control',
    phase: 'fruitful',
    icon: 'Target',
    color: 'emerald',
    description: 'The discipline to master our desires and impulses through the Spirit\'s power.',
    verse: '"Like a city whose walls are broken through is a person who lacks self-control." - Proverbs 25:28'
  }
];

export const suggestedPractices = {
  // FOUNDATIONAL RHYTHMS
  prayer: [
    { id: 'prayer-1', text: 'Begin each day with 10 minutes of quiet prayer', rhythm: 'daily' },
    { id: 'prayer-2', text: 'Practice the Lord\'s Prayer slowly and reflectively', rhythm: 'daily' },
    { id: 'prayer-3', text: 'Keep a prayer journal to record requests and answers', rhythm: 'daily' },
    { id: 'prayer-4', text: 'Pray with my Rhythms group each week', rhythm: 'weekly' },
    { id: 'prayer-5', text: 'Practice breath prayer throughout the day', rhythm: 'daily' },
    { id: 'prayer-6', text: 'Attend a prayer meeting at Everwell', rhythm: 'weekly' },
    { id: 'prayer-7', text: 'Pray through a Psalm each day', rhythm: 'daily' },
    { id: 'prayer-8', text: 'Take a prayer walk in my neighborhood', rhythm: 'weekly' },
    { id: 'prayer-9', text: 'Participate in a day of prayer and fasting', rhythm: 'monthly' },
  ],
  scripture: [
    { id: 'scripture-1', text: 'Read a chapter of the Bible each morning', rhythm: 'daily' },
    { id: 'scripture-2', text: 'Memorize one verse per week', rhythm: 'weekly' },
    { id: 'scripture-3', text: 'Listen to an audio Bible during commute', rhythm: 'daily' },
    { id: 'scripture-4', text: 'Study a book of the Bible with my Rhythms group', rhythm: 'weekly' },
    { id: 'scripture-5', text: 'Journal about what I\'m learning in Scripture', rhythm: 'daily' },
    { id: 'scripture-6', text: 'Read through the Bible in a year', rhythm: 'daily' },
    { id: 'scripture-7', text: 'Discuss the weekly Scripture with my group', rhythm: 'weekly' },
  ],
  fellowship: [
    { id: 'fellowship-1', text: 'Meet with my Rhythms group weekly', rhythm: 'weekly' },
    { id: 'fellowship-2', text: 'Share highs and lows with trusted friends', rhythm: 'weekly' },
    { id: 'fellowship-3', text: 'Attend Everwell worship gatherings', rhythm: 'weekly' },
    { id: 'fellowship-4', text: 'Have a meal with another believer', rhythm: 'weekly' },
    { id: 'fellowship-5', text: 'Check in with my Rhythms group via text', rhythm: 'daily' },
    { id: 'fellowship-6', text: 'Participate in a church-wide event', rhythm: 'monthly' },
    { id: 'fellowship-7', text: 'Invite someone new to my Rhythms group', rhythm: 'quarterly' },
  ],
  worship: [
    { id: 'worship-1', text: 'Attend Sunday worship at Everwell', rhythm: 'weekly' },
    { id: 'worship-2', text: 'Listen to worship music during my day', rhythm: 'daily' },
    { id: 'worship-3', text: 'Sing songs of praise in personal devotion time', rhythm: 'daily' },
    { id: 'worship-4', text: 'Practice offering my work as worship to God', rhythm: 'daily' },
    { id: 'worship-5', text: 'Join a worship night or special gathering', rhythm: 'monthly' },
    { id: 'worship-6', text: 'Create a worship playlist for the week', rhythm: 'weekly' },
  ],

  // FREEDOM RHYTHMS
  silence: [
    { id: 'silence-1', text: 'Spend 15 minutes in silence before God', rhythm: 'daily' },
    { id: 'silence-2', text: 'Take a solo walk without phone or music', rhythm: 'daily' },
    { id: 'silence-3', text: 'Practice centering prayer', rhythm: 'daily' },
    { id: 'silence-4', text: 'Spend a morning or afternoon in silence', rhythm: 'weekly' },
    { id: 'silence-5', text: 'Turn off all notifications for an hour', rhythm: 'daily' },
    { id: 'silence-6', text: 'Practice a media fast day', rhythm: 'weekly' },
  ],
  obedience: [
    { id: 'obedience-1', text: 'Ask God each morning: "What do you want me to do today?"', rhythm: 'daily' },
    { id: 'obedience-2', text: 'Immediately obey the Holy Spirit\'s promptings', rhythm: 'daily' },
    { id: 'obedience-3', text: 'Surrender one area of control to God', rhythm: 'weekly' },
    { id: 'obedience-4', text: 'Share an area of struggle with my Rhythms group', rhythm: 'weekly' },
    { id: 'obedience-5', text: 'Review areas where I\'ve been resistant to God', rhythm: 'monthly' },
  ],
  gratitude: [
    { id: 'gratitude-1', text: 'Write down 3 things I\'m grateful for', rhythm: 'daily' },
    { id: 'gratitude-2', text: 'Thank God before each meal', rhythm: 'daily' },
    { id: 'gratitude-3', text: 'Send a thank you note to someone', rhythm: 'weekly' },
    { id: 'gratitude-4', text: 'Share gratitude with my Rhythms group', rhythm: 'weekly' },
    { id: 'gratitude-5', text: 'Keep a gratitude journal', rhythm: 'daily' },
    { id: 'gratitude-6', text: 'Thank God even in difficult circumstances', rhythm: 'daily' },
  ],
  confession: [
    { id: 'confession-1', text: 'Examine my heart and confess sin to God daily', rhythm: 'daily' },
    { id: 'confession-2', text: 'Practice confession with my Rhythms group', rhythm: 'weekly' },
    { id: 'confession-3', text: 'Ask for forgiveness when I wrong someone', rhythm: 'daily' },
    { id: 'confession-4', text: 'Meet with a spiritual mentor for accountability', rhythm: 'monthly' },
    { id: 'confession-5', text: 'Use the Examen prayer for daily reflection', rhythm: 'daily' },
  ],
  simplicity: [
    { id: 'simplicity-1', text: 'Declutter one area of my home', rhythm: 'weekly' },
    { id: 'simplicity-2', text: 'Say "no" to protect my priorities', rhythm: 'weekly' },
    { id: 'simplicity-3', text: 'Limit screen time to set hours', rhythm: 'daily' },
    { id: 'simplicity-4', text: 'Review and reduce commitments', rhythm: 'monthly' },
    { id: 'simplicity-5', text: 'Practice contentment - avoid impulse purchases', rhythm: 'daily' },
    { id: 'simplicity-6', text: 'Create margin in my weekly schedule', rhythm: 'weekly' },
  ],
  fasting: [
    { id: 'fasting-1', text: 'Fast from one meal weekly', rhythm: 'weekly' },
    { id: 'fasting-2', text: 'Practice a 24-hour fast', rhythm: 'monthly' },
    { id: 'fasting-3', text: 'Fast from social media for a day', rhythm: 'weekly' },
    { id: 'fasting-4', text: 'Fast from entertainment/TV', rhythm: 'weekly' },
    { id: 'fasting-5', text: 'Participate in Everwell church-wide fast', rhythm: 'quarterly' },
    { id: 'fasting-6', text: 'Fast from complaining for a day', rhythm: 'weekly' },
  ],
  sabbath: [
    { id: 'sabbath-1', text: 'Take a full 24-hour Sabbath rest each week', rhythm: 'weekly' },
    { id: 'sabbath-2', text: 'Put away all screens for Sabbath', rhythm: 'weekly' },
    { id: 'sabbath-3', text: 'Prepare for Sabbath the day before', rhythm: 'weekly' },
    { id: 'sabbath-4', text: 'Sleep 7-8 hours each night', rhythm: 'daily' },
    { id: 'sabbath-5', text: 'Enjoy a leisurely family meal on Sabbath', rhythm: 'weekly' },
    { id: 'sabbath-6', text: 'Spend time in nature on Sabbath', rhythm: 'weekly' },
    { id: 'sabbath-7', text: 'Take a vacation or retreat', rhythm: 'quarterly' },
  ],

  // FAMILY RHYTHMS
  forgiveness: [
    { id: 'forgiveness-1', text: 'Release any unforgiveness before bed', rhythm: 'daily' },
    { id: 'forgiveness-2', text: 'Pray for those who have hurt me', rhythm: 'weekly' },
    { id: 'forgiveness-3', text: 'Ask "Is there anyone I need to forgive?"', rhythm: 'weekly' },
    { id: 'forgiveness-4', text: 'Discuss forgiveness with my Rhythms group', rhythm: 'weekly' },
    { id: 'forgiveness-5', text: 'Write a letter of forgiveness (even if not sent)', rhythm: 'monthly' },
  ],
  service: [
    { id: 'service-1', text: 'Serve on a ministry team at Everwell', rhythm: 'weekly' },
    { id: 'service-2', text: 'Look for one way to serve someone each day', rhythm: 'daily' },
    { id: 'service-3', text: 'Volunteer in the community', rhythm: 'monthly' },
    { id: 'service-4', text: 'Serve my family without being asked', rhythm: 'daily' },
    { id: 'service-5', text: 'Participate in a service project with Everwell', rhythm: 'quarterly' },
  ],
  intercession: [
    { id: 'intercession-1', text: 'Pray for my Rhythms group members daily', rhythm: 'daily' },
    { id: 'intercession-2', text: 'Keep a list of people to pray for', rhythm: 'daily' },
    { id: 'intercession-3', text: 'Pray for Everwell Church and leaders', rhythm: 'weekly' },
    { id: 'intercession-4', text: 'Pray for the lost and unreached', rhythm: 'weekly' },
    { id: 'intercession-5', text: 'Fast and pray for specific needs', rhythm: 'monthly' },
  ],
  listening: [
    { id: 'listening-1', text: 'Practice active listening in conversations', rhythm: 'daily' },
    { id: 'listening-2', text: 'Ask questions before giving advice', rhythm: 'daily' },
    { id: 'listening-3', text: 'Put away phone during conversations', rhythm: 'daily' },
    { id: 'listening-4', text: 'Listen for God\'s voice in Scripture', rhythm: 'daily' },
    { id: 'listening-5', text: 'Ask my Rhythms group: "What is God saying to you?"', rhythm: 'weekly' },
  ],
  altar: [
    { id: 'altar-1', text: 'Create a prayer space in my home', rhythm: 'monthly' },
    { id: 'altar-2', text: 'Lead family devotions', rhythm: 'weekly' },
    { id: 'altar-3', text: 'Pray with my spouse/family daily', rhythm: 'daily' },
    { id: 'altar-4', text: 'Mark spiritual milestones with celebration', rhythm: 'quarterly' },
    { id: 'altar-5', text: 'Share God-stories with my family', rhythm: 'weekly' },
  ],
  hospitality: [
    { id: 'hospitality-1', text: 'Invite someone over for a meal', rhythm: 'weekly' },
    { id: 'hospitality-2', text: 'Greet newcomers at Everwell warmly', rhythm: 'weekly' },
    { id: 'hospitality-3', text: 'Host my Rhythms group', rhythm: 'monthly' },
    { id: 'hospitality-4', text: 'Welcome a stranger or new neighbor', rhythm: 'monthly' },
    { id: 'hospitality-5', text: 'Open my home for a church gathering', rhythm: 'quarterly' },
  ],
  reconciliation: [
    { id: 'reconciliation-1', text: 'Address conflict quickly - don\'t let it fester', rhythm: 'daily' },
    { id: 'reconciliation-2', text: 'Ask "Is there anything between us?"', rhythm: 'weekly' },
    { id: 'reconciliation-3', text: 'Seek restoration in broken relationships', rhythm: 'monthly' },
    { id: 'reconciliation-4', text: 'Practice peacemaking in my community', rhythm: 'weekly' },
    { id: 'reconciliation-5', text: 'Discuss reconciliation with my Rhythms group', rhythm: 'weekly' },
  ],
  generosity: [
    { id: 'generosity-1', text: 'Tithe 10% of income to Everwell', rhythm: 'weekly' },
    { id: 'generosity-2', text: 'Give to someone in need spontaneously', rhythm: 'weekly' },
    { id: 'generosity-3', text: 'Donate items I no longer need', rhythm: 'monthly' },
    { id: 'generosity-4', text: 'Leave generous tips as a blessing', rhythm: 'weekly' },
    { id: 'generosity-5', text: 'Give above tithe to special offerings', rhythm: 'quarterly' },
    { id: 'generosity-6', text: 'Share my talents freely with others', rhythm: 'weekly' },
  ],
  honor: [
    { id: 'honor-1', text: 'Speak words of encouragement daily', rhythm: 'daily' },
    { id: 'honor-2', text: 'Celebrate others\' wins in my Rhythms group', rhythm: 'weekly' },
    { id: 'honor-3', text: 'Write a note of appreciation to someone', rhythm: 'weekly' },
    { id: 'honor-4', text: 'Publicly honor someone who has impacted me', rhythm: 'monthly' },
    { id: 'honor-5', text: 'Celebrate spiritual birthdays and milestones', rhythm: 'quarterly' },
  ],

  // FORMATIONAL RHYTHMS
  lectio: [
    { id: 'lectio-1', text: 'Practice Lectio Divina with a passage', rhythm: 'daily' },
    { id: 'lectio-2', text: 'Read Scripture slowly, listening for God', rhythm: 'daily' },
    { id: 'lectio-3', text: 'Journal what God speaks through His Word', rhythm: 'daily' },
    { id: 'lectio-4', text: 'Share Lectio Divina insights with my group', rhythm: 'weekly' },
    { id: 'lectio-5', text: 'Practice Lectio Divina together as a group', rhythm: 'weekly' },
  ],
  examen: [
    { id: 'examen-1', text: 'Practice the Daily Examen before bed', rhythm: 'daily' },
    { id: 'examen-2', text: 'Ask: Where did I see God today?', rhythm: 'daily' },
    { id: 'examen-3', text: 'Reflect on consolations and desolations', rhythm: 'daily' },
    { id: 'examen-4', text: 'Share Examen reflections with my group', rhythm: 'weekly' },
    { id: 'examen-5', text: 'Do a weekly review of God\'s activity', rhythm: 'weekly' },
  ],
  solitude: [
    { id: 'solitude-1', text: 'Spend 20 minutes alone with God', rhythm: 'daily' },
    { id: 'solitude-2', text: 'Take a half-day retreat of solitude', rhythm: 'monthly' },
    { id: 'solitude-3', text: 'Find a "thin place" for regular solitude', rhythm: 'weekly' },
    { id: 'solitude-4', text: 'Attend a silent retreat', rhythm: 'quarterly' },
    { id: 'solitude-5', text: 'Wake up early for quiet time with God', rhythm: 'daily' },
  ],
  meditation: [
    { id: 'meditation-1', text: 'Meditate on one verse throughout the day', rhythm: 'daily' },
    { id: 'meditation-2', text: 'Practice contemplative prayer', rhythm: 'daily' },
    { id: 'meditation-3', text: 'Dwell on God\'s attributes', rhythm: 'weekly' },
    { id: 'meditation-4', text: 'Use a breath prayer for meditation', rhythm: 'daily' },
    { id: 'meditation-5', text: 'Practice imaginative prayer with Scripture', rhythm: 'weekly' },
  ],
  ruleoflife: [
    { id: 'ruleoflife-1', text: 'Follow my Rule of Life practices', rhythm: 'daily' },
    { id: 'ruleoflife-2', text: 'Review my Rule of Life with my group', rhythm: 'monthly' },
    { id: 'ruleoflife-3', text: 'Adjust my Rule based on what\'s working', rhythm: 'quarterly' },
    { id: 'ruleoflife-4', text: 'Share my Rule of Life with an accountability partner', rhythm: 'monthly' },
    { id: 'ruleoflife-5', text: 'Create annual spiritual goals', rhythm: 'quarterly' },
  ],

  // FRUITFUL RHYTHMS (Fruit of the Spirit)
  love: [
    { id: 'love-1', text: 'Show love to someone difficult to love', rhythm: 'weekly' },
    { id: 'love-2', text: 'Express love to family members verbally', rhythm: 'daily' },
    { id: 'love-3', text: 'Do an act of love without expecting return', rhythm: 'daily' },
    { id: 'love-4', text: 'Pray for capacity to love like Jesus', rhythm: 'daily' },
    { id: 'love-5', text: 'Study 1 Corinthians 13 and apply it', rhythm: 'weekly' },
  ],
  joy: [
    { id: 'joy-1', text: 'Choose joy regardless of circumstances', rhythm: 'daily' },
    { id: 'joy-2', text: 'List things that bring godly joy', rhythm: 'weekly' },
    { id: 'joy-3', text: 'Celebrate God\'s goodness with others', rhythm: 'weekly' },
    { id: 'joy-4', text: 'Practice rejoicing in trials', rhythm: 'daily' },
    { id: 'joy-5', text: 'Share stories of joy with my Rhythms group', rhythm: 'weekly' },
  ],
  peace: [
    { id: 'peace-1', text: 'Practice Philippians 4:6-7 when anxious', rhythm: 'daily' },
    { id: 'peace-2', text: 'Be a peacemaker in conflicts', rhythm: 'daily' },
    { id: 'peace-3', text: 'Release worries to God in prayer', rhythm: 'daily' },
    { id: 'peace-4', text: 'Create peaceful environments at home/work', rhythm: 'weekly' },
    { id: 'peace-5', text: 'Memorize verses about God\'s peace', rhythm: 'weekly' },
  ],
  patience: [
    { id: 'patience-1', text: 'Practice patience in frustrating moments', rhythm: 'daily' },
    { id: 'patience-2', text: 'Wait on God\'s timing without rushing', rhythm: 'daily' },
    { id: 'patience-3', text: 'Be patient with others\' growth', rhythm: 'daily' },
    { id: 'patience-4', text: 'Pray for patience with specific people', rhythm: 'weekly' },
    { id: 'patience-5', text: 'Reflect on areas where I\'m impatient', rhythm: 'weekly' },
  ],
  kindness: [
    { id: 'kindness-1', text: 'Do one random act of kindness', rhythm: 'daily' },
    { id: 'kindness-2', text: 'Speak kind words to everyone I meet', rhythm: 'daily' },
    { id: 'kindness-3', text: 'Look for ways to show kindness at work', rhythm: 'daily' },
    { id: 'kindness-4', text: 'Extend kindness to someone I disagree with', rhythm: 'weekly' },
    { id: 'kindness-5', text: 'Plan a kindness surprise for someone', rhythm: 'monthly' },
  ],
  gentleness: [
    { id: 'gentleness-1', text: 'Respond gently instead of reacting harshly', rhythm: 'daily' },
    { id: 'gentleness-2', text: 'Speak with a gentle tone', rhythm: 'daily' },
    { id: 'gentleness-3', text: 'Handle others\' mistakes with grace', rhythm: 'daily' },
    { id: 'gentleness-4', text: 'Practice gentle correction when needed', rhythm: 'weekly' },
    { id: 'gentleness-5', text: 'Be gentle with myself in failures', rhythm: 'daily' },
  ],
  goodness: [
    { id: 'goodness-1', text: 'Choose to do good even when unseen', rhythm: 'daily' },
    { id: 'goodness-2', text: 'Ask: How can I do good today?', rhythm: 'daily' },
    { id: 'goodness-3', text: 'Stand for what is right and good', rhythm: 'daily' },
    { id: 'goodness-4', text: 'Let my good deeds point others to God', rhythm: 'daily' },
    { id: 'goodness-5', text: 'Review my actions for moral integrity', rhythm: 'weekly' },
  ],
  faithfulness: [
    { id: 'faithfulness-1', text: 'Keep my commitments and promises', rhythm: 'daily' },
    { id: 'faithfulness-2', text: 'Be reliable in small things', rhythm: 'daily' },
    { id: 'faithfulness-3', text: 'Show up consistently for my Rhythms group', rhythm: 'weekly' },
    { id: 'faithfulness-4', text: 'Stay faithful in spiritual disciplines', rhythm: 'daily' },
    { id: 'faithfulness-5', text: 'Persevere through difficult seasons', rhythm: 'daily' },
  ],
  selfcontrol: [
    { id: 'selfcontrol-1', text: 'Practice delayed gratification', rhythm: 'daily' },
    { id: 'selfcontrol-2', text: 'Set boundaries with technology', rhythm: 'daily' },
    { id: 'selfcontrol-3', text: 'Control my tongue and reactions', rhythm: 'daily' },
    { id: 'selfcontrol-4', text: 'Exercise physical discipline (food, sleep, exercise)', rhythm: 'daily' },
    { id: 'selfcontrol-5', text: 'Identify and resist temptation triggers', rhythm: 'weekly' },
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

// Everwell Church Rhythms Group Structure
export const groupStructure = {
  checkIn: {
    title: 'Check in and Pray',
    duration: '10 mins',
    description: 'Pray as you start, invite the Holy Spirit to guide your time together.',
    prompts: [
      'How has your past week been – highs and lows?',
      'Where have you seen God at work - stories?'
    ]
  },
  talk: {
    title: 'Talk',
    duration: '35 mins',
    description: 'Work through the questions provided in each section.',
    prompts: [
      'Don\'t feel you have to cover every question, linger on the ones that the Holy Spirit highlights.',
      'Be as honest and as open as you can.'
    ]
  },
  pray: {
    title: 'Pray',
    duration: '15 mins',
    description: 'Finish your time together by praying for each other.',
    prompts: [
      'Surrender any areas you feel led to.',
      'Invite God to speak.',
      'Share with each other what you think God might be saying.',
      'Plan a time for your next meeting.'
    ]
  }
};
