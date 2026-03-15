const express = require('express');
const router = express.Router();
const path = require('path');

// Landing Page
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/landing.html'));
});

// Login Page
router.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/login.html'));
});

// Lot Inquiry / Appointment Scheduling (public)
router.get('/inquiry', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/inquiry.html'));
});

// Resident Portal
router.get('/resident/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/resident-dashboard.html'));
});

router.get('/resident/billing', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/resident-billing.html'));
});

router.get('/resident/incidents', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/resident-incidents.html'));
});

router.get('/resident/profile', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/resident-profile.html'));
});

// Admin Dashboard
router.get('/admin/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/admin-dashboard.html'));
});

// Admin Residents
router.get('/admin/residents', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/admin-residents.html'));
});

// Admin Billing
router.get('/admin/billing', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/admin-billing.html'));
});

// Admin Appointments
router.get('/admin/appointments', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/admin-appointments.html'));
});

// Admin Incidents
router.get('/admin/incidents', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/admin-incidents.html'));
});

// Admin Announcements
router.get('/admin/announcements', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/admin-announcements.html'));
});

// Admin Settings
router.get('/admin/settings', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/admin-settings.html'));
});

// Mock login POST - no authentication, just redirect
router.post('/login', (req, res) => {
  const { role } = req.body;
  if (role === 'admin') {
    res.redirect('/admin/dashboard');
  } else {
    res.redirect('/resident/dashboard');
  }
});

module.exports = router;