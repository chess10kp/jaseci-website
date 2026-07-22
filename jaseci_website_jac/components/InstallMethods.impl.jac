"""InstallMethods handler bodies."""

impl InstallMethods.do_copy(key: str, command: str) -> None {
    try {
        await navigator.clipboard.writeText(command);
        copiedKey = key;
        setTimeout(lambda { copiedKey = ""; }, 1600);
    } except Exception as err {
        return;
    }
}
