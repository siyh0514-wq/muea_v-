#!/usr/bin/env python3
"""Local web-based keyword selection interface."""
import webbrowser
from flask import Flask, render_template, request, jsonify
from keyword_selector import KeywordSelector
from workflow_safety import AnalysisStore, validate_selection

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 128 * 1024
selector = KeywordSelector()
analysis_store = AnalysisStore(limit=32, ttl=1800)


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({'error': 'JSON 객체를 입력하세요'}), 400
    topic = data.get('topic')
    if not isinstance(topic, str) or not topic.strip() or len(topic) > 500:
        return jsonify({'error': '1~500자의 주제를 입력하세요'}), 400
    try:
        result = selector.analyze_topic(topic.strip())
        required = ('main_keyword', 'core_needs', 'high_revenue_keywords',
                    'longtail_keywords', 'recommended_titles', 'content_strategy')
        if not isinstance(result, dict) or any(k not in result for k in required):
            raise ValueError('Invalid analysis schema')
        for k in ('core_needs', 'high_revenue_keywords', 'longtail_keywords', 'recommended_titles'):
            if not isinstance(result[k], list):
                raise ValueError('Invalid analysis list')
        if not result['recommended_titles'] or not isinstance(result['content_strategy'], dict):
            raise ValueError('Incomplete analysis')
        for kw in result['high_revenue_keywords']:
            if not isinstance(kw, dict) or not isinstance(kw.get('keyword'), str):
                raise ValueError('Invalid keyword')
        for title in result['recommended_titles']:
            if not isinstance(title, dict) or not isinstance(title.get('title'), str):
                raise ValueError('Invalid title')
        if any(not isinstance(kw, str) for kw in result['longtail_keywords']):
            raise ValueError('Invalid longtail keyword')
        token = analysis_store.put(result)
        response = jsonify({**result, '_analysis_id': token})
        response.headers['Cache-Control'] = 'no-store'
        return response
    except Exception:
        return jsonify({'error': '분석 결과 생성 또는 검증 실패'}), 502


@app.route('/generate', methods=['POST'])
def generate_script():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({'error': 'JSON 객체를 입력하세요'}), 400
    analysis = analysis_store.get(data.get('analysis_id'))
    if analysis is None:
        return jsonify({'error': '분석이 없거나 만료되었습니다. 다시 분석하세요'}), 400
    try:
        keywords, title = validate_selection(analysis, data.get('keywords'), data.get('title'))
    except (ValueError, TypeError, KeyError):
        return jsonify({'error': '올바른 키워드와 제목을 선택하세요'}), 400
    selection_result = {
        'selected_keywords': keywords,
        'selected_title': title,
        'main_keyword': analysis['main_keyword'],
        'content_strategy': analysis['content_strategy'],
        'auto_generate': True
    }
    try:
        script_data = selector.generate_script_from_selection(selection_result)
        if not isinstance(script_data, dict) or not isinstance(script_data.get('title'), str) or not isinstance(script_data.get('script_text'), str) or not isinstance(script_data.get('hashtags'), list):
            raise ValueError('Invalid script schema')
        script_path = selector.save_script(script_data)
        response = jsonify({'success': True, 'script_path': script_path, 'script_data': script_data})
        response.headers['Cache-Control'] = 'no-store'
        return response
    except Exception:
        return jsonify({'error': '스크립트 생성 또는 저장 실패'}), 502


def run_web_ui(port=5000, debug=False):
    """Run locally only. Do not expose the unauthenticated development server."""
    print(f'브라우저에서 http://127.0.0.1:{port} 을 열어주세요')
    try:
        webbrowser.open(f'http://127.0.0.1:{port}')
    except Exception:
        pass
    app.run(host='127.0.0.1', port=port, debug=debug)


if __name__ == '__main__':
    run_web_ui()
