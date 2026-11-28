// READ-ONLY Gemini diagnostic. Writes nothing in ServiceNow and never prints the key.
// Run in the GABAY scope:  now-sdk exec --file scripts/diagnose-gemini.js --auth pdi --timeout 600000
// Steps:
//   1. Key shape only: length, surrounding whitespace, whether it starts with the usual "AIza" prefix.
//   2. Reachability: GET the models list WITHOUT a key (expect a fast 400/401/403, not a timeout).
//   3. Key check: GET the models list WITH the key (expect 200 if the key is valid).
//   4. The same tiny Interactions request as test-gemini.js, with a 90 s timeout instead of 20 s.

var PROP = 'x_2252533_gabay.gemini.';
var BASE = 'https://generativelanguage.googleapis.com/v1beta';

function call(label, method, url, key, body, timeoutMs) {
    var rm = new sn_ws.RESTMessageV2();
    rm.setEndpoint(url);
    rm.setHttpMethod(method);
    if (key) rm.setRequestHeader('x-goog-api-key', key);
    if (body) {
        rm.setRequestHeader('Content-Type', 'application/json');
        var rev = gs.getProperty(PROP + 'api_revision', '');
        if (rev) rm.setRequestHeader('Api-Revision', rev);
        rm.setRequestBody(JSON.stringify(body));
    }
    rm.setHttpTimeout(timeoutMs);
    var t0 = new Date().getTime();
    var resp;
    try { resp = rm.execute(); } catch (e) { gs.info(label + ': EXCEPTION ' + e); return; }
    var ms = new Date().getTime() - t0;
    var raw = resp.getBody() || '';
    gs.info(label + ': HTTP ' + resp.getStatusCode() + ' in ' + ms + ' ms' +
        (resp.haveError() ? ' | error: ' + resp.getErrorMessage() : '') +
        ' | body: ' + raw.substring(0, 400).replace(/\s+/g, ' '));
}

var key = gs.getProperty(PROP + 'api_key', '');
gs.info('1. key length=' + key.length + ', trimmed length=' + key.trim().length +
    ', starts with AIza=' + (key.trim().indexOf('AIza') === 0));

call('2. models, no key', 'get', BASE + '/models?pageSize=1', null, null, 15000);
call('3. models, with key', 'get', BASE + '/models?pageSize=1', key.trim(), null, 15000);
call('4. interactions, 90s', 'post', gs.getProperty(PROP + 'endpoint'), key.trim(), {
    model: gs.getProperty(PROP + 'model', 'gemini-3.8-flash'),
    system_instruction: 'Reply with JSON only.',
    input: 'Return {"ok": true}.',
    response_format: { type: 'text', mime_type: 'application/json',
        schema: { type: 'object', properties: { ok: { type: 'boolean' } }, required: ['ok'] } },
    generation_config: { thinking_level: 'low', max_output_tokens: 256 },
    store: false,
}, 90000);
key = null;
