/* Edit the story here, or use the on-screen editor in storyboard.html.
   This file and story-player.js are bundled into app.js by rebuild_frontend.py. */
window.BEYOU_STORY_DEFAULTS = {
  version: 8,
  names: {maja: 'Maja', other: 'Alex'},
  colors: {paper: '#fbf7ef', ink: '#203b43', maja: '#E32F35', other: '#146FCB', cloud: '#fffdf8', spark: '#F8C822'},
  speed: 1,
  overview: {
    title: 'Let us get to know the real you.',
    copy: 'A little like Love Is Blind. Your Twin gets to know who you really are and what draws you in, then explores possible connections for you. You choose who you want to meet.',
    steps: ['Talk to your Twin', 'Explore connections', 'Swipe the vibe', 'Chat and meet'],
    icons: ['✦', '♡', '◈', '✧'],
    descriptions: [
      'Tell your Twin who you really are, what you like and what matters to you.',
      'Your Twin explores compatibility and mutual attraction on virtual dates for you, looking at the different possibilities.',
      'When we find a possible connection, we give it a vibe profile made of human art, photography and music. Now it’s for you to feel the vibe.',
      'Choose each other, start talking and make a plan.'
    ],
    start: 'See example', skip: 'Skip to my Twin'
  },
  principles: {
    title: 'What we believe in',
    items: [
      {title: 'Human connection comes first.', text: 'AI helps you find possibilities. You choose the connection.'},
      {title: 'Real human made art', text: 'Works shaped by intentionality and deep creative expression, shared to help people connect.'},
      {title: 'Your data. Your rights.', text: 'Clear choices about what you share and control over your information.'}
    ],
    accept: 'Sounds good. Show me',
    dismiss: 'Close'
  },
  scenes: [
    {title: 'Maja meets her Twin', label: 'Meet your Twin', duration: 18,
      bubbles: ['I get quiet when I really like someone.', 'I’ll remember that. What makes you feel like yourself?', 'I like silly jokes and unplanned walks. Loud bars aren’t for me.', 'What kind of person do you feel at ease with?', 'Someone kind who doesn’t mind a bit of quiet.', 'You can be yourself here. I’ll look for someone who gets you.'],
      caption: ''},
    {title: 'What catches Maja’s eye', label: 'Attraction', duration: 7,
      bubbles: ['A big smile usually gets me.', 'Want to try a few examples?', 'Your photo stays between Twins during virtual dates, so they can assess attraction.'],
      caption: ''},
    {title: 'Your Twin goes on virtual dates.', label: 'Virtual dates', duration: 8,
      bubbles: ['Not quite a fit.', 'They want different things.', 'They’d like to meet.'],
      caption: ''},
    {title: 'Three connections to explore', label: 'Swipe the vibe', duration: 7,
      bubbles: ['What do you want the vibe to be like?', 'That feels like my kind of evening.', 'You choose who you want to meet.'],
      caption: ''},
    {title: 'Maja and Alex make a plan', label: 'Chat and meet', duration: 7,
      bubbles: ['Italian and a walk?', 'Yes. Somewhere we can actually hear each other?', 'Table for two at 19:00?', 'Yes, please!'],
      caption: ''},
    {title: 'Be Safe', label: 'Be Safe', duration: 10,
      bubbles: ['Can I add Sara as my trusted contact?', 'Yes. Invite her and choose what she can see.', 'Share my date plan. Can she check in at 23:00?', 'Yes. You can check in with each other or ask for help here.'],
      caption: ''}
  ]
};
