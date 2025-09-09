import React, { useState } from 'react';
import { Link } from 'react-scroll';

const Navbar = ({ isScrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'py-2 bg-dark/95 backdrop-blur-md shadow-lg' : 'py-3 bg-transparent'}`}>
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
            <img src="/images/logoImg.png" alt="logo" className="w-8 h-8 object-contain" />
          </div>
          <span className="font-serif font-bold text-xl md:text-2xl text-light">昇觅·彩云鲜境 —— 云腿月饼溯源</span>
        </div>
        <div className="hidden md:flex items-center space-x-1">
          <Link 
            to="origin" 
            spy={true} 
            smooth={true} 
            offset={-80} 
            duration={500}
            className="px-4 py-2 rounded-lg text-light hover:bg-light/10 transition-colors cursor-pointer"
          >
            食材密码
          </Link>
          <Link 
            to="craftsmanship" 
            spy={true} 
            smooth={true} 
            offset={-80} 
            duration={500}
            className="px-4 py-2 rounded-lg text-light hover:bg-light/10 transition-colors cursor-pointer"
          >
            工艺探秘
          </Link>
          <Link 
            to="quality" 
            spy={true} 
            smooth={true} 
            offset={-80} 
            duration={500}
            className="px-4 py-2 rounded-lg text-light hover:bg-light/10 transition-colors cursor-pointer"
          >
            品质保障
          </Link>
          <Link 
            to="nutrition" 
            spy={true} 
            smooth={true} 
            offset={-80} 
            duration={500}
            className="px-4 py-2 rounded-lg text-light hover:bg-light/10 transition-colors cursor-pointer"
          >
            营养美味
          </Link>
          {/* <button className="ml-4 bg-primary hover:bg-primary/90 text-white font-medium py-2 px-6 rounded-full transition-colors">
            立即购买
          </button> */}
        </div>
        <button 
          className="md:hidden text-light focus:outline-none" 
          onClick={toggleMobileMenu}
        >
          <i className="fa fa-bars text-xl"></i>
        </button>
      </div>
      {/* 移动端菜单 */}
      <div className={`${mobileMenuOpen ? 'block' : 'hidden'} md:hidden bg-dark/95 backdrop-blur-md py-2 px-4 shadow-lg`}>
        <div className="flex flex-col space-y-3 pb-3">
          <Link 
            to="origin" 
            spy={true} 
            smooth={true} 
            offset={-80} 
            duration={500}
            className="px-4 py-2 rounded-lg text-light hover:bg-light/10 transition-colors cursor-pointer"
            onClick={closeMobileMenu}
          >
            食材密码
          </Link>
          <Link 
            to="craftsmanship" 
            spy={true} 
            smooth={true} 
            offset={-80} 
            duration={500}
            className="px-4 py-2 rounded-lg text-light hover:bg-light/10 transition-colors cursor-pointer"
            onClick={closeMobileMenu}
          >
            工艺探秘
          </Link>
          <Link 
            to="quality" 
            spy={true} 
            smooth={true} 
            offset={-80} 
            duration={500}
            className="px-4 py-2 rounded-lg text-light hover:bg-light/10 transition-colors cursor-pointer"
            onClick={closeMobileMenu}
          >
            品质保障
          </Link>
          <Link 
            to="nutrition" 
            spy={true} 
            smooth={true} 
            offset={-80} 
            duration={500}
            className="px-4 py-2 rounded-lg text-light hover:bg-light/10 transition-colors cursor-pointer"
            onClick={closeMobileMenu}
          >
            营养美味
          </Link>
          {/* <button className="mt-2 bg-primary hover:bg-primary/90 text-white font-medium py-2 px-6 rounded-full transition-colors w-full">
            立即购买
          </button> */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;