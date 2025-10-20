const soql = payload?.soql || "";
log.info(JSON.stringify(payload, null, 2));

log.info("PAYLOAD:", payload);


const opts = {
    parameters: { q: soql },
};

try {
    const response = await apis.query(opts);

    result.data = {
        success: true,
        content: JSON.stringify(response.data, null, 2),
        message: "",
        log: soql,
    };
} catch (e) {
    result.data = {
        success: false,
        content: "",
        message: e.message,
        log: soql,
    };
}

complete();



