import requests
import json
import sys

base = 'http://127.0.0.1:8000/api'

def safe_print(s):
    sys.stdout.buffer.write((str(s) + '\n').encode('utf-8', errors='replace'))
    sys.stdout.flush()

results = []

def test(name, passed, detail=""):
    status = "PASS" if passed else "FAIL"
    results.append((name, status, detail))
    safe_print(f"[{status}] {name}" + (f" - {detail}" if detail else ""))

# Helper: register + login, return (token, headers)
def register_and_login(email, password, name):
    r = requests.post(f'{base}/auth/register', json={'name': name, 'email': email, 'password': password})
    r = requests.post(f'{base}/auth/login', data={'username': email, 'password': password})
    token = r.json().get('access_token')
    return r.json().get('access_token'), {'Authorization': f'Bearer {token}'}

# ========== 1. Registration ==========
email1 = 'chatuser1@example.com'
r = requests.post(f'{base}/auth/register', json={'name': 'Chat User 1', 'email': email1, 'password': 'password123'})
test("1. Registration (User 1)", r.status_code == 200, f"Status: {r.status_code}")

# ========== 2. Login ==========
r = requests.post(f'{base}/auth/login', data={'username': email1, 'password': 'password123'})
token1 = r.json().get('access_token')
test("2. Login (User 1)", r.status_code == 200 and token1 is not None, f"Status: {r.status_code}")
h1 = {'Authorization': f'Bearer {token1}'}

# ========== 3. Create a new conversation ==========
r = requests.post(f'{base}/chat/conversations', headers=h1)
conv1 = r.json()
test("3. Create new conversation", r.status_code == 200 and conv1['id'] is not None, f"ID: {conv1.get('id')}")
c1_id = conv1['id']
test("3a. Conversation has placeholder title", conv1.get('title') == 'New Conversation', f"Title: {conv1.get('title')}")

# ========== 4. Send multiple messages ==========
r = requests.post(f'{base}/chat', json={'conversation_id': c1_id, 'message': 'What is gravity?'}, headers=h1)
res1 = r.json()
test("4. Send first message", r.status_code == 200 and 'response' in res1)
test("4a. Response includes conversation_id", res1.get('conversation_id') == c1_id)
test("4b. Title auto-generated after first message", res1.get('title', 'New Conversation') != 'New Conversation', f"Title: {res1.get('title')}")

r = requests.post(f'{base}/chat', json={'conversation_id': c1_id, 'message': 'Can you give me an example?'}, headers=h1)
test("4c. Send second message", r.status_code == 200)

r = requests.post(f'{base}/chat', json={'conversation_id': c1_id, 'message': 'Thank you!'}, headers=h1)
test("4d. Send third message", r.status_code == 200)

# ========== 5. Conversation persists ==========
r = requests.get(f'{base}/chat/conversations', headers=h1)
convs = r.json()
test("5. Conversation persists after multiple sends", any(c['id'] == c1_id for c in convs), f"Found {len(convs)} conversations")

# ========== 6. Get conversation details ==========
r = requests.get(f'{base}/chat/conversations/{c1_id}', headers=h1)
detail = r.json()
test("6. Get conversation details", r.status_code == 200 and detail['id'] == c1_id)
test("6a. Conversation has 6 messages (3 pairs)", len(detail.get('messages', [])) == 6, f"Messages: {len(detail.get('messages', []))}")
test("6b. Messages have user and assistant roles", all(m['role'] in ['user', 'assistant'] for m in detail.get('messages', [])))

# ========== 7. Logout + Login ==========
r = requests.post(f'{base}/auth/login', data={'username': email1, 'password': 'password123'})
token1b = r.json().get('access_token')
h1b = {'Authorization': f'Bearer {token1b}'}
test("7. Re-login with same credentials", r.status_code == 200 and token1b is not None)

# ========== 8. Conversations still available after re-login ==========
r = requests.get(f'{base}/chat/conversations', headers=h1b)
convs_after = r.json()
test("8. Conversations available after re-login", any(c['id'] == c1_id for c in convs_after), f"Found {len(convs_after)}")

