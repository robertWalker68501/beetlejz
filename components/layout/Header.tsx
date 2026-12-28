import Navbar from '../navigation/Navbar';

const Header = () => {
  return (
    <header className='border-border sticky z-50 border-b py-4 backdrop-blur-3xl'>
      <div className='page-wrapper'>
        <Navbar />
      </div>
    </header>
  );
};

export default Header;
