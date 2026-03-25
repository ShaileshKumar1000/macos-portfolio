import React, { useState, useRef, useEffect } from 'react'
import Macwin from './Macwin'
import './cli.scss'

const Cli = ({ onClose }) => {
    const [input, setInput] = useState('');
    const [stdout, setStdout] = useState([
        { type: 'welcome', message: "Welcome to Shailesh's Portfolio Terminal! Type 'help' to see available commands." }
    ]);
    const scrollRef = useRef(null);
    const inputRef = useRef(null);

    const commands = {
        about: () => "Hi! I'm Shailesh, a passionate full-stack developer with experience in building modern web applications. This is my portfolio terminal!",
        help: () => "Available commands: about, help, clear, whoami, skills",
        whoami: () => "You are a guest visitor exploring Shailesh's terminal portfolio.",
        skills: () => "React, Node.js, JavaScript, Python, SQL, MongoDB, AWS, Docker.",
        clear: () => {
            setStdout([]);
            return null;
        }
    };

    const handleCommand = (e) => {
        if (e.key === 'Enter') {
            const trimmedInput = input.trim().toLowerCase();
            const newStdout = [...stdout, { type: 'echo', message: `Shailesh:~$ ${input}` }];

            if (trimmedInput === 'clear') {
                setStdout([]);
            } else if (commands[trimmedInput]) {
                const response = commands[trimmedInput]();
                if (response) {
                    newStdout.push({ type: 'response', message: response });
                }
                setStdout(newStdout);
            } else if (trimmedInput !== "") {
                newStdout.push({ type: 'error', message: `Command '${trimmedInput}' not found! Type 'help' for available commands.` });
                setStdout(newStdout);
            } else {
                setStdout(newStdout);
            }

            setInput('');
        }
    };

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [stdout]);

    const focusInput = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    return (
        <Macwin title="Terminal - shaileshkumar-zsh" onClose={onClose}>
            <div className="cli" onClick={focusInput}>
                <div className="terminal-content" ref={scrollRef}>
                    {stdout.map((line, index) => (
                        <div key={index} className={`line ${line.type}`}>
                            {line.message}
                        </div>
                    ))}
                    <div className="input-line">
                        <span className="prompt">Shailesh:~$ </span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleCommand}
                            autoFocus
                            spellCheck="false"
                        />
                    </div>
                </div>
            </div>
        </Macwin>
    );
};

export default Cli;
