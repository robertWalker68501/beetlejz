import { NAV_LINKS } from '@/constants';
import SiteLogo from '../shared/SiteLogo';
import NavLink from './NavLink';
import { ThemeToggle } from '../ui/theme-toggle';
import MobileNav from './MobileNav';

const Navbar = () => {
  return (
    <nav className='flex items-center justify-between'>
      {/* Site Logo */}
      <SiteLogo href='/' />

      {/* Desktop Nav */}
      <div className='hidden items-center gap-4 md:flex'>
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.id}
            href={link.href}
            label={link.label}
          />
        ))}
        <ThemeToggle />
      </div>

      {/* Mobile Nav */}
      <div className='block md:hidden'>
        <MobileNav />
      </div>
    </nav>
  );
};

export default Navbar;
