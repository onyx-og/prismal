import { RefObject, useEffect, useRef } from "react";

/**
 * @typedef {object} FieldAccess
 * @description How the hook reads and writes a field's value, and how it
 * turns the component's `value` prop into that same form for comparison.
 */
export interface FieldAccess<E, V, P> {
    read: (el: E) => V;
    write: (el: E, value: V) => void;
    fromProp: (prop: P) => V;
    equal?: (a: V, b: V) => boolean;
}

type ValueField = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

/** The default access: the field's `value` as a string. */
export const textAccess: FieldAccess<ValueField, string, string | number | null | undefined> = {
    read: (el) => el.value,
    write: (el, value) => { el.value = value; },
    fromProp: (prop) => prop == null ? "" : String(prop)
};

/** Access for checkboxes: the field's `checked` state. */
export const checkedAccess: FieldAccess<HTMLInputElement, boolean, boolean | undefined> = {
    read: (el) => el.checked,
    write: (el, value) => { el.checked = value; },
    fromProp: (prop) => !!prop
};

/**
 * @function useReportedValue
 * @description Keeps an uncontrolled native field and its parent in agreement.
 *
 * - On mount, the field may already hold a value the parent never gave it:
 *   the browser restores form state on back/forward navigation, and autofill
 *   can fill fields too. When the DOM value differs from the `value` prop, it
 *   is reported through `sync(domValue, true)`, so the parent's onChange sees
 *   it. If the page is still loading, the check runs once more on `load`,
 *   since some browsers restore form state late.
 * - Later changes to the `value` prop are written into the field (controlled
 *   use) and passed to `sync(newValue, false)`: the component updates its
 *   derived state, but onChange doesn't fire, because the parent already has
 *   that value. A `value` passed once still works as an initial value.
 *
 * @param {RefObject} elRef The native field.
 * @param {P} value The component's `value` (or `checked`) prop; `undefined` means uncontrolled.
 * @param {(domValue: V, report: boolean) => void} sync Applies a value already
 * in the DOM; `report` says whether to call onChange.
 * @param {object} opts `enabled` turns the hook off; `access` defaults to `textAccess`.
 */
function useReportedValue<E extends Element = ValueField, V = string, P = string | number | null | undefined>(
    elRef: RefObject<E | null>,
    value: P,
    sync: (domValue: V, report: boolean) => void,
    opts: { enabled?: boolean, access?: FieldAccess<E, V, P> } = {}
) {
    const { enabled = true } = opts;
    const access = (opts.access ?? textAccess) as unknown as FieldAccess<E, V, P>;
    const equal = access.equal ?? ((a: V, b: V) => a === b);

    // Kept in refs so the effects below don't re-run whenever the component
    // recreates its callback or passes a fresh access object.
    const syncRef = useRef(sync);
    syncRef.current = sync;
    const accessRef = useRef({ access, equal });
    accessRef.current = { access, equal };

    const initial = useRef(access.fromProp(value));

    useEffect(() => {
        if (!enabled) return;
        const check = () => {
            const el = elRef.current;
            if (!el) return;
            const { access, equal } = accessRef.current;
            const domValue = access.read(el);
            if (!equal(domValue, initial.current)) syncRef.current(domValue, true);
        };
        check();
        if (document.readyState === "complete") return;
        window.addEventListener("load", check, { once: true });
        return () => window.removeEventListener("load", check);
    }, [enabled]);

    const mounted = useRef(false);
    useEffect(() => {
        if (!mounted.current) {
            mounted.current = true;
            return;
        }
        const el = elRef.current;
        if (!enabled || value === undefined || !el) return;
        const { access, equal } = accessRef.current;
        const next = access.fromProp(value);
        if (equal(access.read(el), next)) return;
        access.write(el, next);
        syncRef.current(next, false);
    }, [value, enabled]);
}

export default useReportedValue;
