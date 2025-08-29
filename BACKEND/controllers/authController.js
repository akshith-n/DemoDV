const forgotPasswordService = require('../services/forgotPasswordService');

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const token = await forgotPasswordService.generateResetToken(email);
    // Send email with token (implement email logic)
    res.json({ message: 'Reset link sent if email exists.' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};