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
    super(
      el instanceof HTMLFormElement ? el : (
        (internalForm.replaceChildren(el.cloneNode(true)), internalForm)
      ),
    );

    traverseAttributes(MutationType.SERIALIZE, [el], { formData: this });
  }
}
