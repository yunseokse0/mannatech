# -*- coding: utf-8 -*-
import re
import html
from html.parser import HTMLParser

def extract_qa_from_html(file_path):
    """HTML 파일에서 Q&A 내용을 추출합니다."""
    try:
        # 여러 인코딩 시도
        encodings = ['utf-8', 'euc-kr', 'cp949', 'ks_c_5601-1987']
        content = None
        
        for enc in encodings:
            try:
                with open(file_path, 'r', encoding=enc) as f:
                    content = f.read()
                print(f"성공적으로 파일을 읽었습니다. 인코딩: {enc}")
                break
            except:
                continue
        
        if content is None:
            # 바이너리 모드로 읽기
            with open(file_path, 'rb') as f:
                raw = f.read()
                for enc in encodings:
                    try:
                        content = raw.decode(enc)
                        print(f"바이너리 모드로 읽었습니다. 인코딩: {enc}")
                        break
                    except:
                        continue
        
        if content is None:
            print("파일을 읽을 수 없습니다.")
            return []
        
        # Q&A 패턴 찾기
        qa_pattern = r'Q(\d+)[\.\s]+([^<]+?)(?=Q\d+|<h1|$)'
        matches = re.finditer(qa_pattern, content, re.IGNORECASE | re.DOTALL)
        
        qa_list = []
        for match in matches:
            q_num = match.group(1)
            q_text = match.group(2).strip()
            # HTML 태그 제거
            q_text = re.sub(r'<[^>]+>', '', q_text)
            # HTML 엔티티 디코딩
            q_text = html.unescape(q_text)
            # 공백 정리
            q_text = re.sub(r'\s+', ' ', q_text).strip()
            if q_text:
                qa_list.append((int(q_num), q_text))
        
        # Q 번호로 정렬
        qa_list.sort(key=lambda x: x[0])
        
        return qa_list
        
    except Exception as e:
        print(f"오류 발생: {e}")
        import traceback
        traceback.print_exc()
        return []

if __name__ == "__main__":
    file_path = r"c:\Users\ysseo\Desktop\백문백답.htm"
    qa_list = extract_qa_from_html(file_path)
    
    print(f"\n총 {len(qa_list)}개의 Q&A를 찾았습니다.\n")
    
    # Q1-Q100 확인
    found_q = [q[0] for q in qa_list]
    missing_q = [i for i in range(1, 101) if i not in found_q]
    
    print(f"찾은 Q: {sorted(found_q)[:20]}... (총 {len(found_q)}개)")
    if missing_q:
        print(f"누락된 Q: {missing_q}")
    
    # 처음 5개 출력
    for q_num, q_text in qa_list[:5]:
        print(f"\nQ{q_num}: {q_text[:100]}...")
