import React from 'react';
import type { SideBarMenuCard } from '../types/types';
import { classNames } from '../util/classes';
interface SideBarMenuCardViewProps {
    card: SideBarMenuCard;
    isOpen: boolean;
}
const SideBarMenuCardView = ({card, isOpen}:SideBarMenuCardViewProps) => {
  return (
    <div className='SideBarMenuCardView'>
      <img className='profile' src={card.photoUrl} width='100%' alt="" />
      <div className={classNames('profileInfo', isOpen ? '' : 'collapsed')}>
        <div className='name'>{card.displayName}</div>
        <div className='title'>{card.title}</div>
        <div className='url'><a href={card.url}>Ir al perfil</a></div>
      </div>
    </div>
  );
}

export default SideBarMenuCardView;
