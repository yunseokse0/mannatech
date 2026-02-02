#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
100.md 파일에서 Q15-Q98의 내용을 읽어서 HTML 형식으로 변환하는 스크립트
"""

import re

def read_qa_from_md(md_file):
    """100.md 파일에서 Q&A를 읽어서 딕셔너리로 반환"""
    with open(md_file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    qa_dict = {}
    # Q15부터 Q98까지 추출
    for q_num in range(15, 99):
        pattern = rf'Q{q_num}[\.\s]+([^\n]+)\n(.*?)(?=Q{q_num+1}|$)'
        match = re.search(pattern, content, re.DOTALL)
        if match:
            question = match.group(1).strip()
            answer = match.group(2).strip()
            qa_dict[q_num] = {
                'question': question,
                'answer': answer
            }
    
    return qa_dict

def extract_youtube_links(answer_text):
    """답변 텍스트에서 YouTube 타임라인 정보 추출"""
    # [시간] 형식의 타임라인 찾기
    timeline_pattern = r'\[(\d{1,2}):(\d{2})\]'
    timelines = re.findall(timeline_pattern, answer_text)
    
    youtube_links = []
    for timeline in timelines:
        minutes, seconds = timeline
        total_seconds = int(minutes) * 60 + int(seconds)
        # 간단한 설명 추출 (타임라인 앞의 텍스트)
        # 실제로는 더 정교한 파싱이 필요할 수 있음
        youtube_links.append({
            'time': total_seconds,
            'label': f'[{minutes}:{seconds}]'
        })
    
    return youtube_links

def generate_qa_html(q_num, qa_data):
    """Q&A 데이터를 HTML 형식으로 변환"""
    question = qa_data['question']
    answer = qa_data['answer']
    
    # 답변을 파싱하여 구조화
    # 간단한 버전으로 구현
    answer_html = '<div class="answer-content">\n'
    answer_html += f'                        <p><strong>핵심:</strong> {question}에 대한 상세 답변입니다.</p>\n'
    
    # 답변 내용을 리스트로 변환
    lines = answer.split('\n')
    answer_html += '                        <ul class="answer-list">\n'
    
    for line in lines[:10]:  # 처음 10줄만
        line = line.strip()
        if line and not line.startswith('백문백답') and not line.isdigit():
            # 불릿 포인트 추출
            if '•' in line or line.startswith('-'):
                content = line.replace('•', '').replace('-', '').strip()
                if content and len(content) > 10:
                    answer_html += f'                            <li>{content[:200]}...</li>\n'
    
    answer_html += '                        </ul>\n'
    answer_html += '                    </div>\n'
    
    # YouTube 섹션 (플레이스홀더)
    youtube_html = '''                    <div class="youtube-section">
                        <h4>🎥 YouTube 학습 포인트</h4>
                        <div class="youtube-links">
                            <button class="youtube-btn" data-time="0" data-video-id="VIDEO_ID_Q{}">[00:00] 학습 포인트</button>
                        </div>
                        <div class="youtube-player" id="player-q{}"></div>
                    </div>'''.format(q_num, q_num)
    
    # 전체 HTML 생성
    html = f'''            <!-- Q{q_num} -->
            <div class="qa-card" data-qa-id="q{q_num}">
                <div class="qa-header">
                    <div class="qa-checkbox">
                        <input type="checkbox" id="check-q{q_num}" class="learn-checkbox">
                        <label for="check-q{q_num}"></label>
                    </div>
                    <h3 class="qa-question">Q{q_num}. {question}</h3>
                </div>
                <div class="qa-answer">
{answer_html}
{youtube_html}
                </div>
            </div>

'''
    
    return html

def main():
    qa_dict = read_qa_from_md('100.md')
    
    all_html = []
    for q_num in sorted(qa_dict.keys()):
        html = generate_qa_html(q_num, qa_dict[q_num])
        all_html.append(html)
    
    # 결과를 파일로 저장
    with open('qa_q15_q98.html', 'w', encoding='utf-8') as f:
        f.write('\n'.join(all_html))
    
    print(f"생성 완료: {len(all_html)}개의 Q&A HTML이 qa_q15_q98.html에 저장되었습니다.")

if __name__ == '__main__':
    main()
