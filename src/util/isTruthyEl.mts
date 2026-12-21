/**
 * Determines whether an element has a meaningful value.
 *
 * For checkboxes and radio buttons, checks whether the control is checked.
 * For file inputs, checks whether any files are selected.
 * For image inputs, checks whether a source is set.
 * For other elements, checks their value.
 */
export const isTruthyEl = (el: any) =>
  "type" in el ?
    el.type === "checkbox" || el.type === "radio" ? el.checked
    : el.type === "file" ? el.files?.length
    : el.type === "image" ? el.src
    : el.value
  : "checked" in el ? el.checked
  : "files" in el ? el.files?.length
  : "src" in el ? el.src
  : el.value;
