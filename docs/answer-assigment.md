1. What is SDLC and QA responsibilities in each phase
SDLC (Software Development Life Cycle) is a structured process used to design, build, test, and maintain software in a systematic way, ensuring the product meets business and user requirements with good quality.
QA responsibilities in each SDLC phase:
a. Requirement Analysis
    QA reviews requirements to ensure they are clear, complete, testable, and free of ambiguity. QA also identifies potential risks early and prepares high-level test scenarios.
b. Design
    QA reviews technical and functional designs to understand system behavior, data flow, and edge cases. Test strategies and test plans are usually prepared in this phase.
c. Development
    QA works closely with developers to clarify requirements, perform early testing (unit/integration support), and prepare detailed test cases while features are being developed.
d. Testing
    QA executes test cases, performs functional, regression, and negative testing, logs defects, and verifies fixes to ensure the system behaves as expected.
e. Deployment
    QA validates release readiness, performs smoke testing in production or staging, and ensures critical flows work correctly after deployment.
f. Maintenance
    QA supports regression testing for bug fixes or enhancements and ensures system stability when changes are introduced.

2. Why QA should be involved early in the SDLC
QA should be involved early in the SDLC to prevent defects rather than just detecting them at the end. Early involvement helps identify unclear requirements, missing scenarios, and potential risks before development starts, which reduces rework and saves time and cost.
By joining early discussions, QA gains a better understanding of the business logic and user expectations, allowing more accurate test coverage and smoother collaboration with developers throughout the project lifecycle.

3. - Link Testcase API : https://docs.google.com/spreadsheets/d/1Kv8RRA6N5B-Pt1aUZzRtBLz7ATla3PfPFwiMewuLk6o/edit?gid=444496067#gid=444496067
   - Link Evidence Running Automation API : https://jam.dev/c/7f178b43-9a17-4ac2-be07-54935909fcc8

4. Link Testcase UI : https://docs.google.com/spreadsheets/d/1Kv8RRA6N5B-Pt1aUZzRtBLz7ATla3PfPFwiMewuLk6o/edit?gid=164214879#gid=164214879
   - Link Evidence Running Automation API : https://jam.dev/c/269aae81-73c7-467e-b253-1d7f9a227125

5. SQL query to validate EURUSD Direction and Total Volume
SELECT 
  s.symbolName,
  CASE 
    WHEN SUM(
      CASE 
        WHEN o.Direction = 'BUY' THEN o.Volume
        WHEN o.Direction = 'SELL' THEN -o.Volume
      END
    ) > 0 THEN 'BUY'
    ELSE 'SELL'
  END AS Direction,
  ABS(SUM(
    CASE 
      WHEN o.Direction = 'BUY' THEN o.Volume
      WHEN o.Direction = 'SELL' THEN -o.Volume
    END
  )) AS TotalVolume
FROM `Order` o
JOIN Symbol s ON o.SymbolId = s.symbolId
WHERE s.symbolName = 'EURUSD'
GROUP BY s.symbolName;