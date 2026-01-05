import type { SideBarMenuCard, SideBarMenuItem } from '../types/types';
import { useState } from 'react';
import { classNames } from '../util/classes';
import { VscMenu } from 'react-icons/vsc';
import SideBarMenuCardView from './SideBarMenuCardView';
import SideBarMenuItemView from './SideBarMenuItemView';
import './SideBarMenu.scss';


interface SideBarMenuProps{
    items?: SideBarMenuItem[];
    card: SideBarMenuCard;
}
const SideBarMenu = ({items, card}: SideBarMenuProps) => {
    //Crear hook
    const [isOpen, setIsOpen] = useState(true);
    // const handleClick = () => {
    //     setIsOpen(prev => !prev);
    // }
    function handleClick() {
        setIsOpen(!isOpen)
    }
    
  return (
    <div className={classNames("SideBarMenu", isOpen ? "expanded" : "collapsed")}>
      <div className='menuButton'>
        <button className='hamburgerIcon' onClick={handleClick}><VscMenu/></button>
      </div>
      <SideBarMenuCardView card={card} isOpen={isOpen} />
      {
      items?.map(item => (
        <SideBarMenuItemView key={item.id} item={item} isOpen={isOpen}/>
      ))
      }
    </div>
  );
}

export default SideBarMenu;
