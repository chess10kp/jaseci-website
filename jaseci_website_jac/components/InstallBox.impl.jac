"""InstallBox handler bodies."""

impl InstallBox.copy() -> None {
    try {
        await navigator.clipboard.writeText(INSTALL_CMD);
        copied = True;
        setTimeout(lambda { copied = False; }, 1600);
    } except Exception as err {
        # clipboard blocked - leave state untouched
        return;
    }
}
