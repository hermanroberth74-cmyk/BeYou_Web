/* Edit the story here, or use the on-screen editor in storyboard.html.
   This file and story-player.js are bundled into app.js by rebuild_frontend.py. */
window.BEYOU_STORY_DEFAULTS = {
  version: 6,
  names: {maja: 'Maja', other: 'Alex'},
  colors: {paper: '#fbf7ef', ink: '#203b43', maja: '#E32F35', other: '#146FCB', cloud: '#fffdf8', spark: '#F8C822'},
  speed: 1,
  overview: {
    title: 'Connection first. Photos later.',
    copy: 'A little like Love Is Blind. Your Twin looks for people you’re likely to find attractive and enjoy spending time with.',
    steps: ['Meet your Twin', 'Explore connections', 'Swipe the vibe', 'Chat and meet'],
    icons: ['✦', '♡', '◈', '✧'],
    descriptions: [
      'Your Twin is an AI you can talk to. Share as much or as little as you like, in your own words.',
      'Your Twin meets other Twins on virtual dates. They consider both people’s preferences and how they might get along.',
      'When two Twins click, photographs, paintings and music capture the feeling of a possible connection. Would you meet?',
      'Match, chat, plan a date and share photos when you’re ready.'
    ],
    start: 'See example', skip: 'Skip to my Twin'
  },
  principles: {
    title: 'What we believe in',
    subtitle: 'A few things at the heart of Be-You.',
    items: [
      {title: 'Human connection comes first.', text: 'AI helps you find possibilities. You choose the connection.'},
      {title: 'Real art. Made by people.', text: 'Human photographs, paintings and music help express a vibe.'},
      {title: 'Your data. Your rights.', text: 'Clear choices about what you share and control over your information.'},
      {title: 'Connection before the reveal.', text: 'Twins consider attraction. People start with the vibe.'}
    ],
    closing: 'A little like Love Is Blind. With a Twin on your side.',
    accept: 'Sounds good. Show me',
    dismiss: 'Close'
  },
  scenes: [
    {title: 'Maja meets her Twin', label: 'Meet your Twin', duration: 18,
      bubbles: ['I get quiet when I really like someone.', 'I’ll remember that. Quiet doesn’t mean uninterested.', 'I want to be quiet or silly without feeling judged.', 'You can be yourself here. I’ll look for someone who gets you.', 'I love long walks and getting to know someone slowly.', 'What makes a walk feel like a good date for you?'],
      caption: ''},
    {title: 'What catches Maja’s eye', label: 'Attraction', duration: 7,
      bubbles: ['A big smile usually gets me.', 'Want to try a few examples?', 'Your photo stays between Twins during virtual dates, so they can assess attraction.'],
      caption: ''},
    {title: 'Your Twin goes on virtual dates.', label: 'Virtual dates', duration: 8,
      bubbles: ['Not quite a fit.', 'They want different things.', 'They’d like to meet.'],
      caption: ''},
    {title: 'Three connections to explore', label: 'Swipe the vibe', duration: 7,
      bubbles: ['Which one feels like you?', 'That feels like my kind of evening.', 'You choose who you want to meet.'],
      caption: ''},
    {title: 'Maja and Alex make a plan', label: 'Chat and meet', duration: 7,
      bubbles: ['Italian and a walk?', 'Yes. Somewhere we can actually hear each other?', 'Table for two at 19:00?', 'Yes, please!'],
      caption: ''},
    {title: 'Be Safe', label: 'Be Safe', duration: 10,
      bubbles: ['Can I add Sara as my trusted contact?', 'Yes. Invite her and choose what she can see.', 'Share my date plan. Can she check in at 23:00?', 'Yes. You can check in with each other or ask for help here.'],
      caption: ''}
  ]
};
