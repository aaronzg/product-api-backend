import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";

export const handleInputErrors = (req: Request, res: Response, next: NextFunction) => {
  // Recuperar erorres
  let errors = validationResult(req)
  // Ver si hay algun error
  if (!errors.isEmpty()) res.status(400).json({ errors: errors.array() }) // bad request

  next()
}
