// Topic word lists
        const topicWords = {
            web: [
                { word: 'HTML', hint: 'Standard language to create web pages' },
                { word: 'RESOURCE', hint: 'Complete the Missing part Uniform ________ Locators (URL)' },
                { word: 'CSS', hint: 'is a style sheet language used to describe the presentation of a document written in a markup language' },
                { word: 'JAVASCRIPT', hint: 'Adds interactivity to web pages' },
                { word: 'CLIENT', hint: 'Typically a web browser' },
                { word: 'SERVER', hint: 'Responds to requests from clients that users interact with to request and display web pages' },
                { word: 'RENDER', hint: 'Constructs the DOM (Document Object Model) applies styles, and executes scripts ' },
                { word: 'COOKIES', hint: 'Small pieces of data stored on client side' },
                { word: 'NAVIGATION', hint: 'Good web design ensures users can find information quickly by making this easy' },
                { word: 'RESPONSIVENESS', hint: 'This implies that a website layout adapts automatically to fit different screen sizes (like tablets and phones).' },
                { word: 'CONSISTENCY', hint: ' Web design helps maintain brand ________, ensuring the look and feel match the company' },
                { word: 'SIMPLICITY', hint: ' it refers to the art of stripping away unnecessary elements and focusing on the essentials.' }
            ],
            project: [
                { word: 'INITIATION', hint: 'This is the first Process Group where the project is formally authorized and the project manager is selected.' },
                { word: 'CLOSING', hint: 'This Process Group involves finalizing all activities to formally complete the project or phase' },
                { word: 'CHARTER', hint: 'A document issued by the project sponsor that formally authorizes the existence of a project and gives the PM authority.' },
                { word: 'WBS', hint: ' A hierarchical decomposition of the total scope of work to be carried out by the project team' },
                { word: 'BASELINE', hint: 'The approved version of a plan (scope, schedule, or cost) used as a basis for comparison to actual results' },
                { word: 'STAKEHOLDER', hint: 'An individual, group, or organization who may affect, be affected by, or perceive itself to be affected by a decision, activity, or outcome of a project.' },
                { word: 'SCOPE CREEP', hint: 'The uncontrolled expansion to product or project scope without adjustments to time, cost, and resources' },
                { word: 'CRITICAL', hint: 'The sequence of stages that represents the longest path through a project, which determines the shortest possible duration' },
                { word: 'GANTT', hint: 'A type of bar chart that illustrates a project schedule, showing start and finish dates for elements.' },
                { word: 'MILESTONE', hint: 'A significant point or event in a project, usually marking the completion of a major deliverable ' },
                { word: 'DELIVERABLE', hint: 'Any unique and verifiable product, result, or capability to perform a service that is produced to complete a project.' },
                { word: 'PROCUREMENT', hint: 'The process of purchasing or acquiring products, services, or results from outside the project team.' }
            ],
            security: [
                { word: 'CONFIDENTIALITY', hint: 'This security principle ensures that information is not disclosed to unauthorized individuals, entities, or processes' },
                { word: 'INTEGRITY', hint: ' The assurance that data has not been altered or tampered with in an unauthorized manner' },
                { word: 'AVAILABILITY', hint: 'This principle ensures that systems and data are accessible to authorized users whenever they are needed' },
                { word: 'AUTHENTICATION', hint: 'The process of verifying the identity of a user or system (often done via passwords or biometrics)' },
                { word: 'ENCRYPTION', hint: 'The process of converting readable data (plaintext) into unreadable characters (ciphertext) to prevent unauthorized access.' },
                { word: 'FIREWALL', hint: 'A network security system that monitors and controls incoming and outgoing network traffic based on security rules.' },
                { word: 'MALWARE', hint: 'A broad term for "Malicious Software," including viruses, worms, and trojans designed to cause damage.' },
                { word: 'PHISHING', hint: 'A cyber attack that uses disguised emails or websites to trick users into revealing personal information like passwords' },
                { word: 'VULNERABILITY', hint: 'A weakness or flaw in a system or software that could be exploited by a threat.' },
                { word: 'BIOMETRICS', hint: 'A physical or behavioral characteristic used for authentication, such as a fingerprint, face scan, or iris pattern.' },
                { word: 'RANSOMWARE', hint: 'Malware that locks data and demands payment' },
                { word: 'SPYWARE', hint: 'A specific type of malware that locks a victims data or device and demands payment to unlock it.' }
            ],
            networking: [
                { word: 'SWITCH', hint: 'A device that connects devices within the same network and uses MAC addresses to forward data to the correct destination' },
                { word: 'ROUTER', hint: 'This device connects different networks together and uses IP addresses to route traffic' },
                { word: 'FIREWALL', hint: ' A security device that monitors and controls incoming and outgoing network traffic based on security rules' },
                { word: 'DHCP', hint: 'This protocol assigns dynamic IP addresses to devices on a network automatically, so you dont have to configure them manually.' },
                { word: 'DNS', hint: 'Translates domain names to IP addresses' },
                { word: 'MAC ADDRESS', hint: 'A unique hardware identification number assigned to a Network Interface Controller (NIC) for use as a network address.' },
                { word: 'PACKETS', hint: 'Data is broken down into these smaller units for transmission across a network to ensure reliability and speed' },
                { word: 'TOPOLOGY', hint: 'Physical layout of network' },
                { word: 'BANDWIDTH', hint: 'The maximum amount of data that can be transmitted over a connection in a given amount of time' },
                { word: 'LATENCY', hint: 'The time it takes for a packet of data to travel from its source to its destination ' },
                { word: 'FIBER OPTIC', hint: 'Cable using light pulses for transmission' },
                { word: 'IP ADDRESS', hint: 'A numerical label assigned to each device connected to a computer network' }
            ]
        };

        let currentTopic = '';
        let selectedTopicForName = '';
        let playerName = '';
        let words = [];
        let usedWords = [];
        let currentWord = '';
        let currentHint = '';
        let guessedLetters = [];
        let wrongGuesses = 0;
        let topicWrongGuesses = 0;
        let score = 0;
        let gameOver = false;

        const canvas = document.getElementById('hangmanCanvas');
        const ctx = canvas.getContext('2d');

        const audioContext = new (window.AudioContext || window.webkitAudioContext)();

        function playSound(frequency, duration, type = 'sine') {
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();
            
            osc.connect(gain);
            gain.connect(audioContext.destination);
            
            osc.frequency.value = frequency;
            osc.type = type;
            
            gain.gain.setValueAtTime(0.3, audioContext.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
            
            osc.start(audioContext.currentTime);
            osc.stop(audioContext.currentTime + duration);
        }

        function playCorrectSound() {
            playSound(800, 0.2);
            setTimeout(() => playSound(1000, 0.2), 100);
        }

        function playWrongSound() {
            playSound(200, 0.3);
            setTimeout(() => playSound(150, 0.3), 150);
        }

        function playWinSound() {
            playSound(523.25, 0.15);
            setTimeout(() => playSound(659.25, 0.15), 150);
            setTimeout(() => playSound(783.99, 0.3), 300);
        }

        function playLoseSound() {
            playSound(400, 0.2);
            setTimeout(() => playSound(300, 0.4), 200);
        }

        function goToStart() {
            document.getElementById('startScreen').style.display = 'flex';
            document.getElementById('topicScreen').style.display = 'none';
            document.getElementById('nameScreen').style.display = 'none';
            document.getElementById('gameScreen').style.display = 'none';
        }

        function goToTopics() {
            document.getElementById('startScreen').style.display = 'none';
            document.getElementById('topicScreen').style.display = 'block';
            document.getElementById('nameScreen').style.display = 'none';
            document.getElementById('gameScreen').style.display = 'none';
        }

        function selectTopicForName(topic) {
            selectedTopicForName = topic;
            document.getElementById('startScreen').style.display = 'none';
            document.getElementById('topicScreen').style.display = 'none';
            document.getElementById('nameScreen').style.display = 'block';
            document.getElementById('gameScreen').style.display = 'none';
            document.getElementById('playerNameInput').value = '';
            document.getElementById('playerNameInput').focus();
        }

        function startGameWithName() {
            const nameInput = document.getElementById('playerNameInput').value.trim();
            
            if (nameInput === '') {
                alert('Please enter your name!');
                return;
            }
            
            playerName = nameInput;
            selectTopic(selectedTopicForName);
        }

        function selectTopic(topic) {
            currentTopic = topic;
            words = topicWords[topic];
            usedWords = [];
            score = 0;
            topicWrongGuesses = 0;
            
            const topicNames = {
                web: 'Web Systems & Technologies',
                project: 'Project Management',
                security: 'Information Assurance & Security',
                networking: 'Networking'
            };
            
            document.getElementById('topicTitle').textContent = `Topic: ${topicNames[topic]}`;
            document.getElementById('playerNameDisplay').textContent = `Player: ${playerName} 🤠`;
            document.getElementById('startScreen').style.display = 'none';
            document.getElementById('topicScreen').style.display = 'none';
            document.getElementById('nameScreen').style.display = 'none';
            document.getElementById('gameScreen').style.display = 'block';
            // Render high score immediately so player sees current record
            renderHighScoreContainer();

            newGame();
        }

        function newGame() {
            let randomIndex;
            let selectedWord;
            
            // Check if all words have been used
            if (usedWords.length === words.length) {
                showTopicComplete();
                return;
            }
            
            // Get a word that hasn't been used yet
            do {
                randomIndex = Math.floor(Math.random() * words.length);
                selectedWord = words[randomIndex];
            } while (usedWords.includes(selectedWord.word));
            
            // Add to used words
            usedWords.push(selectedWord.word);
            
            currentWord = selectedWord.word;
            currentHint = selectedWord.hint;
            guessedLetters = [];
            wrongGuesses = 0;
            gameOver = false;

            document.getElementById('hint').textContent = `Hint: ${currentHint}`;
            document.getElementById('message').textContent = '';
            document.getElementById('message').className = 'message';
            
            // Update progress
            document.getElementById('progressText').textContent = `Question ${usedWords.length} / ${words.length}`;
            
            createKeyboard();
            displayWord();
            drawHangman();
            updateStats();
            updateButtonVisibility();
        }

        function createKeyboard() {
            const keyboard = document.getElementById('keyboard');
            keyboard.innerHTML = '';
            
            // QWERTY layout: 3 rows
            const qwertyRows = [
                'QWERTYUIOP',
                'ASDFGHJKL',
                'ZXCVBNM'
            ];
            
            qwertyRows.forEach(row => {
                const rowDiv = document.createElement('div');
                rowDiv.className = 'keyboard-row';
                
                for (let letter of row) {
                    const button = document.createElement('button');
                    button.className = 'key';
                    button.textContent = letter;
                    button.onclick = () => guessLetter(letter);
                    button.id = `key-${letter}`;
                    rowDiv.appendChild(button);
                }
                
                keyboard.appendChild(rowDiv);
            });
        }

        function displayWord() {
            const wordDisplay = document.getElementById('wordDisplay');
            wordDisplay.innerHTML = '';
            
            for (let letter of currentWord) {
                const letterBox = document.createElement('div');
                letterBox.className = 'letter-box';
                
                if (letter === ' ') {
                    letterBox.style.border = 'none';
                    letterBox.style.width = '20px';
                } else if (guessedLetters.includes(letter)) {
                    letterBox.textContent = letter;
                }
                
                wordDisplay.appendChild(letterBox);
            }
        }

        function guessLetter(letter) {
            if (gameOver || guessedLetters.includes(letter)) return;

            guessedLetters.push(letter);
            const button = document.getElementById(`key-${letter}`);
            button.disabled = true;

            if (currentWord.includes(letter)) {
                button.classList.add('correct');
                displayWord();
                checkWin();
                playCorrectSound();
            } else {
                button.classList.add('wrong');
                wrongGuesses++;
                topicWrongGuesses++;
                drawHangman();
                updateStats();
                checkLose();
                playWrongSound();
            }
        }

        function checkWin() {
            const allGuessed = currentWord.split('').every(letter => 
                letter === ' ' || guessedLetters.includes(letter)
            );

            if (allGuessed) {
                gameOver = true;
                score += 10;
                updateStats();
                // If this was the last question in the topic, show topic-complete flow
                if (usedWords.length === words.length) {
                    // show topic complete (saves high score, renders high-score container, shows reset)
                    showTopicComplete();
                    playWinSound();
                    return;
                }

                document.getElementById('message').textContent = '🎉 You Win! 🎉';
                document.getElementById('message').className = 'message win';
                disableAllKeys();
                playWinSound();
                updateButtonVisibility();
            }
        }

        function checkLose() {
            // Use cumulative topicWrongGuesses to determine final out-of-guesses
            if (topicWrongGuesses >= 6) {
                gameOver = true;
                // Automatically reveal the correct answer when player runs out of guesses
                guessedLetters = Array.from(new Set(guessedLetters.concat(currentWord.replace(/ /g, '').split(''))));
                displayWord();
                
                // If this loss happens on the last question, treat topic as complete
                if (usedWords.length === words.length) {
                    document.getElementById('message').textContent = `💀 Game Over! The word was: ${currentWord}`;
                    document.getElementById('message').className = 'message lose';
                    disableAllKeys();
                    playLoseSound();
                    showTopicComplete();
                    return;
                }

                document.getElementById('message').textContent = `💀 Game Over! The word was: ${currentWord}`;
                document.getElementById('message').className = 'message lose';
                disableAllKeys();
                playLoseSound();
                updateButtonVisibility();
            }
        }

        function disableAllKeys() {
            const keys = document.querySelectorAll('.key');
            keys.forEach(key => key.disabled = true);
        }

        function updateStats() {
            document.getElementById('wrongCount').textContent = `${topicWrongGuesses} / 6`;
            document.getElementById('score').textContent = score;
        }

        // High score helpers (persisted in localStorage) — now per-topic
        // High score stored per-topic as JSON { name: string, score: number } under key `hangman_highscore_<topic>`
        function getHighScore(topic) {
            if (!topic) return { name: '—', score: 0 };
            const key = `hangman_highscore_${topic}`;
            const raw = localStorage.getItem(key);
            if (!raw) return { name: '—', score: 0 };
            try {
                const obj = JSON.parse(raw);
                return { name: obj.name || '—', score: parseInt(obj.score || 0, 10) || 0 };
            } catch (e) {
                return { name: '—', score: 0 };
            }
        }

        function setHighScoreIfHigher(newScore, newName, topic) {
            if (!topic) return false;
            const current = getHighScore(topic);
            if (newScore > current.score) {
                const payload = { name: newName || 'Unknown', score: newScore };
                const key = `hangman_highscore_${topic}`;
                localStorage.setItem(key, JSON.stringify(payload));
                renderHighScoreContainer();
                // show a temporary highlight/badge for new record
                showNewHighScoreBadge();
                return true;
            }
            return false;
        }

        function showNewHighScoreBadge() {
            const hsText = document.getElementById('highScoreText');
            if (!hsText) return;

            // Ensure we don't create multiple badges
            const existing = hsText.parentElement.querySelector('.new-high-badge');
            if (existing) return;

            const badge = document.createElement('span');
            badge.className = 'new-high-badge';
            badge.textContent = 'New High Score!';

            // Place badge after the high score text
            hsText.parentElement.appendChild(badge);

            // Add a subtle pulse to the stat container
            const statContainer = hsText.parentElement;
            const prevBox = statContainer.style.boxShadow;
            statContainer.style.boxShadow = '0 12px 30px rgba(255,160,0,0.15)';

            setTimeout(() => {
                if (badge && badge.parentElement) badge.parentElement.removeChild(badge);
                statContainer.style.boxShadow = prevBox || '';
            }, 3000);
        }

        function formatHighScoreText(topic) {
            const hs = getHighScore(topic);
            if (hs.score > 0) return `${hs.name} — ${hs.score}`;
            return '--';
        }

        function renderHighScoreContainer() {
            const el = document.getElementById('highScoreText');
            if (!el) return;
            // Use currentTopic (set when selectTopic runs)
            if (!currentTopic) {
                el.textContent = 'No high score yet';
                return;
            }
            el.textContent = formatHighScoreText(currentTopic);
        }

        // Toggle extra instruction info by opening the highlights row
        function toggleMoreInfo() {
            const row = document.getElementById('highlightsRow');
            const btn = document.getElementById('moreInfoBtn');
            if (!row || !btn) return;

            const opened = row.classList.toggle('open');
            if (opened) {
                btn.textContent = 'Less';
                btn.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
            } else {
                btn.textContent = 'More info';
                btn.classList.remove('open');
                btn.setAttribute('aria-expanded', 'false');
            }
        }

        function updateButtonVisibility() {
            const nextBtn = document.getElementById('nextBtn');
            const newGameBtn = document.getElementById('newGameBtn');
            const resetTopicBtn = document.getElementById('resetTopicBtn');
            const skipBtn = document.getElementById('skipBtn');

            // Default: hide all optional controls
            if (nextBtn) nextBtn.style.display = 'none';
            if (newGameBtn) newGameBtn.style.display = 'none';
            if (resetTopicBtn) resetTopicBtn.style.display = 'none';
            if (skipBtn) skipBtn.style.display = 'none';

            // If player exhausted tries for the topic, show Reset (and persist high score)
            if (topicWrongGuesses >= 6) {
                setHighScoreIfHigher(score, playerName, currentTopic);
                if (document.getElementById('message')) {
                    document.getElementById('message').innerHTML = `💀 Out of guesses! Final Score: ${score}/${words.length * 10}` +
                        `<br><strong>⭐ Highest: ${formatHighScoreText(currentTopic)}</strong>`;
                    document.getElementById('message').className = 'message lose';
                }
                disableAllKeys();
                renderHighScoreContainer();
                if (resetTopicBtn) resetTopicBtn.style.display = 'inline-block';
                return;
            }

            // If the current round is finished
            if (gameOver) {
                // If all words in this topic have been answered, show Reset so the player can restart the topic
                if (usedWords.length === words.length) {
                    if (resetTopicBtn) resetTopicBtn.style.display = 'inline-block';
                } else {
                    // Otherwise allow the player to proceed to the next word
                    if (nextBtn) nextBtn.style.display = 'inline-block';
                }
                return;
            }

            // Game in-progress: allow skipping
            if (!gameOver) {
                if (skipBtn) skipBtn.style.display = 'inline-block';
            }
        }

        function showTopicComplete() {
            // Save high score if this score is higher (include player name) — scoped to topic
            setHighScoreIfHigher(score, playerName, currentTopic);

            document.getElementById('message').innerHTML = `🏆 Topic Complete! Final Score: ${score}/${words.length * 10} 🏆` +
                `<br><strong>⭐ Highest: ${formatHighScoreText(currentTopic)}</strong>`;
            document.getElementById('message').className = 'message win';
            disableAllKeys();
            renderHighScoreContainer();
            // Show reset topic button so the player can restart this topic
            const resetBtn = document.getElementById('resetTopicBtn');
            const newGameBtn = document.getElementById('newGameBtn');
            if (resetBtn) resetBtn.style.display = 'inline-block';
            if (newGameBtn) newGameBtn.style.display = 'none';
            // Do not call updateButtonVisibility() here — keep Reset visible after topic completion
        }

        function skipQuestion() {
            if (!gameOver) {
                // Penalize skip: treat as an unanswered/forfeited attempt and add one wrong guess
                wrongGuesses++;
                topicWrongGuesses++;

                // Reveal the current word
                guessedLetters = Array.from(new Set(guessedLetters.concat(currentWord.replace(/ /g, '').split(''))));
                displayWord();

                // Update hangman and stats
                drawHangman();
                updateStats();

                // If this causes a loss, handle it
                if (wrongGuesses >= 6) {
                    gameOver = true;
                    document.getElementById('message').textContent = `💀 You skipped and ran out of guesses! The word was: ${currentWord}`;
                    document.getElementById('message').className = 'message lose';
                    disableAllKeys();
                    // If this was the final word, treat topic complete
                    if (usedWords.length === words.length) {
                        showTopicComplete();
                    } else {
                        updateButtonVisibility();
                    }
                    playLoseSound();
                    return;
                }

                // Not yet lost: move to next word if available, otherwise complete topic
                const unansweredWords = words.filter(w => !usedWords.includes(w.word));
                if (unansweredWords.length > 0) {
                    // Give player the option to move on - show NEXT button
                    gameOver = true;
                    disableAllKeys();
                    document.getElementById('message').textContent = `⏭️ Skipped. The word was: ${currentWord}`;
                    document.getElementById('message').className = 'message';
                    updateButtonVisibility();
                } else {
                    // No more words - topic complete
                    showTopicComplete();
                }
            }
        }

        function nextQuestion() {
            // Check if there are unanswered questions
            const unansweredWords = words.filter(w => !usedWords.includes(w.word));
            
            if (unansweredWords.length > 0) {
                // There are still unanswered questions, go to next
                newGame();
            } else {
                // All questions have been answered, show topic complete
                showTopicComplete();
            }
        }

        function resetTopic() {
            // Use themed modal instead of browser confirm
            openResetModal();
        }

        function openResetModal() {
            const overlay = document.getElementById('resetModal');
            if (!overlay) return;
            overlay.style.display = 'flex';
            overlay.setAttribute('aria-hidden', 'false');

            const modal = overlay.querySelector('.modal');
            const confirmBtn = document.getElementById('resetConfirmBtn');
            const cancelBtn = document.getElementById('resetCancelBtn');

            // animate modal in
            requestAnimationFrame(() => { if (modal) modal.classList.add('show'); });

            function onConfirm() {
                // Close modal then explicitly reset current topic state and start from first question
                closeResetModal();
                // Reset runtime state for the topic
                usedWords = [];
                score = 0;
                topicWrongGuesses = 0;
                guessedLetters = [];
                wrongGuesses = 0;
                gameOver = false;
                // Clear messages and update UI
                const msg = document.getElementById('message'); if (msg) { msg.textContent = ''; msg.className = 'message'; }
                renderHighScoreContainer();
                // Hide reset button
                const resetBtn = document.getElementById('resetTopicBtn'); if (resetBtn) resetBtn.style.display = 'none';
                // Start the topic fresh
                newGame();
            }

            function onCancel() {
                closeResetModal();
            }

            // attach listeners (use named functions so we can remove them in cleanup)
            if (confirmBtn) confirmBtn.addEventListener('click', onConfirm);
            if (cancelBtn) cancelBtn.addEventListener('click', onCancel);

            // Close on overlay click (but not when clicking modal content)
            function overlayClick(e) {
                if (e.target === overlay) onCancel();
            }
            overlay.addEventListener('click', overlayClick);

            // Close on Escape
            function onKey(e) {
                if (e.key === 'Escape') onCancel();
            }
            document.addEventListener('keydown', onKey);

            // focus confirm button for accessibility
            if (confirmBtn) confirmBtn.focus();

            // Cleanup when closing
            overlay._cleanup = () => {
                if (confirmBtn) confirmBtn.removeEventListener('click', onConfirm);
                if (cancelBtn) cancelBtn.removeEventListener('click', onCancel);
                overlay.removeEventListener('click', overlayClick);
                document.removeEventListener('keydown', onKey);
                if (modal) modal.classList.remove('show');
                delete overlay._cleanup;
            };
        }

        function closeResetModal() {
            const overlay = document.getElementById('resetModal');
            if (!overlay) return;
            const modal = overlay.querySelector('.modal');
            if (modal) modal.classList.remove('show');
            setTimeout(() => {
                overlay.style.display = 'none';
                overlay.setAttribute('aria-hidden', 'true');
                if (overlay._cleanup) overlay._cleanup();
            }, 240);
        }

        // Generic confirm modal handlers (used for Change Topic / Back to Menu)
        function openConfirmModal(title, message, onConfirm) {
            const overlay = document.getElementById('confirmModal');
            if (!overlay) return;
            overlay.style.display = 'flex';
            overlay.setAttribute('aria-hidden', 'false');

            const modal = overlay.querySelector('.modal');
            const yesBtn = document.getElementById('confirmYesBtn');
            const noBtn = document.getElementById('confirmNoBtn');
            const titleEl = document.getElementById('confirmModalTitle');
            const msgEl = document.getElementById('confirmModalMessage');

            if (titleEl) titleEl.textContent = title || 'Confirm';
            if (msgEl) msgEl.textContent = message || '';

            // animate modal in
            requestAnimationFrame(() => { if (modal) modal.classList.add('show'); });

            function onYes() {
                closeConfirmModal();
                if (typeof onConfirm === 'function') onConfirm();
            }

            function onNo() {
                closeConfirmModal();
            }

            if (yesBtn) yesBtn.addEventListener('click', onYes);
            if (noBtn) noBtn.addEventListener('click', onNo);

            function overlayClick(e) {
                if (e.target === overlay) onNo();
            }
            overlay.addEventListener('click', overlayClick);

            function onKey(e) {
                if (e.key === 'Escape') onNo();
            }
            document.addEventListener('keydown', onKey);

            if (yesBtn) yesBtn.focus();

            overlay._cleanup = () => {
                if (yesBtn) yesBtn.removeEventListener('click', onYes);
                if (noBtn) noBtn.removeEventListener('click', onNo);
                overlay.removeEventListener('click', overlayClick);
                document.removeEventListener('keydown', onKey);
                if (modal) modal.classList.remove('show');
                delete overlay._cleanup;
            };
        }

        function closeConfirmModal() {
            const overlay = document.getElementById('confirmModal');
            if (!overlay) return;
            const modal = overlay.querySelector('.modal');
            if (modal) modal.classList.remove('show');
            setTimeout(() => {
                overlay.style.display = 'none';
                overlay.setAttribute('aria-hidden', 'true');
                if (overlay._cleanup) overlay._cleanup();
            }, 240);
        }

        // Convenience wrappers used by the UI
        function confirmChangeTopic() {
            openConfirmModal('Change Topic?', 'Are you sure you want to change the topic? Your current progress in this topic will be lost.', () => {
                // When confirmed, navigate to topic selection and clear transient state
                usedWords = [];
                score = 0;
                topicWrongGuesses = 0;
                guessedLetters = [];
                wrongGuesses = 0;
                gameOver = false;
                goToTopics();
            });
        }

        function confirmBackToMenu() {
            openConfirmModal('Back to Menu?', 'Are you sure you want to go back to the main menu? Current progress will be lost.', () => {
                // When confirmed, clear transient state and go to start
                usedWords = [];
                score = 0;
                topicWrongGuesses = 0;
                guessedLetters = [];
                wrongGuesses = 0;
                gameOver = false;
                goToStart();
            });
        }

        // Instructions modal handlers (start-screen compact view)
        function openInstructions() {
            const overlay = document.getElementById('instructionsModal');
            if (!overlay) return;
            overlay.style.display = 'flex';
            overlay.setAttribute('aria-hidden', 'false');

            const modal = overlay.querySelector('.modal');
            const closeBtn = overlay.querySelector('.modal-close');

            // allow CSS transition: add show class on next frame
            requestAnimationFrame(() => modal.classList.add('show'));

            function onOverlayClick(e) {
                if (e.target === overlay) closeInstructions();
            }

            function onKey(e) {
                if (e.key === 'Escape') closeInstructions();
            }

            overlay.addEventListener('click', onOverlayClick);
            document.addEventListener('keydown', onKey);

            // focus close button for accessibility
            if (closeBtn) closeBtn.focus();

            overlay._cleanup = () => {
                overlay.removeEventListener('click', onOverlayClick);
                document.removeEventListener('keydown', onKey);
                if (modal) modal.classList.remove('show');
                delete overlay._cleanup;
            };
        }

        function closeInstructions() {
            const overlay = document.getElementById('instructionsModal');
            if (!overlay) return;
            const modal = overlay.querySelector('.modal');
            // play close animation then hide overlay
            if (modal) modal.classList.remove('show');
            // wait for transition (match CSS 220ms) then hide
            setTimeout(() => {
                overlay.style.display = 'none';
                overlay.setAttribute('aria-hidden', 'true');
                if (overlay._cleanup) overlay._cleanup();
            }, 240);
        }

        function drawHangman() {
            // Use cumulative topicWrongGuesses so the hangman visually represents total mistakes
            const mistakes = typeof topicWrongGuesses === 'number' ? topicWrongGuesses : wrongGuesses;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.lineWidth = 3;
            ctx.strokeStyle = '#8b4513';
            ctx.fillStyle = '#8b4513';

            // Cacti in background
            drawCactus(220, 200);
            drawCactus(30, 210);

            // Ground
            ctx.fillStyle = '#d2691e';
            ctx.fillRect(0, 260, 260, 20);

            // Gallows base
            ctx.fillStyle = '#8b4513';
            ctx.fillRect(70, 260, 30, 20);

            // Gallows vertical post
            ctx.strokeStyle = '#8b4513';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(85, 260);
            ctx.lineTo(85, 30);
            ctx.stroke();

            // Gallows horizontal beam
            ctx.beginPath();
            ctx.moveTo(85, 30);
            ctx.lineTo(180, 30);
            ctx.stroke();

            // Rope
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(180, 30);
            ctx.lineTo(180, 60);
            ctx.stroke();

            // Support beam
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(85, 50);
            ctx.lineTo(120, 30);
            ctx.stroke();

            if (mistakes > 0) {
                // Head
                ctx.beginPath();
                ctx.arc(180, 85, 20, 0, Math.PI * 2);
                ctx.fillStyle = '#f4c2a0';
                ctx.fill();
                ctx.strokeStyle = '#8b4513';
                ctx.lineWidth = 2;
                ctx.stroke();

                // Hair
                ctx.fillStyle = '#ff8c42';
                ctx.beginPath();
                ctx.ellipse(180, 70, 18, 12, 0, 0, Math.PI * 2);
                ctx.fill();

                // Eyes
                ctx.fillStyle = '#fff';
                ctx.beginPath();
                ctx.arc(173, 82, 4, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.arc(187, 82, 4, 0, Math.PI * 2);
                ctx.fill();

                // Pupils
                ctx.fillStyle = '#000';
                ctx.beginPath();
                ctx.arc(173, 83, 2, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.arc(187, 83, 2, 0, Math.PI * 2);
                ctx.fill();

                // Nose
                ctx.strokeStyle = '#8b4513';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(180, 85);
                ctx.lineTo(178, 90);
                ctx.lineTo(180, 90);
                ctx.stroke();

                // Mouth
                ctx.beginPath();
                ctx.arc(180, 92, 6, 0.1 * Math.PI, 0.9 * Math.PI);
                ctx.stroke();
            }

            if (mistakes > 1) {
                // Neck
                ctx.strokeStyle = '#f4c2a0';
                ctx.lineWidth = 8;
                ctx.beginPath();
                ctx.moveTo(180, 105);
                ctx.lineTo(180, 115);
                ctx.stroke();

                // Body with blue shirt
                ctx.fillStyle = '#4a90e2';
                ctx.fillRect(155, 115, 50, 60);
                
                // Shirt details
                ctx.fillStyle = '#357abd';
                ctx.fillRect(155, 115, 50, 8);
                ctx.fillRect(155, 135, 50, 4);
                ctx.fillRect(155, 155, 50, 4);

                // Body outline
                ctx.strokeStyle = '#2c5f8d';
                ctx.lineWidth = 2;
                ctx.strokeRect(155, 115, 50, 60);
            }

            if (mistakes > 2) {
                // Left arm
                ctx.strokeStyle = '#4a90e2';
                ctx.lineWidth = 10;
                ctx.beginPath();
                ctx.moveTo(155, 125);
                ctx.lineTo(125, 150);
                ctx.stroke();

                // Left hand
                ctx.fillStyle = '#f4c2a0';
                ctx.beginPath();
                ctx.arc(125, 150, 6, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = '#8b4513';
                ctx.lineWidth = 1.5;
                ctx.stroke();
            }

            if (mistakes > 3) {
                // Right arm
                ctx.strokeStyle = '#4a90e2';
                ctx.lineWidth = 10;
                ctx.beginPath();
                ctx.moveTo(205, 125);
                ctx.lineTo(235, 150);
                ctx.stroke();

                // Right hand
                ctx.fillStyle = '#f4c2a0';
                ctx.beginPath();
                ctx.arc(235, 150, 6, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = '#8b4513';
                ctx.lineWidth = 1.5;
                ctx.stroke();
            }

            if (mistakes > 4) {
                // Left leg
                ctx.strokeStyle = '#2c2c2c';
                ctx.lineWidth = 12;
                ctx.beginPath();
                ctx.moveTo(168, 175);
                ctx.lineTo(155, 220);
                ctx.stroke();

                // Left foot
                ctx.fillStyle = '#1a1a1a';
                ctx.fillRect(148, 220, 18, 8);
            }

            if (mistakes > 5) {
                // Right leg
                ctx.strokeStyle = '#2c2c2c';
                ctx.lineWidth = 12;
                ctx.beginPath();
                ctx.moveTo(192, 175);
                ctx.lineTo(205, 220);
                ctx.stroke();

                // Right foot
                ctx.fillStyle = '#1a1a1a';
                ctx.fillRect(198, 220, 18, 8);

                // X X eyes
                ctx.strokeStyle = '#000';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(169, 79);
                ctx.lineTo(177, 87);
                ctx.moveTo(177, 79);
                ctx.lineTo(169, 87);
                ctx.stroke();

                ctx.beginPath();
                ctx.moveTo(183, 79);
                ctx.lineTo(191, 87);
                ctx.moveTo(191, 79);
                ctx.lineTo(183, 87);
                ctx.stroke();

                // Sad mouth
                ctx.beginPath();
                ctx.arc(180, 98, 6, 1.1 * Math.PI, 1.9 * Math.PI);
                ctx.stroke();
            }
        }

        // If the page was reloaded, clear per-topic high scores in localStorage
        function clearHighScoresOnReload() {
            try {
                const navEntries = performance.getEntriesByType ? performance.getEntriesByType('navigation') : null;
                const isReload = (navEntries && navEntries.length && navEntries[0].type === 'reload') ||
                    (performance.navigation && performance.navigation.type === 1);

                if (isReload) {
                    Object.keys(topicWords).forEach(topic => {
                        const key = `hangman_highscore_${topic}`;
                        localStorage.removeItem(key);
                    });
                    // Update UI if necessary
                    renderHighScoreContainer();
                }
            } catch (e) {
                // non-fatal — leave high scores untouched on errors
                console.warn('Could not detect reload to clear highs:', e);
            }
        }

        // Run the reload check now (clears highs only when the user refreshed the page)
        clearHighScoresOnReload();

        function drawCactus(x, y) {
            ctx.fillStyle = '#2d8659';
            ctx.fillRect(x, y, 15, 35);
            ctx.fillRect(x - 8, y + 8, 8, 12);
            ctx.fillRect(x + 15, y + 12, 8, 12);
        }

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            // Check if we're on the name input screen
            if (document.getElementById('nameScreen').style.display === 'block') {
                if (e.key === 'Enter') {
                    startGameWithName();
                }
                return;
            }
            
            if (gameOver) return;
            const letter = e.key.toUpperCase();
            if (letter.length === 1 && letter.match(/[A-Z]/)) {
                const button = document.getElementById(`key-${letter}`);
                if (button && !button.disabled) {
                    guessLetter(letter);
                }
            }
        });