// Connectivity test for Gemini. Sends ONE tiny request per model in the fallback list (no student
// data), writes nothing, and prints only HTTP status, interaction status, token usage and the reply.
// It never prints the API key or the request headers.
// Run in the GABAY scope:  now-sdk exec --file scripts/test-gemini.js --auth pdi
// PASS = the first model that GabayAI would use (or a later one, after a 429/503) answers correctly.

var PROP = 'x_2252533_gabay.gemini.';
var key = gs.getProperty(PROP + 'api_key', '');
var ai = new x_2252533_gabay.GabayAI();
var models = ai.modelList();

function tryModel(model) {
    var body = {
        model: model,
        system_instruction: 'Reply with JSON only.',
        input: 'Return {"ok": true, "word": "kumusta"}.',
        response_format: {
            type: 'text', mime_type: 'application/json',
            schema: { type: 'object', properties: { ok: { type: 'boolean' }, word: { type: 'string' } }, required: ['ok', 'word'] },
        },
        generation_config: { thinking_level: gs.getProperty(PROP + 'thinking_level', 'low'), max_output_tokens: 256 },
        store: false,
    };
    var rm = new sn_ws.RESTMessageV2();
    rm.setEndpoint(gs.getProperty(PROP + 'endpoint'));
    rm.setHttpMethod('post');
    rm.setRequestHeader('Content-Type', 'application/json');
    rm.setRequestHeader('x-goog-api-key', key);
    var rev = gs.getProperty(PROP + 'api_revision', '');
    if (rev) rm.setRequestHeader('Api-Revision', rev);
    rm.setHttpTimeout(parseInt(gs.getProperty(PROP + 'timeout_ms', '60000'), 10));
    rm.setRequestBody(JSON.stringify(body));
    var t0 = new Date().getTime();
    var resp = rm.execute();
    var ms = new Date().getTime() - t0;
    var code = resp.getStatusCode();
    var raw = resp.getBody() || '';
    var ok = false, detail = '';
    try {
        var obj = JSON.parse(raw);
        var text = ai._extractText(obj);
        try { ok = code === 200 && JSON.parse(text).ok === true; } catch (e2) { ok = false; }
        detail = ok ? 'reply ' + text.replace(/\s+/g, ' ') + ' | tokens ' + (obj.usage ? obj.usage.total_tokens : '?')
            : 'body ' + raw.substring(0, 300).replace(/\s+/g, ' ');
    } catch (e) {
        detail = (resp.haveError() ? resp.getErrorMessage() + ' | ' : '') + 'non-JSON body ' + raw.substring(0, 200);
    }
    gs.info('  ' + model + ': HTTP ' + code + ' in ' + ms + ' ms, ' + (ok ? 'OK' : 'not OK') + ' | ' + detail);
    return { ok: ok, code: code };
}

if (!key) {
    gs.info('FAIL: ' + PROP + 'api_key is empty (or not readable in this scope).');
} else {
    gs.info('Key property is set (' + key.length + ' characters). Model list: ' + models.join(', '));
    var answeredBy = '';
    for (var i = 0; i < models.length; i++) {
        var r = tryModel(models[i]);
        if (r.ok && !answeredBy) answeredBy = models[i];
    }
    key = null;
    gs.info(answeredBy ? 'PASS (GabayAI would use ' + answeredBy + ')' : 'FAIL (no model in the list answered correctly)');
}
