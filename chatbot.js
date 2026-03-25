/**
 * Chatbot Logic for Marvel Assistant
 */

const chatbotResponses = {
    "iron man": "Tony Stark is a genius, billionaire, playboy, philanthropist who built a high-tech suit of armor to fight for world peace.",
    "iron": "Tony Stark is a genius, billionaire, playboy, philanthropist who built a high-tech suit of armor to fight for world peace.",
    "spider-man": "Peter Parker is a friendly neighborhood hero who gained spider-like abilities after being bitten by a radioactive spider.",
    "spiderman": "Peter Parker is a friendly neighborhood hero who gained spider-like abilities after being bitten by a radioactive spider.",
    "thor": "The God of Thunder and son of Odin, Thor wields the mighty hammer Mjolnir to protect Midgard and Asgard.",
    "captain america": "Steve Rogers is the first Avenger, a Super Soldier who fought in WWII and now leads the team with honor and courage.",
    "movies": "You can find all the blockbuster Marvel movies in our 'Movies' section. From Iron Man to Avengers: Endgame, we have it all!",
    "comics": "Marvel's rich history began with comics. Check out our 'Comics' section to see iconic issues like Amazing Fantasy #15.",
    "games": "Experience the Marvel Universe interactively! Visit our 'Games' section to see titles like Marvel's Spider-Man 2 and Marvel SNAP.",
    "characters": "Explore the vast roster of Marvel heroes and villains in our 'Characters' section. There are over 40+ legends to discover!",
    "news": "Stay updated with the latest happenings in the Marvel Cinematic Universe in our 'News' section.",
    "help": "I can tell you about Iron Man, Spider-Man, Thor, Captain America, or info about our Movies, Comics, and Games sections. Just type a keyword!",
    "hello": "Hello! I am your Marvel Assistant. How can I help you today?",
    "hi": "Hi there! Ready to explore the Marvel Universe? Ask me anything!",
};

document.addEventListener('DOMContentLoaded', () => {
    const chatbotContainer = document.getElementById('chatbot-container');
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const closeChatbot = document.getElementById('close-chatbot');
    const chatbotInput = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('send-chatbot-msg');
    const messagesContainer = document.getElementById('chatbot-messages');

    // Toggle Chatbot
    chatbotToggle.addEventListener('click', () => {
        chatbotContainer.classList.toggle('active');
        if (chatbotContainer.classList.contains('active')) {
            chatbotInput.focus();
        }
    });

    closeChatbot.addEventListener('click', () => {
        chatbotContainer.classList.remove('active');
    });

    // Send Message
    const sendMessage = () => {
        const text = chatbotInput.value.trim();
        if (!text) return;

        // Add user message
        addMessage(text, 'user');
        chatbotInput.value = '';

        // Bot thinking effect
        setTimeout(() => {
            const response = getResponse(text);
            addMessage(response, 'bot', true);
        }, 600);
    };

    sendBtn.addEventListener('click', sendMessage);
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    function getResponse(text) {
        const lowerText = text.toLowerCase();
        for (const key in chatbotResponses) {
            if (lowerText.includes(key)) {
                return chatbotResponses[key];
            }
        }
        return "Sorry, I didn't understand that. Try asking about 'Iron Man', 'Movies', or 'Comics'.";
    }

    const scrollToBottom = () => {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    };

    function addMessage(text, sender, isTyping = false) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;
        
        if (isTyping) {
            msgDiv.textContent = '';
            messagesContainer.appendChild(msgDiv);
            
            let i = 0;
            const typeEffect = setInterval(() => {
                if (i < text.length) {
                    msgDiv.textContent += text.charAt(i);
                    i++;
                    scrollToBottom();
                } else {
                    clearInterval(typeEffect);
                    scrollToBottom();
                }
            }, 20);
        } else {
            msgDiv.textContent = text;
            messagesContainer.appendChild(msgDiv);
            scrollToBottom();
        }
    }
});
