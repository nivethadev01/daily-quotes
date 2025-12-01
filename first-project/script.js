
let quotes = [
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill"
    },
    {
        text: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt"
    },
    {
        text: "It does not matter how slowly you go as long as you do not stop.",
        author: "Confucius"
    },
    {
        text: "Everything you've ever wanted is on the other side of fear.",
        author: "George Addair"
    },
    {
        text: "Believe in yourself. You are braver than you think, more talented than you know, and capable of more than you imagine.",
        author: "Roy T. Bennett"
    },
    {
        text: "I learned that courage was not the absence of fear, but the triumph over it.",
        author: "Nelson Mandela"
    },
    {
        text: "The only impossible journey is the one you never begin.",
        author: "Tony Robbins"
    },
    {
        text: "Your limitation—it's only your imagination.",
        author: "Anonymous"
    },
    {
        text: "Great things never come from comfort zones.",
        author: "Anonymous"
    },
    {
        text: "Dream it. Wish it. Do it.",
        author: "Anonymous"
    },
    {
        text: "Success doesn't just find you. You have to go out and get it.",
        author: "Anonymous"
    },
    {
        text: "The harder you work for something, the greater you'll feel when you achieve it.",
        author: "Anonymous"
    },
    {
        text: "Don't stop when you're tired. Stop when you're done.",
        author: "Anonymous"
    },
    {
        text: "Wake up with determination. Go to bed with satisfaction.",
        author: "Anonymous"
    },
    {
        text: "Do something today that your future self will thank you for.",
        author: "Anonymous"
    },
    {
        text: "Little things make big days.",
        author: "Anonymous"
    },
    {
        text: "It's going to be hard, but hard does not mean impossible.",
        author: "Anonymous"
    },
    {
        text: "Don't wait for opportunity. Create it.",
        author: "Anonymous"
    }
];


const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const newQuoteBtn = document.getElementById('newQuoteBtn');
const customQuoteInput = document.getElementById('customQuoteInput');
const customAuthorInput = document.getElementById('customAuthorInput');
const addQuoteBtn = document.getElementById('addQuoteBtn');
const feedbackMessage = document.getElementById('feedbackMessage');


let lastQuoteIndex = -1;



/**
 * Get a random quote from the quotes array
 * Ensures the same quote is not shown twice in a row
 * @returns {Object} A quote object with text and author properties
 */
function getRandomQuote() {
    // If there's only one quote, return it
    if (quotes.length === 1) {
        return quotes[0];
    }

    let randomIndex;
    
    // Generate random index until we get a different one from last time
    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === lastQuoteIndex && quotes.length > 1);
    
    // Update last quote index
    lastQuoteIndex = randomIndex;
    
    return quotes[randomIndex];
}

/**
 * Display a quote on the page
 * @param {Object} quote - The quote object to display
 */
function displayQuote(quote) {
    // Add a slight delay for smooth animation
    quoteText.style.opacity = '0';
    quoteAuthor.style.opacity = '0';
    
    setTimeout(() => {
        quoteText.textContent = quote.text;
        quoteAuthor.textContent = `- ${quote.author}`;
        quoteText.style.opacity = '1';
        quoteAuthor.style.opacity = '1';
    }, 200);
}

/**
 * Handle the "New Quote" button click
 * Displays a random quote from the array
 */
function handleNewQuote() {
    const randomQuote = getRandomQuote();
    displayQuote(randomQuote);
}

/**
 * Validate if a string is not empty after trimming whitespace
 * @param {string} str - The string to validate
 * @returns {boolean} True if string is not empty, false otherwise
 */
function isValidString(str) {
    return str && str.trim().length > 0;
}

/**
 * Display a feedback message to the user
 * @param {string} message - The message to display
 * @param {string} type - The type of message ('success' or 'error')
 */
function showFeedback(message, type) {
    feedbackMessage.textContent = message;
    feedbackMessage.className = `feedback-message show ${type}`;
    
    // Hide the message after 3 seconds
    setTimeout(() => {
        feedbackMessage.classList.remove('show');
    }, 3000);
}

/**
 * Add a custom quote to the quotes array
 * Validates input and provides feedback to the user
 */
function handleAddCustomQuote() {
    const customQuote = customQuoteInput.value.trim();
    const customAuthor = customAuthorInput.value.trim();
    
    // Validate that the quote is not empty
    if (!isValidString(customQuote)) {
        showFeedback('Please enter a quote!', 'error');
        return;
    }
    
    // Check if quote already exists (case-insensitive comparison)
    const quoteExists = quotes.some(
        q => q.text.toLowerCase() === customQuote.toLowerCase()
    );
    
    if (quoteExists) {
        showFeedback('This quote already exists!', 'error');
        return;
    }
    
    // Create new quote object
    const newQuote = {
        text: customQuote,
        author: customAuthor || 'Anonymous' // Use 'Anonymous' if no author provided
    };
    
    // Add the new quote to the array
    quotes.push(newQuote);
    
    // Clear input fields
    customQuoteInput.value = '';
    customAuthorInput.value = '';
    
    // Show success message
    showFeedback('Quote added successfully! 🎉', 'success');
    
    // Display the newly added quote
    displayQuote(newQuote);
    lastQuoteIndex = quotes.length - 1;
}

/**
 * Handle Enter key press in input fields
 * @param {KeyboardEvent} event - The keyboard event
 */
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        handleAddCustomQuote();
    }
}


// Add click event listener to "New Quote" button
newQuoteBtn.addEventListener('click', handleNewQuote);

// Add click event listener to "Add Quote" button
addQuoteBtn.addEventListener('click', handleAddCustomQuote);

// Add Enter key support for custom quote input
customQuoteInput.addEventListener('keypress', handleKeyPress);
customAuthorInput.addEventListener('keypress', handleKeyPress);



/**
 * Initialize the application
 * Display a random quote when the page loads
 */
function init() {
    // Display a random quote on page load
    const initialQuote = getRandomQuote();
    displayQuote(initialQuote);
}

// Run initialization when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    // DOM is already loaded
    init();
}
