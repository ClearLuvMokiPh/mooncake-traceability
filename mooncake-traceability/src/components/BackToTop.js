import React from 'react';

const BackToTop = ({ show }) => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button 
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 w-12 h-12 rounded-full bg-primary text-white shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-primary/90 ${show ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
    >
      <i className="fa fa-arrow-up"></i>
    </button>
  );
};

export default BackToTop;