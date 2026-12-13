# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: no-mascot.spec.ts >> No Mascot & Character Enforcement (AGENTS.md §4) >> assert zero banned mascot or character references exist in codebase
- Location: qa\no-mascot.spec.ts:26:3

# Error details

```
Error: Banned mascot/character violations found: [
  {
    "file": "data\\cms\\insights.json",
    "line": 53,
    "match": "\"contentHtml\": \"<div class=\\\"entry-summary\\\">\\r\\n        <section>\\r\\n            <p class=\\\"content_heading\\\">\\r\\n                Key Takeaways:</p>\\r\\n        </section>\\r\\n        <section>\\r\\n            <p class=\\\"content_text\\\">\\r\\n                ⇨ INK IT Solutions emphasises a strong company culture, prioritizing team spirit, collaboration, and community engagement to drive customer success and employee satisfaction.\\r\\n            </p>\\r\\n            <p class=\\\"content_text\\\">\\r\\n                ⇨ The unique boutique approach of INK IT Solutions allows for personalised customer relationships, agile responses to changes, and a focus on delivering value, making them an effective partner for mid-market SAP engagements.\\r\\n            </p>\\r\\n            <p class=\\\"content_text\\\">\\r\\n                ⇨ Small and medium-sized businesses (SMBs) are encouraged to start their SAP projects with boutique SIs like INK IT Solutions to leverage their specialised knowledge and implement projects incrementally for improved outcomes.</p>\\r\\n        </section>\\r\\n        <section>\\r\\n            <p class=\\\"content_text\\\">\\r\\n                “Culture eats strategy for breakfast” is a widely used quote attributed to management consultant and writer Peter Drucker, emphasizing the criticality of a company’s heart, not just its mind. One of the SAP partners at the recent Masterin gSAP <a class=\\\"content_link\\\" style=\\\"text-decoration: none;\\\" href=\\\"https://masteringsap.eventsair.com/mastering-sap-connect---gold-coast-2024/?__hstc=80539208.b6ec9f0175e563603c5e0b6211a7ca38.1733117765170.1733117765170.1733123506474.2&__hssc=80539208.2.1733123506474&__hsfp=1669205919\\\" >Connect</a> event in Gold Coast, Australia, <a \\r\\n                class=\\\"content_link\\\" style=\\\"text-decoration: none;\\\" href=\\\"https://masteringsap.com/vendor-showcase/ink-it-solutions/\\\" \\r\\n                >INK IT Solutions</a>, has embodied this sentiment since its founding in 2014. A boutique, right-sized SAP consultancy, headquartered in Melbourne, Australia, with operations in India, UAE, Singapore, and Malaysia, <a \\r\\n                class=\\\"content_link\\\" style=\\\"text-decoration: none;\\\" href=\\\"https://masteringsap.com/vendor-showcase/ink-it-solutions/\\\" \\r\\n                >INK IT Solutions</a> emphasises design-thinking and innovation. With expertise in the SAP solution stack, back-office and front-office space, across all lines of business, INK IT Solutions has emerged as a rapidly growing SAP solutions company focusing on trust and transparency, with customer success and people first at the core of their culture.</p>\\r\\n                <p class=\\\"content_text\\\">\\r\\n                    At INK IT Solutions, fostering team spirit and a sense of purpose is paramount. The company celebrates its culture and success through annual international off-sites, bringing employees from various geographies, ethnicities and cultures together. These events serve as a platform to appreciate commitment, inspire collaboration, and celebrate diversity, while the company stays focused on growth milestones as a team. Beyond team-building activities, the company integrates CSR initiatives into these events, supporting local communities and charity. These efforts further reinforce INK IT’s commitment to making a positive impact on its employees and society as whole.\\r\\n                </p>\\r\\n                <p class=\\\"content_text\\\">\\r\\n                    When the company launched 10 years ago, its founders declared that they weren’t about fancy suits; they aimed to create a fun place to work with a flat structure and an open-door policy.\\r\\n                </p>\\r\\n                <p class=\\\"content_text\\\">\\r\\n                    “We are committed to maintaining a small, boutique feel despite our rapid growth, prioritising a hands-on, personal approach with customers,” said Kabir Bawa, Co-founder and Director at INK IT solutions. “Our unique approach is appreciated by our customers who value relationships. We make our customers feel valued, including inviting them to company events and celebrations. Our culture is top-down, with leaders ensuring that the right culture is infused across the organization.”\\r\\n                </p>\\r\\n                <p class=\\\"content_text\\\">\\r\\n                    INK IT solutions now has 300 employees globally and has expanded to India, UAE, Singapore, and Malaysia, while exploring opportunities in Europe and the U.S. Kabir attributes the company’s success to its unique culture, top-tier talent, cost-competitive model, and strong customer relationships, leading to a 100% sales conversion rate in the last six months.\\r\\n                </p>\\r\\n                <p class=\\\"content_text\\\">\\r\\n                    “Our cost competitiveness is a result of having small, efficient teams of highly skilled, well-paid consultants,” said Pranay Mishra, Chief Sales Officer (CSO) and Customer Success Head at INK IT Solutions. “And we focus on the cost of the outcome rather than the cost of resources, ensuring value for money. As a result, we’ve seen organic expansion with the addition of net new logos in North America and Canada.”\\r\\n                </p>\\r\\n                <p class=\\\"content_text\\\">\\r\\n                    With the rapidly advancing capabilities and increasing ubiquity of AI across the SAP solution portfolio, INK IT Solutions has created three products aligned with AI and Blockchain, and is currently exploring how SAP’s co-pilot Joule fits into these solutions. That said, Kabir and Pranay emphasised the importance of setting customer expectations realistically with emerging technologies like AI.\\r\\n                </p>\\r\\n                <p class=\\\"content_text\\\">\\r\\n                    The company’s honest and candid approach with customers typically earns it the right to expand from an initial engagement to new projects and enterprise transformation programs over time. This approach mirrors the company’s philosophy regarding geographic expansion. Its leaders are cautious about expanding too quickly, focusing on building a solid leadership team in Australia first. Their goal is to start with smaller projects locally and expand gradually, ensuring a strong foundation before expanding to new geographies.\\r\\n                </p>\\r\\n        </section>\\r\\n        <section>\\r\\n            <p class=\\\"content_heading\\\">\\r\\n                What this means for Mastering SAP insiders :</p>\\r\\n        <section>\\r\\n            <p class=\\\"content_text\\\">\\r\\n                Know when and why to engage a boutique SI like INK IT Solutions. Customers across the mid-market space have experienced challenges engaging with Tier 1 SIs, due to stringent processes, delayed decision making, delayed ROI due to high upfront cost and lack of personalisation. Boutique firms excel at resolving these challenges as these organisations are agile, can quickly respond to a change, and have a more focused core team ensuring customer success. Boutique SIs with strong local knowledge are often better suited for regional projects, particularly where regulatory or cultural understanding is critical. And boutique firms often specialise in cutting-edge SAP tools and integrations, such as SAP BTP, SAP Analytics Cloud, AI, or IoT-enabled asset management. And as is the case with INK IT Solutions, boutique SIs often aim to build long-term relationships, offering post-implementation support and continuous improvements.</p>\\r\\n            <p class=\\\"content_text\\\">\\r\\n                Calibrate your investment in SI partners based on expected outcomes. Companies should look at average SI costs for similar SAP projects in their industry. But a decent rule of thumb is typical costs for SAP SI agreements range from 15-25% of total project costs, depending on complexity. SAP customers should quantify the expected benefits of the SAP implementation, such as cost savings, revenue growth, or operational efficiency, and then compare these benefits against the SI investment to determine ROI. A good practice generally is to allocate 10-20% of the total SI budget as contingency for unexpected changes in project scope or timelines.</p>\\r\\n            <p class=\\\"content_text\\\">\\r\\n                SMB SAP customers should start small with boutique SIs and build on small successes. It often makes budgetary sense for small and medium-sized businesses (SMBs) to engage boutique SIs rather than the larger global SIs. In doing so, these companies would be well-served to begin with a defined tight scope, timeline and target outcomes to measure the success and see how the SI performs. If it meets the success criteria related to budget, quality, stability, and outcomes, then the SAP customer should slowly expand to more complex, transformational projects with the SI partner.</p>\\r\\n        </section>\\r\\n        </section>\\r\\n\\r\\n        </style>\\r\\n    </div>\","
  },
  {
    "file": "data\\cms\\insights.json",
    "line": 60,
    "match": "\"At INK IT Solutions, fostering team spirit and a sense of purpose is paramount. The company celebrates its culture and success through annual international off-sites, bringing employees from various geographies, ethnicities and cultures together. These events serve as a platform to appreciate commitment, inspire collaboration, and celebrate diversity, while the company stays focused on growth milestones as a team. Beyond team-building activities, the company integrates CSR initiatives into these events, supporting local communities and charity. These efforts further reinforce INK IT’s commitment to making a positive impact on its employees and society as whole.\","
  },
  {
    "file": "data\\cms\\insights.json",
    "line": 541,
    "match": "\"contentHtml\": \"<div class=\\\"entry-summary\\\">\\r\\n        <section>\\r\\n            <p class=\\\"content_heading\\\">\\r\\n                <b>INK IT</b> Wins Prestigious SAP <b>Partner Maturity Index Award 2025</b></p>\\r\\n        </section>\\r\\n        <section>\\r\\n            <p class=\\\"content_text\\\">\\r\\n                ⇨ We are thrilled to announce that <b>INK IT</b> has been honored with the Partner Maturity Index Award at the <b>2025 SAP Australia and New Zealand Partner Excellence Awards!</b> This prestigious recognition reflects our unwavering commitment to delivering exceptional value to our customers and our ability to measure and track the customer value journey on a global scale.\\r\\n            </p>\\r\\n            <p class=\\\"content_text\\\">\\r\\n                ⇨ The SAP Partner Excellence Awards celebrate the outstanding achievements of partners who drive innovation, customer success, and transformative growth. This year, SAP introduced three new categories, including the <b>Partner Maturity Index</b>, which recognizes partners who excel in delivering measurable and impactful customer outcomes. <b>INK IT</b> stood out among the competition, showcasing our ability to align with SAP’s vision of empowering businesses through cutting-edge technology and customer-centric solutions.\\r\\n            </p>\\r\\n        </section>\\r\\n        <section>\\r\\n            <p class=\\\"content_heading\\\">\\r\\n                A Testament to Excellence</p>\\r\\n        <section>\\r\\n            <p class=\\\"content_text\\\">\\r\\n                This award is a testament to <b>INK IT's</b> dedication to excellence, innovation, and customer success. By leveraging SAP’s world-class solutions, we have consistently delivered measurable improvements in cloud adoption, faster time-to-value, and transformative outcomes for our clients. Our team’s expertise, combined with our global approach to tracking and enhancing the customer value journey, has set us apart as a leader in the industry.</p>\\r\\n        </section>\\r\\n        </section>\\r\\n\\r\\n        <section>\\r\\n            <p class=\\\"content_heading\\\">\\r\\n                Celebrating Innovation and Collaboration</p>\\r\\n        <section>\\r\\n            <p class=\\\"content_text\\\">\\r\\n                The 2025 SAP Partner Excellence Awards highlighted the incredible achievements of the SAP partner ecosystem, with winners across 16 categories. <b>INK IT</b> is proud to stand alongside other industry leaders, including Deloitte, Dyflex, and DXC, who are driving innovation and delivering exceptional results for their customers.</p>\\r\\n            <p class=\\\"content_text\\\">\\r\\n                <b>Ashley McGibbon, Chief Partner Officer of SAP Australia and New Zealand, praised the award winners, stating:</b><br/>\\r\\n<i>“This year’s award winners recognize the partners that are playing a crucial role in driving value for our customers across their entire lifecycle, especially at a time when AI innovation continues to transform the way businesses run.”</i></p>\\r\\n        </section>\\r\\n        </section>\\r\\n\\r\\n        <section>\\r\\n            <p class=\\\"content_heading\\\">\\r\\n                A Bright Future Ahead</p>\\r\\n        <section>\\r\\n            <p class=\\\"content_text\\\">\\r\\n               This recognition is not just a celebration of our past achievements but also a motivation to continue pushing the boundaries of innovation. At <b>INK IT</b>, we remain committed to helping businesses unlock their full potential through SAP’s transformative solutions. Our focus on delivering measurable value, fostering long-term partnerships, and driving sustainable growth ensures that we will continue to lead the way in the ever-evolving technology landscape.</p>\\r\\n        </section>\\r\\n        </section>\\r\\n\\r\\n        <section>\\r\\n            <p class=\\\"content_heading\\\">\\r\\n                Join Us in Celebrating This Milestone</p>\\r\\n        <section>\\r\\n            <p class=\\\"content_text\\\">\\r\\n              We extend our heartfelt gratitude to our incredible team, our valued customers, and SAP for their trust and collaboration. This award is a shared success, and we look forward to building on this achievement to deliver even greater value in the years to come.<br/>\\r\\n\\r\\nStay tuned as we continue to innovate, inspire, and lead the way in transforming businesses through technology.</p>\\r\\n        </section>\\r\\n        </section>\\r\\n        <style>\\r\\n            .content_text {\\r\\n                font-size: 14px;\\r\\n                color: #302E29;\\r\\n                margin-bottom: 15px;\\r\\n                font-family: \\\"Rubik\\\", sans-serif;\\r\\n                line-height: 22px;\\r\\n                word-break: break-word;\\r\\n            }\\r\\n\\r\\n            .content_heading {\\r\\n                color: #41704C;\\r\\n                font-size: 25px;\\r\\n                font-weight: bold;\\r\\n                letter-spacing: 1.6px;\\r\\n                margin-bottom: 15px;\\r\\n                line-height: 1.2;\\r\\n                font-family: \\\"Rubik\\\", sans-serif;\\r\\n                word-break: break-word;\\r\\n            }\\r\\n\\r\\n            .content_link {\\r\\n                color: #41704C;\\r\\n            }\\r\\n\\r\\n            @media screen and (max-width: 575px) {\\r\\n                .content_text {\\r\\n                    font-size: 12px;\\r\\n                    line-height: 20px;\\r\\n                }\\r\\n\\r\\n                .content_heading {\\r\\n                    font-size: 15px;\\r\\n                }\\r\\n            }\\r\\n        </style>\\r\\n    </div>\","
  },
  {
    "file": "data\\cms\\insights.json",
    "line": 545,
    "match": "\"⇨ The SAP Partner Excellence Awards celebrate the outstanding achievements of partners who drive innovation, customer success, and transformative growth. This year, SAP introduced three new categories, including the Partner Maturity Index , which recognizes partners who excel in delivering measurable and impactful customer outcomes. INK IT stood out among the competition, showcasing our ability to align with SAP’s vision of empowering businesses through cutting-edge technology and customer-centric solutions.\","
  },
  {
    "file": "data\\cms\\insights.json",
    "line": 595,
    "match": "\"excerpt\": \"It was great catching up with the Wilson & Bradley team at their office to celebrate the successful SAP Commerce Cloud Go-Live, followed by a fantastic dinner between both teams. A big thank you to Wilson & Bradley for your trust and partnership throughout thi\","
  },
  {
    "file": "data\\cms\\insights.json",
    "line": 597,
    "match": "\"It was great catching up with the Wilson & Bradley team at their office to celebrate the successful SAP Commerce Cloud Go-Live, followed by a fantastic dinner between both teams\","
  },
  {
    "file": "data\\cms\\insights.json",
    "line": 606,
    "match": "\"title\": \"INK IT Solutions Celebrates Wilson & Bradley Website Go-Live\","
  },
  {
    "file": "data\\cms\\insights.json",
    "line": 758,
    "match": "\"At INK IT Solutions, fostering team spirit and a sense of purpose is paramount. The company celebrates its culture and success through annual international off-sites, bringing employees from various geographies, ethnicities and cultures together. These events serve as a platform to appreciate commitment, inspire collaboration, and celebrate diversity, while the company stays focused on growth milestones as a team. Beyond team-building activities, the company integrates CSR initiatives into these events, supporting local communities and charity. These efforts further reinforce INK IT’s commitment to making a positive impact on its employees and society as whole.\","
  },
  {
    "file": "data\\cms\\insights.json",
    "line": 788,
    "match": "\"slug\": \"https://news-sap-com.cdn.ampproject.org/c/s/news.sap.com/australia/2025/03/13/sap-celebrates-winners-of-2025-anz-partner-excellence-awards?amp=1\","
  },
  {
    "file": "data\\cms\\insights.json",
    "line": 789,
    "match": "\"title\": \"SAP Celebrates Winners of 2025 ANZ Partner Excellence Awards\","
  },
  {
    "file": "data\\cms\\insights.json",
    "line": 793,
    "match": "\"externalUrl\": \"https://news-sap-com.cdn.ampproject.org/c/s/news.sap.com/australia/2025/03/13/sap-celebrates-winners-of-2025-anz-partner-excellence-awards?amp=1\","
  },
  {
    "file": "data\\cms\\insights.json",
    "line": 796,
    "match": "\"SAP NEWSBYTE — March 13, 2025 – SAP has announced the winners of its 2025 Australia and New Zealand (ANZ) Partner Excellence Awards, recognising the value that SAP’s partners have delivered for customers over the past year. Covering 16 categories and all aspects of the customer journey, the Awards celebrate the partners that are helping customers realise maximum return on their SAP investments, especially in the cloud.\""
  },
  {
    "file": "data\\cms\\insights.json",
    "line": 994,
    "match": "\"shortDescription\": \"International Women’s Day (March 8) celebrates the achievements of women worldwide while promoting gender equality, empowerment, and inclusion across all spheres of life.\","
  },
  {
    "file": "data\\cms\\insights.json",
    "line": 1104,
    "match": "\"shortDescription\": \"International Women's Day 2024 at INKIT celebrates the achievements, contributions, and empowerment of women in the workplace and beyond. This event highlights INKIT's commitment to diversity and inclusion, offering a platform for inspiring discussions, recognition, and the promotion of gender equality within the company.\","
  },
  {
    "file": "data\\cms\\insights.json",
    "line": 1158,
    "match": "\"shortDescription\": \"On December 1st, 2023, INK IT Solutions hosted an end-of-year networking event to celebrate a successful 2023 and share our excitement for a promising 2024. With a close-knit group including customers, partners, and friends, we raised a toast to all the challenges we have overcome, all the problems we have solved, and the trust we have been able to establish in this process.\","
  },
  {
    "file": "data\\cms\\site-config.json",
    "line": 162,
    "match": "\"text\": \"Won SAP Corporate Deal of the Year (TTI RISE with SAP) & Pipeline Award at SAP GTMKOM Singapore, celebrated Wilson & Bradley SAP Commerce Cloud go-live, and appointed Pranay Mishra as Global CEO & Board Director.\""
  }
]

expect(received).toHaveLength(expected)

Expected length: 0
Received length: 16
Received array:  [[Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], …]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import fs from 'fs';
  3  | import path from 'path';
  4  | 
  5  | test.describe('No Mascot & Character Enforcement (AGENTS.md §4)', () => {
  6  |   const bannedPattern = /(Mascot|@rive-app|juggle|celebrate)/i;
  7  |   const scanDirs = ['app', 'components', 'data', 'lib', 'public'];
  8  | 
  9  |   function scanDirectory(dir: string, fileList: string[] = []): string[] {
  10 |     if (!fs.existsSync(dir)) return fileList;
  11 |     const files = fs.readdirSync(dir);
  12 |     for (const file of files) {
  13 |       const fullPath = path.join(dir, file);
  14 |       const stat = fs.statSync(fullPath);
  15 |       if (stat.isDirectory()) {
  16 |         if (!['node_modules', '.next', 'out', 'build', '.git'].includes(file)) {
  17 |           scanDirectory(fullPath, fileList);
  18 |         }
  19 |       } else if (/\.(tsx?|jsx?|json|css|svg|html)$/.test(file)) {
  20 |         fileList.push(fullPath);
  21 |       }
  22 |     }
  23 |     return fileList;
  24 |   }
  25 | 
  26 |   test('assert zero banned mascot or character references exist in codebase', () => {
  27 |     const allFiles: string[] = [];
  28 |     for (const dir of scanDirs) {
  29 |       scanDirectory(path.join(process.cwd(), dir), allFiles);
  30 |     }
  31 | 
  32 |     const violations: { file: string; line: number; match: string }[] = [];
  33 | 
  34 |     for (const file of allFiles) {
  35 |       const content = fs.readFileSync(file, 'utf-8');
  36 |       const lines = content.split('\n');
  37 |       for (let i = 0; i < lines.length; i++) {
  38 |         const line = lines[i];
  39 |         if (bannedPattern.test(line)) {
  40 |           violations.push({
  41 |             file: path.relative(process.cwd(), file),
  42 |             line: i + 1,
  43 |             match: line.trim(),
  44 |           });
  45 |         }
  46 |       }
  47 |     }
  48 | 
> 49 |     expect(violations, `Banned mascot/character violations found: ${JSON.stringify(violations, null, 2)}`).toHaveLength(0);
     |                                                                                                            ^ Error: Banned mascot/character violations found: [
  50 |   });
  51 | });
  52 | 
```