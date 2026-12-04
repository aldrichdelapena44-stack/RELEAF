/**
 * RELEAF
 * Shared Input Validation
 */


/**
 * Original Android-compatible profile name pattern.
 *
 * Java's default whitespace class is represented explicitly
 * to avoid accepting additional Unicode whitespace in JS.
 */

export const PROFILE_NAME_PATTERN =
  /^[A-Za-z \t\n\v\f\r.'-]+$/;


/**
 * Preserve the behavior of Java String.trim().
 */

export function normalizeProfileName(value) {

  if (typeof value !== "string") {
    return "";
  }

  return value.replace(
    /^[\x00-\x20]+|[\x00-\x20]+$/g,
    ""
  );

}


/**
 * Validate the profile name before saving.
 */

export function validateProfileName(rawValue) {

  const value = normalizeProfileName(rawValue);

  if (value.length === 0) {

    return {
      valid: false,
      value,
      message: "Please enter your name"
    };
  }

  if (!PROFILE_NAME_PATTERN.test(value)) {

    return {
      valid: false,
      value,
      message: "Please enter a valid name"
    };
  }

  return {
    valid: true,
    value,
    message: ""
  };

}