# ========== 9. Create second conversation ==========
r = requests.post(f'{base}/chat', json={'conversation_id': None, 'message': 'What is photosynthesis?'}, headers=h1b)
res2 = r.json()
c2_id = res2['conversation_id']
test("9. Second conversation created via chat", r.status_code == 200 and c2_id != c1_id, f"ID: {c2_id}")
test("9a. Second conversation has auto-generated title", res2['title'] != 'New Conversation', f"Title: {res2['title']}")

r = requests.get(f'{base}/chat/conversations', headers=h1b)
convs_list = r.json()
test("9b. Both conversations appear in list", len(convs_list) == 2, f"Count: {len(convs_list)}")

# ========== 10. Switch between conversations ==========
r = requests.get(f'{base}/chat/conversations/{c1_id}', headers=h1b)
d1 = r.json()
test("10a. Load conversation 1", r.status_code == 200 and len(d1.get('messages', [])) == 6, f"Messages: {len(d1.get('messages', []))}")
test("10a-i. Conv1 first message is about gravity", 'gravity' in d1['messages'][0]['content'].lower())

r = requests.get(f'{base}/chat/conversations/{c2_id}', headers=h1b)
d2 = r.json()
test("10b. Load conversation 2", r.status_code == 200 and len(d2.get('messages', [])) == 2, f"Messages: {len(d2.get('messages', []))}")
test("10b-i. Conv2 first message is about photosynthesis", 'photosynthesis' in d2['messages'][0]['content'].lower())

# ========== 11. Delete conversation 1 ==========
r = requests.delete(f'{base}/chat/conversations/{c1_id}', headers=h1b)
test("11. Delete conversation 1", r.status_code == 200, f"Status: {r.status_code}")

r = requests.get(f'{base}/chat/conversations/{c1_id}', headers=h1b)
test("11a. Deleted conversation returns 404", r.status_code == 404, f"Status: {r.status_code}")

r = requests.get(f'{base}/chat/conversations', headers=h1b)
convs_after_del = r.json()
test("11b. Only conversation 2 remains", len(convs_after_del) == 1 and convs_after_del[0]['id'] == c2_id, f"Count: {len(convs_after_del)}")

r = requests.get(f'{base}/chat/conversations/{c2_id}', headers=h1b)
test("11c. Conversation 2 still accessible", r.status_code == 200 and len(r.json().get('messages', [])) == 2)

# ========== 13. User isolation ==========
email2 = 'chatuser2@example.com'
r = requests.post(f'{base}/auth/register', json={'name': 'Chat User 2', 'email': email2, 'password': 'password456'})
r = requests.post(f'{base}/auth/login', data={'username': email2, 'password': 'password456'})
token2 = r.json().get('access_token')
h2 = {'Authorization': f'Bearer {token2}'}

r = requests.get(f'{base}/chat/conversations', headers=h2)
test("13a. User 2 sees 0 conversations", len(r.json()) == 0, f"Count: {len(r.json())}")

r = requests.get(f'{base}/chat/conversations/{c2_id}', headers=h2)
test("13b. User 2 cannot access User 1's conversation", r.status_code == 404, f"Status: {r.status_code}")

r = requests.delete(f'{base}/chat/conversations/{c2_id}', headers=h2)
test("13c. User 2 cannot delete User 1's conversation", r.status_code == 404, f"Status: {r.status_code}")

r = requests.get(f'{base}/chat/conversations/{c2_id}', headers=h1b)
test("13d. User 1's conversation still exists after User 2 tried to delete", r.status_code == 200, f"Status: {r.status_code}")

# ========== 14. Existing features still work ==========
r = requests.post(f'{base}/quiz', json={'concept': 'Gravity'}, headers=h1b)
test("14a. Quiz generation works", r.status_code == 200 and 'question' in r.json())
quiz = r.json()
r = requests.post(f'{base}/quiz/submit', json={'quiz_id': quiz['quiz_id'], 'selected_answer': quiz['options'][0]}, headers=h1b)
test("14b. Quiz submission works", r.status_code == 200 and 'is_correct' in r.json())

r = requests.get(f'{base}/progress', headers=h1b)
test("14c. Progress API works", r.status_code == 200 and 'progress_percent' in r.json())
safe_print(f"  Progress: {json.dumps(r.json())}")

