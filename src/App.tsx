import { FcAdvertising } from 'react-icons/fc'
import './App.css'
import SideBarMenu from './components/SideBarMenu'
import type { SideBarMenuCard, SideBarMenuItem } from './types/types'
import profileImage from './angel.png'
function App() {
const items:SideBarMenuItem[] = [
  {
    id: '1',
    label: 'Hola',
    icon: FcAdvertising,
    url:'/'
  },
  {
    id: '2',
    label: 'Hola',
    icon: FcAdvertising,
    url:'/'
  },
  {
    id: '3',
    label: 'Hola',
    icon: FcAdvertising,
    url:'/'
  }
]

const card: SideBarMenuCard = {
  id:'card01',
  displayName: 'Angel Guzman',
  title: 'YouTube',
  photoUrl: profileImage,
  url: '/'
};
  return (
    <>
      <SideBarMenu items={items} card={card}/>
    </>
  )
}

export default App
