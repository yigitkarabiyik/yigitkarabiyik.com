import React from 'react'
import './nav.css'
import { AiOutlineHome, AiOutlineUser } from 'react-icons/ai'
import { BiBook, BiMessageSquareDetail } from 'react-icons/bi'
import { RiProductHuntLine } from 'react-icons/ri'
import { useState } from 'react'

const Nav = () => {
    const [activeNav, setActieNav] = useState('#home')
    return (
        <nav>
            <a href="#home" onClick={() => setActieNav('#home')} className={activeNav === '#home' ? 'active' : ''}><AiOutlineHome /></a>
            <a href="#about" onClick={() => setActieNav('#about')} className={activeNav === '#about' ? 'active' : ''}><AiOutlineUser /></a>
            <a href="#experience" onClick={() => setActieNav('#experience')} className={activeNav === '#experience' ? 'active' : ''}><BiBook /></a>
            <a href="#portfolio" onClick={() => setActieNav('#portfolio')} className={activeNav === '#portfolio' ? 'active' : ''}><RiProductHuntLine /></a>
            <a href="#contact" onClick={() => setActieNav('#contact')} className={activeNav === '#contact' ? 'active' : ''}><BiMessageSquareDetail /></a>
        </nav>
    )

}

export default Nav
