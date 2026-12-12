const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../static/js/script.js'), 'utf8');

function environment() {
    const nodes = new Map();
    const document = {
        addEventListener() {},
        createElement() { return {dataset: {}, appendChild() {}}; },
        getElementById(id) {
            if (!nodes.has(id)) nodes.set(id, {style: {}, innerHTML: '', appendChild() {}});
            return nodes.get(id);
        }
    };
    const context = vm.createContext({document});
    vm.runInContext(source, context);
    return {context, document};
}

test('keyword and title model output is displayed as escaped text', () => {
    const {context} = environment();
    for (const expr of [
        "createKeywordCard('<b>untrusted</b>', '<b>untrusted</b>', 'low', '10', 0).innerHTML",
        "createTitleCard('<b>untrusted</b>', '<b>untrusted</b>', 1, 0).innerHTML"
    ]) {
        const html = vm.runInContext(expr, context);
        assert.ok(!html.includes('<b>untrusted</b>'));
        assert.ok(html.includes('&lt;b&gt;untrusted&lt;/b&gt;'));
    }
});

test('strategy output is escaped', () => {
    const {context, document} = environment();
    vm.runInContext("analysisResult={main_keyword:'x',core_needs:[],high_revenue_keywords:[],longtail_keywords:[],recommended_titles:[],content_strategy:{intro:'<b>untrusted</b>',body:'<b>untrusted</b>',conclusion:'<b>untrusted</b>'}}; displayResults();", context);
    const html = document.getElementById('content-strategy').innerHTML;
    assert.ok(!html.includes('<b>untrusted</b>'));
    assert.equal(html.split('&lt;b&gt;untrusted&lt;/b&gt;').length-1, 3);
});

test('completion output is escaped, including file path and hashtag', () => {
    const {context, document} = environment();
    vm.runInContext("displayComplete({script_path:'<b>untrusted</b>',script_data:{title:'<b>untrusted</b>',script_text:'<b>untrusted</b>',duration:'<b>untrusted</b>',hashtags:['<b>untrusted</b>']}})", context);
    const html = document.getElementById('script-result').innerHTML;
    assert.ok(!html.includes('<b>untrusted</b>'));
    assert.equal(html.split('&lt;b&gt;untrusted&lt;/b&gt;').length-1, 5);
});

test('HTML escaping handles all five sensitive characters', () => {
    const {context} = environment();
    context.input = '&<>"\'';
    assert.equal(vm.runInContext('escapeHtml(input)', context), '&amp;&lt;&gt;&quot;&#39;');
});
