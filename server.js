const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Contact form API
app.post('/api/contact', (req, res) => {
    const { name, phone, message } = req.body;
    
    // Here you can add email sending, save to database, etc.
    console.log(`New Contact Form Submission:
    Name: ${name}
    Phone: ${phone}
    Message: ${message}
    Time: ${new Date()}`);
    
    // Simulate WhatsApp notification
    console.log(`📱 WhatsApp message would be sent to: +917398543210`);
    
    res.json({ 
        success: true, 
        message: 'Message received! We will contact you soon.' 
    });
});

// Chatbot API (AI simulation)
app.post('/api/chatbot', (req, res) => {
    const userMessage = req.body.message.toLowerCase();
    
    const responses = {
        'hello': 'Namaste! 🙏 Welcome to Agriculture Department Kanpur. How can I help you today?',
        'hi': 'Namaste! 🙏 How can I assist you with agriculture related queries?',
        'seed': '🌱 We provide high-quality seeds for Wheat, Rice, Sugarcane, Mustard and more. Visit our office for details.',
        'fertilizer': '💊 We have Urea, DAP, NPK, and organic fertilizers available at subsidized rates.',
        'scheme': '📋 Government schemes: PM-KISAN, Kisan Credit Card, Fasal Bima Yojana. Want details on any?',
        'weather': '☁️ For weather updates, please check your local weather forecast or visit imd.gov.in',
        'contact': '📞 You can call Ashish Singh Solanki directly at +91 7398543210',
        'location': '📍 Agriculture Department, Kanpur, Uttar Pradesh',
        'default': 'Thank you for your message! For immediate assistance, call +91 7398543210 or WhatsApp us.'
    };
    
    let response = responses['default'];
    for (let key in responses) {
        if (userMessage.includes(key)) {
            response = responses[key];
            break;
        }
    }
    
    res.json({ 
        success: true, 
        reply: response 
    });
});

app.listen(PORT, () => {
    console.log(`✅ Server running at: http://localhost:${PORT}`);
});