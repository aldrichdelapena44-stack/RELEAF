import test from "node:test";
import assert from "node:assert/strict";

import {

  normalizeProfileName,
  validateProfileName

} from "../js/utils/validation.mjs";


test("Profile name validation preserves accepted name formats", () => {

  const names = [

    "Juan",
    "Juan Dela Cruz",
    "Maria L.",
    "Anne-Marie",
    "Patrick O'Neil"

  ];

  for (const name of names) {

    const result = validateProfileName(
      `  ${name}  `
    );

    assert.equal(
      result.valid,
      true
    );

    assert.equal(
      result.value,
      name
    );

    assert.equal(
      result.message,
      ""
    );

  }

});


test("Empty profile names are not saved as valid names", () => {

  for (const value of [

    "",
    "   ",
    "\t\n",
    null,
    undefined

  ]) {

    const result = validateProfileName(value);

    assert.equal(
      result.valid,
      false
    );

    assert.equal(
      result.message,
      "Please enter your name"
    );

  }

});


test("Profile validation rejects unsupported source formats", () => {

  const names = [

    "Juan123",
    "Juan@Home",
    "<script>",
    "Juan_Example",
    "José",
    "Juan\u00A0Cruz"

  ];

  for (const name of names) {

    const result = validateProfileName(name);

    assert.equal(
      result.valid,
      false,
      name
    );

    assert.equal(
      result.message,
      "Please enter a valid name"
    );

  }

  assert.equal(

    normalizeProfileName("  Juan  "),

    "Juan"

  );

});
