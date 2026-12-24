import { MutationType } from "../data.mts";
import { traverseAttributes } from "../runtime/traverseAttributes.mts";

const internalForm = document.createElement("form");

/**
 * Creates form data from an element and its associated form controls.
 *
 * When given a form, collects its form data directly. For other elements,
 * collects form data from their cloned contents.
 *
 * Applies KEML's serialization rules to the original element and includes
 * the resulting values in the form data.
 */
export class K_FormData extends FormData {
  constructor(el: Element) {
    let form: HTMLFormElement,
      child: HTMLFormElement,
      forms: HTMLFormElement[] = [],
      clone: Element;

    if (el instanceof HTMLFormElement) {
      form = el;
    } else {
      clone = el.cloneNode(true);

      for (child of clone.querySelectorAll("form")) {
        forms.push(child);
        child.replaceWith(...child.childNodes);
      }

      internalForm.replaceChildren(clone);

      form = internalForm;
    }

    super(form);

    traverseAttributes(MutationType.SERIALIZE, [form], { formData: this });
    traverseAttributes(MutationType.SERIALIZE, forms, { formData: this });
  }
}
