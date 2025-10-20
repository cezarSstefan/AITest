// VM - Define and Create Context
const vm = modules.vm;
const vmContext = { entityManager, req, log, console, p9, content: "", operators };
vm.createContext(vmContext);

const script = payload?.javascript;

// Create Script
const AsyncScript = `(async function () {        
    return new Promise(async (complete, fail) => {
        const { In, Any, Between, Equal, IsNull, LessThan, LessThanOrEqual, Like, MoreThan, MoreThanOrEqual, Not, Raw, Brackets } = operators;
        ${script}   
    }).then(exported => {
        return Promise.resolve(exported);
    }).catch(e => {
        result = e;
        return Promise.reject(e);
    })
    })();`;

try {
    const vmScript = new vm.Script(AsyncScript);
    await vmScript.runInContext(vmContext, { displayErrors: false });

    result.data = {
        success: true,
        content: vmContext.content,
        message: "",
        log: script,
    };
} catch (e) {
    result.data = {
        success: false,
        content: "",
        message: e.message,
        log: script,
    };
}

complete();
