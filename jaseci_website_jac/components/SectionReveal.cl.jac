"""SectionReveal - fades a section in when it scrolls into view.

Mirror of the original IntersectionObserver reveal. Classes come from the
`sectionreveal` stem (SectionReveal.module.css): reveal / visible.
"""

def:pub SectionReveal(children: any = None, className: str = "") -> JsxElement {
    has ref: Ref[HTMLDivElement] = Ref();

    can with entry {
        el: any = ref.current;
        if not el {
            return;
        }
        mq: any = window.matchMedia("(prefers-reduced-motion: reduce)");
        if mq.matches {
            el.classList.add("sectionreveal_visible");
            return;
        }
        io: any = new(IntersectionObserver, lambda(entries: any, obs: any) {  # jac:ignore[E1053]
            if entries[0] and entries[0].isIntersecting {
                el.classList.add("sectionreveal_visible");
                obs.disconnect();
            }
        }, {"threshold": 0.1, "rootMargin": "0px 0px -5% 0px"});
        io.observe(el);
    }

    cls = "sectionreveal_reveal";
    if className {
        cls = cls + " " + className;
    }
    return <div ref={ref} className={cls}>{children}</div>;
}
