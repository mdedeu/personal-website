import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const SocialIcons: React.FC = () => {
    return (
        <>
            <a href="https://twitter.com/marquitos_eth" target="_blank" rel="noopener noreferrer" aria-label="Follow Marcos on Twitter" title="Twitter" style={{padding: '12px', display: 'inline-flex'}}>
                <FaTwitter size="2em"/>
            </a>
            <a href="https://www.linkedin.com/in/marcosdedeu/" target="_blank" rel="noopener noreferrer" aria-label="Connect with Marcos on LinkedIn" title="LinkedIn" style={{padding: '12px', display: 'inline-flex'}}>
                <FaLinkedin size="2em"/>
            </a>
            <a href="https://github.com/mdedeu" target="_blank" rel="noopener noreferrer" aria-label="Visit Marcos on GitHub" title="GitHub" style={{padding: '12px', display: 'inline-flex'}}>
                <FaGithub size="2em"/>
            </a>
        </>
    );
};

export default SocialIcons;


