"""HeroCode handler bodies."""

impl HeroCode.copy() -> None {
    try {
        await navigator.clipboard.writeText(HERO_CODE);
        copied = True;
        setTimeout(lambda { copied = False; }, 1600);
    } except Exception as err {
        return;
    }
}
