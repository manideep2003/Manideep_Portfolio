import React, { useRef, useState } from 'react';
import { FaPhone, FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import Split from '../components/Split';
import Ghost from '../components/Ghost';
import Magnetic from '../components/Magnetic';
import { useReveal } from '../hooks/useReveal';

const Contact = () => {
    const reveal = useReveal();
    const form = useRef();
    const [status, setStatus] = useState('');

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus('sending');

        // REPLACE THESE WITH YOUR ACTUAL EMAILJS SERVICE ID, TEMPLATE ID, AND PUBLIC KEY
        // Sign up at https://www.emailjs.com/
        const SERVICE_ID = 'service_luxz41k';
        const TEMPLATE_ID = 'template_ev01j9d';
        const PUBLIC_KEY = 'zymUNnxE3eqPMSVIu';

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then((result) => {
                console.log(result.text);
                setStatus('success');
                e.target.reset();
            }, (error) => {
                console.log(error.text);
                setStatus('error');
            });
    };

    return (
        <section id="contact" className="section contact" ref={reveal}>
      <Ghost text="HELLO" />
            <div className="container">
                <div className="eyebrow" data-r><span>08</span> Contact</div>
                <Split className="contact-h" text="Let's build something *worth talking about.*" />

                <div className="contact-grid">
                    <div className="contact-info" data-r>
                        <p className="contact-desc">
                            I'm open to new opportunities and collaborations. Whether you have a question or just want to say hi, I'll get back to you.
                        </p>
                        <a className="c-line" href="mailto:saimanideep2015@gmail.com"><FaEnvelope /> saimanideep2015@gmail.com</a>
                        <a className="c-line" href="tel:+916305959473"><FaPhone /> +91 6305959473</a>
                        <span className="c-line"><FaMapMarkerAlt /> Hyderabad, India → Maryland, USA</span>
                        <div className="socials">
                            <Magnetic><a href="https://www.linkedin.com/in/manideep-reddy-sripathi-585651238/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a></Magnetic>
                            <Magnetic><a href="https://github.com/manideep2003" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a></Magnetic>
                        </div>
                    </div>

                    <form className="contact-form" ref={form} onSubmit={sendEmail} data-r data-delay="0.1">
                        <label><span>Your name</span><input type="text" name="user_name" required /></label>
                        <label><span>Your email</span><input type="email" name="user_email" required /></label>
                        <label><span>Message</span><textarea name="message" rows="4" required></textarea></label>
                        <button type="submit" className="btn btn-solid" disabled={status === 'sending'}>
                            {status === 'sending' ? 'Sending...' : 'Send message'} <FaPaperPlane />
                        </button>
                        {status === 'success' && <p className="status-msg success">Message sent successfully!</p>}
                        {status === 'error' && <p className="status-msg error">Failed to send message. Please try again.</p>}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
