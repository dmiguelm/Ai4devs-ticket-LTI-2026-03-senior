import { body, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

export const validateCandidate = [
  body('firstName').trim().notEmpty().withMessage('First name is required'),
  body('lastName').trim().notEmpty().withMessage('Last name is required'),
  body('email').trim().isEmail().withMessage('Valid email is required'),
  body('phone').trim().notEmpty().withMessage('Phone is required'),
  body('address').trim().notEmpty().withMessage('Address is required'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

export const validateWorkExperience = [
  body('workExperiences').isArray({ min: 1 }).withMessage('At least one work experience is required'),
  body('workExperiences.*.company').trim().notEmpty().withMessage('Company is required'),
  body('workExperiences.*.city').trim().notEmpty().withMessage('City is required'),
  body('workExperiences.*.position').trim().notEmpty().withMessage('Position is required'),
  body('workExperiences.*.startDate').isISO8601().withMessage('Valid start date is required'),
  body('workExperiences.*.endDate').optional({ nullable: true }).isISO8601().withMessage('End date must be valid'),
  body('workExperiences.*.description').optional().trim(),
];
