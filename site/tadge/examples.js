// Public, scripted examples. Only display the text for the selected path.
const examples = {
  printer: {
    start: {
      question: 'Everyone else can print at the front desk. Why can’t I?',
      reply: 'Your team’s guide says this printer uses the staff Wi-Fi. Which network are you on?',
      options: [['Guest Wi-Fi', 'guest'], ['Staff Wi-Fi', 'queue']]
    },
    guest: {
      reply: 'Guest Wi-Fi can block the printer. Switching to staff Wi-Fi has helped coworkers here. If you’re authorized, try that before sending another copy. Did the original print?',
      options: [['Yes, it printed!', 'printed'], ['It’s still waiting', 'queue']]
    },
    queue: {
      reply: 'Look at the print queue on your PC. Leave everyone’s jobs in place. What does it say next to your document?',
      options: [['Paused', 'paused'], ['Offline', 'offline']]
    },
    paused: {
      reply: 'If only your document is paused, select it and choose Resume. Did it print?',
      options: [['Yes, it printed!', 'printed'], ['Still stuck', 'support']]
    },
    printed: { reply: 'Great, your document printed. You’re all set.' },
    offline: {
      draft: 'The front desk printer shows Offline on my PC. Coworkers can print. I checked the network and my print queue. Could you help reconnect this PC?'
    },
    support: {
      draft: 'Other people can print, but my document is stuck in the queue. I checked the network and found my job paused. Could you help me get it printing again?'
    }
  },
  slow: {
    start: {
      question: 'My PC slows down when I open the volunteer schedule.',
      reply: 'We can check memory use and free storage in PC Health. You choose what to share. Want to see sample results or keep going in chat?',
      options: [['Show sample results', 'results'], ['Skip the check', 'manual']]
    },
    results: {
      reply: 'Sample results show 92% of memory in use and 80 GB of storage free. Which results would you like to use in this example?',
      options: [['Use memory only', 'memory'], ['Use both', 'both'], ['Neither', 'manual']]
    },
    memory: {
      reply: 'Memory is nearly full. Save your work and close one unused app. Does the schedule respond faster?',
      options: [['Yes, it’s faster', 'fast'], ['Still slow', 'memoryDraft']]
    },
    both: {
      reply: 'Storage has room, but memory is nearly full. Save your work and close one unused app. Does the schedule respond faster?',
      options: [['Yes, it’s faster', 'fast'], ['Still slow', 'bothDraft']]
    },
    manual: {
      reply: 'We’ll skip PC Health. Does the whole computer slow down or just the schedule?',
      options: [['Just the schedule', 'schedule'], ['The whole PC', 'computer']]
    },
    schedule: {
      reply: 'Leave the schedule unchanged. Open a blank document in the same app. Is that slow too?',
      options: [['The blank one is fast', 'fileDraft'], ['Both are slow', 'appDraft']]
    },
    computer: {
      reply: 'Save your work and close an unused app. Does that make the PC faster?',
      options: [['Yes, it’s faster', 'fast'], ['Still slow', 'pcDraft']]
    },
    fast: {reply: 'Glad it’s faster. You can get back to the schedule.'},
    memoryDraft: {draft: 'My PC still slows down when I open the volunteer schedule. Memory use was 92%. Closing an unused app didn’t help. Could you check what’s using memory?'},
    bothDraft: {draft: 'My PC still slows down when I open the volunteer schedule. Memory use was 92% with 80 GB of storage free. Closing an unused app didn’t help. Could you check what’s using memory?'},
    pcDraft: {draft: 'My whole PC slows down when I open the volunteer schedule. Closing an unused app didn’t help. Could you investigate?'},
    fileDraft: {draft: 'The volunteer schedule opens slowly, but a blank document in the same app responds normally. Could you help with the schedule?'},
    appDraft: {draft: 'The volunteer schedule is slow. I tried a blank document in the same app and that was slow too. Could you help with this app?'}
  },
  email: {
    start: {
      question: 'I can’t see today’s messages in Outlook.',
      reply: 'Look above your inbox. Is a search or filter hiding some messages?',
      options: [['A filter is on', 'filter'], ['No filter or search', 'compare']]
    },
    filter: {
      reply: 'Switch the inbox filter to All. This changes the view and keeps your messages. Can you see today’s mail?',
      options: [['Yes, it’s back!', 'back'], ['Still missing', 'compare']]
    },
    compare: {
      reply: 'Check your usual Outlook inbox in a browser. Are today’s messages there?',
      options: [['Yes, only there', 'desktop'], ['Missing there too', 'shared']]
    },
    desktop: {
      reply: 'You can use the browser for now. In the desktop app, does the status say Working Offline?',
      options: [['Yes, it does', 'online'], ['No, it’s connected', 'desktopDraft']]
    },
    online: {
      reply: 'In classic Outlook, select Work Offline on the Send/Receive tab to reconnect. Do today’s messages appear?',
      options: [['Yes, it’s back!', 'back'], ['Still missing', 'desktopDraft']]
    },
    shared: {
      reply: 'Your team has reported similar problems in the last 30 minutes. They could be related. Leave account settings alone and check with your IT provider.',
      options: [['Preview support email', 'sharedDraft']]
    },
    sharedDraft: {draft: 'Today’s messages are missing from both Outlook and my browser inbox. A filter doesn’t explain it. Others may be affected too. Could you check mail delivery?'},
    desktopDraft: {draft: 'Today’s messages appear in my browser but are missing from the Outlook desktop app. I checked the inbox view and connection status. Could you help with syncing?'},
    back: {reply: 'Great, today’s messages are visible again. You’re all set.'}
  }
}

const demo = document.querySelector('#demo')
const conversation = demo.querySelector('#conversation')
const choices = demo.querySelector('#choices')
const reset = demo.querySelector('#reset')
const scenarios = demo.querySelector('#scenarios')
const tabs = [...scenarios.querySelectorAll('button')]
const question = conversation.querySelector('.question')
const speaker = conversation.querySelector('b')
const answer = conversation.querySelector('.answer p')
let current = 'printer'
let pathTaken = []

function render(moveFocus = false) {
  const last = pathTaken.at(-1)
  const step = examples[current][last?.next ?? 'start']
  question.textContent = step.question || last.label
  speaker.textContent = step.draft ? 'Example IT email · Unsent' : 'Tadge'
  answer.textContent = step.draft ? 'Hi support team,\n\n' + step.draft + '\n\nThanks,\nSam' : step.reply
  reset.hidden = pathTaken.length === 0
  choices.replaceChildren()
  function add(label, action, kind) {
    const button = document.createElement('button')
    button.textContent = label
    button.className = kind
    button.addEventListener('click', action)
    choices.append(button)
  }
  for (const [label, next] of step.options ?? []) {
    add(label, () => {
      pathTaken.push({label, next})
      render(true)
    }, 'choice')
  }
  if (!step.options) add('Try another issue', () => {
    tabs[(tabs.findIndex(tab => tab.dataset.case === current) + 1) % tabs.length].click()
  }, 'choice')
  if (last) add('← Back', () => {
    pathTaken.pop()
    render(true)
  }, 'back')
  if (moveFocus) conversation.focus()
}

for (const tab of tabs) {
  tab.addEventListener('click', () => {
    current = tab.dataset.case
    for (const other of tabs) other.setAttribute('aria-pressed', String(other === tab))
    pathTaken = []
    render(true)
  })
}
reset.addEventListener('click', () => {
  pathTaken = []
  render(true)
})
render()
scenarios.hidden = choices.hidden = false