r = requests.post(f'{base}/examples', json={'concept': 'Gravity'}, headers=h1b)
test("14d. Examples API works", r.status_code == 200 and 'examples' in r.json())

# ========== 15. History endpoints ==========
r = requests.get(f'{base}/examples/history', headers=h1b)
test("15a. Examples history GET works", r.status_code == 200 and isinstance(r.json(), list) and len(r.json()) > 0, f"Count: {len(r.json())}")

r = requests.get(f'{base}/quiz/history', headers=h1b)
test("15b. Quiz history GET works", r.status_code == 200 and isinstance(r.json(), list) and len(r.json()) > 0, f"Count: {len(r.json())}")

r = requests.get(f'{base}/examples/history')
test("Auth: GET /api/examples/history without token = 401", r.status_code == 401)

r = requests.get(f'{base}/quiz/history')
test("Auth: GET /api/quiz/history without token = 401", r.status_code == 401)

# ========== 16. History DELETE endpoints ==========
exam_history = requests.get(f'{base}/examples/history', headers=h1b).json()
if exam_history:
    r = requests.delete(f'{base}/examples/history/{exam_history[0]["id"]}', headers=h1b)
    test("16a. Examples history DELETE works", r.status_code == 200, f"Status: {r.status_code}")
    r = requests.get(f'{base}/examples/history', headers=h1b)
    test("16b. Examples history removed after delete", len(r.json()) == len(exam_history) - 1, f"Count: {len(r.json())}")

quiz_history = requests.get(f'{base}/quiz/history', headers=h1b).json()
if quiz_history:
    r = requests.delete(f'{base}/quiz/history/{quiz_history[0]["id"]}', headers=h1b)
    test("16c. Quiz history DELETE works", r.status_code == 200, f"Status: {r.status_code}")
    r = requests.get(f'{base}/quiz/history', headers=h1b)
    test("16d. Quiz history removed after delete", len(r.json()) == len(quiz_history) - 1, f"Count: {len(r.json())}")

r = requests.delete(f'{base}/examples/history/99999', headers=h1b)
test("16e. Examples history DELETE non-existent = 404", r.status_code == 404, f"Status: {r.status_code}")

r = requests.delete(f'{base}/quiz/history/99999', headers=h1b)
test("16f. Quiz history DELETE non-existent = 404", r.status_code == 404, f"Status: {r.status_code}")

r = requests.delete(f'{base}/examples/history/99999')
test("Auth: DELETE /api/examples/history/{id} without token = 401", r.status_code == 401, f"Status: {r.status_code}")

r = requests.delete(f'{base}/quiz/history/99999')
test("Auth: DELETE /api/quiz/history/{id} without token = 401", r.status_code == 401, f"Status: {r.status_code}")

r = requests.post(f'{base}/auth/login', data={'username': email1, 'password': 'password123'})
test("14e. Auth still works", r.status_code == 200 and 'access_token' in r.json())

# ========== Authorization ==========
r = requests.get(f'{base}/chat/conversations')
test("Auth: GET /api/chat/conversations without token = 401", r.status_code == 401)

r = requests.post(f'{base}/chat/conversations')
test("Auth: POST /api/chat/conversations without token = 401", r.status_code == 401)

r = requests.get(f'{base}/chat/conversations/{c2_id}')
test("Auth: GET /api/chat/conversations/{id} without token = 401", r.status_code == 401)

r = requests.delete(f'{base}/chat/conversations/{c2_id}')
test("Auth: DELETE /api/chat/conversations/{id} without token = 401", r.status_code == 401)

r = requests.post(f'{base}/chat', json={'conversation_id': None, 'message': 'Hello'})
test("Auth: POST /api/chat without token = 401", r.status_code == 401)

# ========== Summary ==========
safe_print("\n" + "=" * 60)
safe_print("SUMMARY")
safe_print("=" * 60)
passed = sum(1 for _, s, _ in results if s == "PASS")
failed = sum(1 for _, s, _ in results if s == "FAIL")
safe_print(f"Total: {len(results)}, Passed: {passed}, Failed: {failed}")
for name, status, detail in results:
    if status == "FAIL":
        safe_print(f"  FAIL: {name} - {detail}")
safe_print("=" * 60)
