import React from 'react'
import logo from '../assets/vLogo.png';
import Button from '../components/Button';
import Container from '../components/Container'
import OpenButton from '../components/OpenButton';
import { useState, useEffect } from 'react';
import CloseButton from '../components/CloseButton';
import Navbar from '../components/Navbar';

export default function Header() {

  const [menu, setMenu] = useState(false);

  const handleClick = () => {
    console.log("button is clicked");
  }

  const handleMenu = () => {
    setMenu(!menu);
  }

  useEffect(() => {
    if (menu) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }

    // Cleanup function when component unmounts
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [menu]);

  return (
    <header className="w-full fixed top-0 z-50">
      <Container>
        <div className="flex justify-between items-center gap-5 px-4 py-3 ">
          {
            menu ? (
              <CloseButton text="x close" className="bg-primary-soft text-white" onClick={handleMenu}></CloseButton>
            ) : (
              <OpenButton className="bg-white text-secondary-light" text="Know More" onClick={handleMenu} />
            )
          }

          <img src={logo} alt="site-logo" className="w-30 h-30 object-contain" />
          <Button text="join waiting list" className="bg-secondary text-white hidden sm:block" onClick={() => handleClick()} />

        </div>

        {menu &&
          <div className="mx-10 border-secondary-dark border-2 bg-white rounded-2xl outline-none">
            <Navbar />
          </div>
        }

      </Container>
    </header>
  )
}
