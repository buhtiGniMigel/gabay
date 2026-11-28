// Connectivity test for Gemini. Sends ONE tiny request with no student data, writes nothing,
// and prints only the HTTP status, interaction status, model, token usage and the short reply.
// It never prints the API key or the request headers.
// Run in the GABAY scope:  now-sdk exec --file scripts/test-gemini.js --auth pdi

var PROP = 'x_2252533_gabay.gemini.';
var key = gs.getProperty(PROP + 'api_key', '');
if (!key) {
    gs.info('FAIL: ' + PROP + 'api_key is empty (or not readable in this scope).');
} else {
    gs.info('Key property is set (' + key.length + ' characters). Calling ' + gs.getProperty(PROP + 'model') + '...');
    var body = {
        model: gs.getProperty(PROP + 'model', 'gemini-3.8-flash'),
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
    key = null;
    var t0 = new Date().getTime();
    var resp = rm.execute();
    var ms = new Date().getTime() - t0;
    var code = resp.getStatusCode();
    var raw = resp.getBody() || '';
    gs.info('HTTP ' + code + ' in ' + ms + ' ms' + (resp.haveError() ? ' | error: ' + resp.getErrorMessage() : ''));
    try {
        var obj = JSON.parse(raw);
        var text = new x_2252533_gabay.GabayAI()._extractText(obj);
        gs.info('status=' + obj.status + ' model=' + obj.model + ' usage=' + JSON.stringify(obj.usage || {}));
        gs.info('reply text: ' + text);
        if (obj.error || obj.errors) gs.info('error body: ' + JSON.stringify(obj.error || obj.errors).substring(0, 1500));
        var replyOk = false;
        try { replyOk = JSON.parse(text).ok === true; } catch (e2) { replyOk = false; }
        gs.info(code === 200 && replyOk ? 'PASS' : 'FAIL (need HTTP 200 and a JSON reply with ok=true)');
    } catch (e) {
        gs.info('Response is not JSON. First 1500 chars: ' + raw.substring(0, 1500));
        gs.info('FAIL');
    }
}
