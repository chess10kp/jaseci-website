node Number { has value: int; }
edge Next;

walker SumWalk {
    has total: int = 0;
    can start with Number entry {
        self.total += here.value;
        visit [->:Next:->];
    }
}


test "parse integers via OSP" {
    # Tokenize "123 67 89,99" on space or comma, parse each as base-10 int.
    nums = [int(t) for t in "123 67 89,99".replace(",", " ").split() if t];

    # Build a Number chain (the OSP part): each node links to the next via Next.
    head = Number(value=nums[0]);
    prev: Number = head;
    for i in range(1, len(nums)) {
        cur = Number(value=nums[i]);
        prev +>:Next:+> cur;
        prev = cur;
    }

    # Walk the chain from head, accumulating values.
    result = head spawn SumWalk();
    assert result.total == 378, f"expected 378, got {result.total}";
}
