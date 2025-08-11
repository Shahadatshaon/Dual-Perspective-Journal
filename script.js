// script.js
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const addBtn = document.getElementById('addBtn');
    const perspectiveSelect = document.getElementById('perspective');
    const newMessageInput = document.getElementById('newMessage');
    const conversationDiv = document.getElementById('conversation');
    const footerText = document.getElementById('footerText');
    
    // Initial sample messages
    const initialMessages = [
        { perspective: 'him', content: 'Connection established. This secure channel is ready for our dialogue.' },
        { perspective: 'me', content: 'Authentication confirmed. I appreciate having this private space.' },
        { perspective: 'him', content: 'The separation of perspectives helps clarify our thoughts.' },
        { perspective: 'me', content: 'This journal provides the perfect environment for honest conversation.' },
        { perspective: 'him', content: 'We should discuss the event from last Tuesday - I have new insights.' }
    ];
    
    // Add initial messages
    initialMessages.forEach(msg => {
        addMessageToUI(msg.perspective, msg.content);
    });
    
    // Update footer with initial count
    updateFooter();
    
    // Add a new message to the conversation
    function addMessage() {
        const perspective = perspectiveSelect.value;
        const messageText = newMessageInput.value.trim();
        
        if (!messageText) return;
        
        addMessageToUI(perspective, messageText);
        newMessageInput.value = '';
    }
    
    // Add message to UI
    function addMessageToUI(perspective, messageText) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${perspective}`;
        
        const now = new Date();
        const dateString = now.toISOString().split('T')[0];
        const timeString = now.toTimeString().split(' ')[0];
        const timestamp = `${dateString} ${timeString}`;
        
        const icon = perspective === 'me' ? 'fa-user' : 'fa-user-secret';
        const name = perspective === 'me' ? 'ME' : 'HIM';
        
        messageDiv.innerHTML = `
            <div class="message-header">
                <i class="fas ${icon}"></i> ${name} 
                <span class="timestamp">${timestamp}</span>
            </div>
            <div class="message-content">${messageText}</div>
        `;
        
        conversationDiv.appendChild(messageDiv);
        
        // Update footer
        updateFooter();
        
        // Scroll to bottom
        conversationDiv.scrollTop = conversationDiv.scrollHeight;
    }
    
    // Update footer with current stats
    function updateFooter() {
        const now = new Date();
        const dateString = now.toISOString().split('T')[0];
        const timeString = now.toTimeString().split(' ')[0];
        const entryCount = conversationDiv.children.length;
        
        footerText.textContent = `SYSTEM STATUS: ACTIVE | ENTRY COUNT: ${entryCount} | LAST UPDATE: ${dateString} ${timeString}`;
    }
    
    // Event Listeners
    addBtn.addEventListener('click', addMessage);
    
    // Handle Enter key in message input
    newMessageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addMessage();
        }
    });
    
    // Initial scroll to bottom
    conversationDiv.scrollTop = conversationDiv.scrollHeight;
});