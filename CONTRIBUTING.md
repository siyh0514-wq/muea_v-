# Contributing / 기여 안내

This project is an early-stage Python content automation prototype. Contributions should improve reliability, accessibility, or documentation.

## Local setup

1. Create a virtual environment with Python 3.11 or newer.
2. Install dependencies: `python -m pip install -r requirements.txt`.
3. Run `python -m unittest discover -s tests -v`.
4. Submit a focused pull request with reproduction steps, expected and actual behavior, and test results.

Offline tests mock external services and require no API credentials. Live provider integrations may incur costs and should be tested separately with explicit consent. Do not publish secrets, private media, access tokens, or personal information. Distinguish simulation from verified results; do not claim revenue, publishing success, or adoption without evidence.

## Licensing status

The repository does not currently have a repository-wide license. Before submitting substantial code, contact the maintainer to agree on contribution licensing. Existing materials must be reviewed for rights before an open-source license is applied.

## 한국어

재현 절차, 예상 결과, 실제 결과 및 테스트 결과를 함께 제출해 주세요. 모의 결과를 실제 결과로 표시하지 마세요. API 키와 개인정보는 공개하지 마세요. 외부 API 실사용 테스트는 별도로 진행합니다.
