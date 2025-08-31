// validate(schema, 'body' | 'query' | 'params')
export function validate(schema, location = "body") {
  return async (req, res, next) => {
    try {
      const value = await schema.validate(req[location], {
        abortEarly: false,
        stripUnknown: true,
      });
      req[location] = value;
      return next();
    } catch (err) {
      return res.status(422).json({
        success: false,
        message: "Validation error",
        errors: err.errors || ["Invalid input"],
      });
    }
  };
}
