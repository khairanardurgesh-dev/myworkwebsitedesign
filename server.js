const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/', (req, res) => {
  res.render('index', {
    title: 'Premium Properties - Leading Real Estate Developers in India',
    page: 'home'
  });
});

app.get('/properties', (req, res) => {
  res.render('properties', {
    title: 'Our Properties - Premium Real Estate in India',
    page: 'properties'
  });
});

app.get('/property/:id', (req, res) => {
  res.render('property-detail', {
    title: 'Property Details - Premium Real Estate',
    page: 'property',
    propertyId: req.params.id
  });
});

app.get('/about', (req, res) => {
  res.render('about', {
    title: 'About Us - Leading Real Estate Developers',
    page: 'about'
  });
});

app.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Contact Us - Get in Touch',
    page: 'contact'
  });
});

// Handle contact form submission
app.post('/contact', (req, res) => {
  const { name, email, phone, message } = req.body;
  // Here you would typically save to database or send email
  console.log('Contact form submission:', { name, email, phone, message });
  res.redirect('/contact?success=true');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
