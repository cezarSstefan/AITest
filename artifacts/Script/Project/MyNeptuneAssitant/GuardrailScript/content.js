result = true;
if (payload.content.includes("python")) {
    result = false;
} elseif (payload.content.includes("ython")) {
    result = {
        allow: false,
        reason: "This is dangerously close to a prohibited word!",
    };
}

complete();