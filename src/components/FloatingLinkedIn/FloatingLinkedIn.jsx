import React from 'react';
import { FaLinkedin } from 'react-icons/fa';
import { LINKEDIN_URL } from '../../utils/pages';
import { soundFx } from '../../utils/soundEffects';
import './FloatingLinkedIn.css';

/* A round LinkedIn button that stays in the bottom-left corner while you scroll.
   Two soft rings keep pulsing around it so it catches the eye (switched off with "reduce motion"),
   and a small label slides out on hover. */
export const FloatingLinkedIn = () => (
  <a
    className="fli"
    href={LINKEDIN_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Connect with Krish Patel on LinkedIn"
    onClick={() => soundFx.playPop()}
  >
    <span className="fli-ring" aria-hidden="true" />
    <span className="fli-ring fli-ring--late" aria-hidden="true" />
    <span className="fli-btn">
      <FaLinkedin size={22} aria-hidden="true" />
    </span>
    <span className="fli-label" aria-hidden="true">Connect on LinkedIn</span>
  </a>
);
