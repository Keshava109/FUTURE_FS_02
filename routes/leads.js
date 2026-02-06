const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Lead = require('../models/Lead');
const auth = require('../middleware/auth');

// @route   GET /api/leads
// @desc    Get all leads with optional filters
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { status, source, priority, search, sortBy, order } = req.query;
    
    // Build filter object
    let filter = {};
    
    if (status) filter.status = status;
    if (source) filter.source = source;
    if (priority) filter.priority = priority;
    
    // Search functionality
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Build sort object
    let sort = {};
    if (sortBy) {
      sort[sortBy] = order === 'asc' ? 1 : -1;
    } else {
      sort.createdAt = -1; // Default: newest first
    }
    
    const leads = await Lead.find(filter)
      .sort(sort)
      .populate('assignedTo', 'name email');
    
    res.json(leads);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/leads/stats
// @desc    Get lead statistics
// @access  Private
router.get('/stats', auth, async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();
    const newLeads = await Lead.countDocuments({ status: 'new' });
    const contactedLeads = await Lead.countDocuments({ status: 'contacted' });
    const qualifiedLeads = await Lead.countDocuments({ status: 'qualified' });
    const convertedLeads = await Lead.countDocuments({ status: 'converted' });
    const lostLeads = await Lead.countDocuments({ status: 'lost' });
    
    // Calculate conversion rate
    const conversionRate = totalLeads > 0 
      ? ((convertedLeads / totalLeads) * 100).toFixed(2) 
      : 0;
    
    // Get leads by source
    const leadsBySource = await Lead.aggregate([
      {
        $group: {
          _id: '$source',
          count: { $sum: 1 }
        }
      }
    ]);
    
    // Calculate total estimated value
    const totalValue = await Lead.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: '$estimatedValue' }
        }
      }
    ]);
    
    res.json({
      totalLeads,
      newLeads,
      contactedLeads,
      qualifiedLeads,
      convertedLeads,
      lostLeads,
      conversionRate: parseFloat(conversionRate),
      leadsBySource,
      totalEstimatedValue: totalValue[0]?.total || 0
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/leads/:id
// @desc    Get single lead by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id).populate('assignedTo', 'name email');
    
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    res.json(lead);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Lead not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/leads
// @desc    Create a new lead
// @access  Private
router.post(
  '/',
  [
    auth,
    body('name', 'Name is required').trim().notEmpty(),
    body('email', 'Please include a valid email').isEmail().normalizeEmail()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, email, phone, company, source, message, priority, estimatedValue } = req.body;
      
      const newLead = new Lead({
        name,
        email,
        phone,
        company,
        source,
        message,
        priority,
        estimatedValue,
        assignedTo: req.user.id
      });
      
      const lead = await newLead.save();
      res.status(201).json(lead);
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// @route   PUT /api/leads/:id
// @desc    Update a lead
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const { name, email, phone, company, source, status, priority, message, estimatedValue, assignedTo } = req.body;
    
    // Build update object
    const updateFields = {};
    if (name) updateFields.name = name;
    if (email) updateFields.email = email;
    if (phone) updateFields.phone = phone;
    if (company) updateFields.company = company;
    if (source) updateFields.source = source;
    if (status) {
      updateFields.status = status;
      if (status === 'contacted') {
        updateFields.lastContactedAt = Date.now();
      }
      if (status === 'converted') {
        updateFields.convertedAt = Date.now();
      }
    }
    if (priority) updateFields.priority = priority;
    if (message) updateFields.message = message;
    if (estimatedValue !== undefined) updateFields.estimatedValue = estimatedValue;
    if (assignedTo) updateFields.assignedTo = assignedTo;
    
    let lead = await Lead.findById(req.params.id);
    
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { $set: updateFields },
      { new: true, runValidators: true }
    ).populate('assignedTo', 'name email');
    
    res.json(lead);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Lead not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/leads/:id
// @desc    Delete a lead
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    await Lead.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'Lead removed successfully' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Lead not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/leads/:id/notes
// @desc    Add a note to a lead
// @access  Private
router.post(
  '/:id/notes',
  [
    auth,
    body('content', 'Note content is required').trim().notEmpty()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const lead = await Lead.findById(req.params.id);
      
      if (!lead) {
        return res.status(404).json({ message: 'Lead not found' });
      }
      
      const newNote = {
        content: req.body.content,
        createdBy: req.user.email || 'Admin'
      };
      
      lead.notes.unshift(newNote);
      await lead.save();
      
      res.json(lead);
    } catch (err) {
      console.error(err.message);
      if (err.kind === 'ObjectId') {
        return res.status(404).json({ message: 'Lead not found' });
      }
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// @route   DELETE /api/leads/:leadId/notes/:noteId
// @desc    Delete a note from a lead
// @access  Private
router.delete('/:leadId/notes/:noteId', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.leadId);
    
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    // Find and remove the note
    lead.notes = lead.notes.filter(note => note._id.toString() !== req.params.noteId);
    
    await lead.save();
    
    res.json(lead);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
