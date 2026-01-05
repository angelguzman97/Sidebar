import { classNames } from '../util/classes';
import type { SideBarMenuItem } from '../types/types';
import './SideBarMenuItemView.scss';
interface SideBarMenuItemViewProps {
    item: SideBarMenuItem;
    isOpen: boolean;
}
const SideBarMenuItemView = ({item, isOpen}: SideBarMenuItemViewProps) => {
  return (
    <div className='SideBarMenuItemView'>
      <a href={item.url}>
        <div className={classNames('ItemConten', isOpen ? '' : 'collapsed')}>
            <div className='icon'>
                <item.icon size='32'/>
            </div>
            <span className="label">{item.label}</span>
        </div>
      </a>
      {
      !isOpen ? <div className='tooltip'>{item.label}</div> : ""
      }
    </div>
  );
}

export default SideBarMenuItemView;
