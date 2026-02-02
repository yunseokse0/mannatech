#!/usr/bin/env python
# -*- coding: utf-8 -*-
import sys
import re

try:
    import PyPDF2
except ImportError:
    print("PyPDF2를 설치하는 중...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pypdf2", "-q"])
    import PyPDF2

def extract_questions_from_pdf(pdf_path):
    """PDF에서 모든 질문을 추출합니다."""
    questions = []
    
    try:
        with open(pdf_path, 'rb') as file:
            pdf_reader = PyPDF2.PdfReader(file)
            full_text = ""
            
            # 모든 페이지의 텍스트 추출
            for page_num, page in enumerate(pdf_reader.pages):
                try:
                    text = page.extract_text()
                    full_text += text + "\n"
                except Exception as e:
                    print(f"페이지 {page_num + 1} 읽기 오류: {e}")
            
            # Q1부터 Q100까지 질문 패턴 찾기
            # 패턴: Q숫자 또는 Q숫자. 로 시작하는 질문
            pattern = r'Q(\d+)[\.\s]+([^\n]+(?:\n(?!Q\d+)[^\n]+)*)'
            matches = re.finditer(pattern, full_text, re.MULTILINE | re.DOTALL)
            
            for match in matches:
                q_num = match.group(1)
                q_content = match.group(2).strip()
                # 첫 줄만 질문 제목으로 사용
                q_title = q_content.split('\n')[0].strip()
                questions.append({
                    'number': int(q_num),
                    'title': q_title,
                    'content': q_content[:500]  # 처음 500자만
                })
            
            # Q1~Q100 순서대로 정렬
            questions.sort(key=lambda x: x['number'])
            
    except Exception as e:
        print(f"PDF 읽기 오류: {e}")
        return []
    
    return questions

if __name__ == "__main__":
    pdf_path = "백문백답.pdf"
    questions = extract_questions_from_pdf(pdf_path)
    
    print(f"\n총 {len(questions)}개의 질문을 찾았습니다.\n")
    
    # Q1~Q100까지 모든 질문 출력
    for q in questions:
        print(f"Q{q['number']}: {q['title']}")
    
    # 누락된 질문 확인
    found_numbers = {q['number'] for q in questions}
    all_numbers = set(range(1, 101))
    missing = sorted(all_numbers - found_numbers)
    
    if missing:
        print(f"\n누락된 질문: {missing}")
    else:
        print("\n모든 질문(Q1~Q100)이 있습니다!")
