import { GameOverScreen, MemoScreen, ReportScreen, TitleScreen, VictoryScreen } from './components/Screens'
import { Shift } from './components/Shift'
import { useGame } from './game/state'

export default function App() {
  const [state, dispatch] = useGame()
  const props = { state, dispatch }
  switch (state.screen) {
    case 'title':
      return <TitleScreen {...props} />
    case 'memo':
      return <MemoScreen {...props} />
    case 'shift':
      return <Shift {...props} />
    case 'report':
      return <ReportScreen {...props} />
    case 'victory':
      return <VictoryScreen {...props} />
    case 'gameover':
      return <GameOverScreen {...props} />
  }
}
