// Custom theme — extends VitePress default with a quiz-mode toggle.
//
// Quiz mode hides "User's answer" and "Judgment" h2 sections (and everything
// between them and the next h2) so the user can self-test on the explain-back
// question before peeking at the recorded answer.

import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import QuizToggle from './QuizToggle.vue'
import './quiz-mode.css'

export default {
  extends: DefaultTheme,
  Layout() {
    // Inject the QuizToggle into the navbar's content area so it appears
    // on every page without us having to touch the markdown files.
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => h(QuizToggle),
    })
  },
}
