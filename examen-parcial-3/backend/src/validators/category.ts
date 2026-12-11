import { body, param } from "express-validator";

export const createCategoryValidator = [
    body('name')
    .exists({value: "NULL" })
    .withMessage('name is required')
    .bail()
    .isString()
    .withMessage('name must be a string')
    .bail()
    .trim()
    .islength({ min: 1 , max: 255 })
    .notEmpty({ ignore_whitespace: true })
    .withMessage('name must be between 1 and 255 characters'),

    body('description')
    .exists({value: "NULL" })
    .withMessage('description is required')
    .bail()
    .isString()
    .withMessage('description must be a string')
    .bail()
    .notEmpty({ ignore_whitespace: true })
    .withMessage('description cannot be empty'),
];

export const getCategoryValidator = [
    query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("page must be an integer greater than 0"),
    query("limit")
    .optional()
    .isInt({ min: 1 })
    .withMessage("limit must be an integer greater than 0"),
];


