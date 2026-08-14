import Joi from 'joi';

// Product Joi Validation Schema
export const productJoiSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required().messages({
    'string.empty': 'Product name is required',
    'string.min': 'Product name must be at least 2 characters'
  }),
  subtitle: Joi.string().trim().min(2).max(150).required().messages({
    'string.empty': 'Product subtitle is required'
  }),
  category: Joi.string().valid('Tech', 'UI/UX Design', 'Accessories', 'Smart Devices', 'Software').required().messages({
    'any.only': 'Invalid product category'
  }),
  price: Joi.number().min(0).required().messages({
    'number.min': 'Price cannot be negative',
    'number.base': 'Price must be a valid number'
  }),
  description: Joi.string().trim().min(5).required().messages({
    'string.empty': 'Description is required'
  }),
  stock: Joi.number().min(0).default(10),
  rating: Joi.number().min(1).max(5).default(4.8),
  tags: Joi.any(),
  features: Joi.any(),
  imageUrl: Joi.string().optional().allow('')
});

// Inquiry Joi Validation Schema
export const inquiryJoiSchema = Joi.object({
  name: Joi.string().trim().min(2).required().messages({
    'string.empty': 'Name is required'
  }),
  email: Joi.string().trim().email().required().messages({
    'string.email': 'Valid email address is required'
  }),
  subject: Joi.string().trim().min(3).required().messages({
    'string.empty': 'Subject is required'
  }),
  message: Joi.string().trim().min(5).required().messages({
    'string.empty': 'Message is required'
  })
});

// Login Joi Validation Schema
export const loginJoiSchema = Joi.object({
  username: Joi.string().trim().min(3).required().messages({
    'string.empty': 'Username is required',
    'string.min': 'Username must be at least 3 characters'
  }),
  password: Joi.string().trim().min(4).required().messages({
    'string.empty': 'Password is required'
  })
});

// Validation Middlewares
export const validateProduct = (req, res, next) => {
  let bodyToValidate = { ...req.body };
  if (typeof bodyToValidate.tags === 'string') {
    try { bodyToValidate.tags = JSON.parse(bodyToValidate.tags); } catch { bodyToValidate.tags = bodyToValidate.tags.split(','); }
  }
  if (typeof bodyToValidate.features === 'string') {
    try { bodyToValidate.features = JSON.parse(bodyToValidate.features); } catch { bodyToValidate.features = bodyToValidate.features.split(','); }
  }
  if (bodyToValidate.price) bodyToValidate.price = Number(bodyToValidate.price);
  if (bodyToValidate.stock) bodyToValidate.stock = Number(bodyToValidate.stock);
  if (bodyToValidate.rating) bodyToValidate.rating = Number(bodyToValidate.rating);

  const { error, value } = productJoiSchema.validate(bodyToValidate, { abortEarly: false });
  if (error) {
    const errorDetails = error.details.map(detail => detail.message);
    return res.status(400).json({
      success: false,
      message: 'Joi Validation Error',
      errors: errorDetails
    });
  }
  req.validatedBody = value;
  next();
};

export const validateInquiry = (req, res, next) => {
  const { error, value } = inquiryJoiSchema.validate(req.body, { abortEarly: false });
  if (error) {
    const errorDetails = error.details.map(detail => detail.message);
    return res.status(400).json({
      success: false,
      message: 'Joi Validation Error',
      errors: errorDetails
    });
  }
  req.validatedBody = value;
  next();
};

export const validateLogin = (req, res, next) => {
  const { error, value } = loginJoiSchema.validate(req.body, { abortEarly: false });
  if (error) {
    const errorDetails = error.details.map(detail => detail.message);
    return res.status(400).json({
      success: false,
      message: 'Joi Login Validation Error',
      errors: errorDetails
    });
  }
  req.validatedBody = value;
  next();
};
