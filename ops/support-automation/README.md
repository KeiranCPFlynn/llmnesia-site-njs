# LLMnesia Support Automation

SA-00 data path and Gmail proof, 2026-09-24. This is the setup record for the support-only workflow. No AI triage, trigger, automatic draft, or send is enabled. The founder declined Gmail access to the personal mailbox because the requested permission was too broad.

## Data path and processors

1. Website contact submissions go to Web3Forms. Extension issue reports open the same site form with a prefilled diagnostic report, which the reporter can edit before submission.
2. Web3Forms delivers mail addressed to `hello@llmnesia.com`. Cloudflare Email Routing forwards that address to the founder's Gmail account.
3. Gmail stores the raw support conversation. The support account role is a forwarded recipient with `hello@llmnesia.com` configured as a Gmail send-as alias.
4. The separate, Sheet-bound **LLMnesia Support Automation** Apps Script project and private **LLMnesia Support** Google Sheet were created. The project is paused with no Gmail code or authorisation. Apps Script and Google Sheets are planned Google processors for the support workflow.
5. OpenAI is the planned AI processor for redacted normal reports only. It is not connected in SA-00. Sensitive reports and attachments must not be sent to the AI API.

The support Sheet is separate from the leads and waitlist Sheets. The Apps Script project is separate from the Vault founding-offer and leads webhook project. The new Sheet is private to its owner.

## SA-00 evidence

- Gmail searches for `to:hello@llmnesia.com`, `subject:"LLMnesia website contact"`, and `subject:"LLMnesia indexing issue:"` each found recent messages within 30 days.
- Both website contact and extension indexing issue messages are present in the same connected Gmail account.
- Gmail profile and message headers show the public address is forwarded to the effective account. Gmail **Accounts and Import** shows `hello@llmnesia.com` under **Send mail as**.
- Sheet and bound Apps Script project: created on 2026-09-24, private Sheet sharing verified in the UI.
- Apps Script mailbox check: not run. The permission prompt requested access to send, receive, and delete all mail in the personal account. The founder declined it.
- Apps Script draft-only proof: not run. No test draft was created or sent.
- The Gmail proof functions were removed from the script project after the declined prompt. No trigger was created.
- `gmail_path: fail` for the personal Gmail account.

## Proposed retention, pending founder confirmation

- Raw support mail in Gmail: 12 months after closure.
- Resolved operational Sheet rows: 180 days, then delete or reduce to non-identifying aggregate metrics.
- Do not put these periods in customer-facing privacy text until confirmed.

## Architecture decision needed

Do not request Gmail permission on the personal account again. A real, dedicated Google Workspace mailbox for `hello@llmnesia.com` would keep mailbox-wide OAuth access away from personal mail while preserving Gmail drafts, but it is a paid option. A second free Gmail account using the public address as a third-party send-as identity is not durable because Google plans to end that feature in January 2027. For the low-cost pilot, a Cloudflare Email Worker could forward only support mail to the personal account and populate the queue without Gmail OAuth. Proposed replies would initially be reviewed as Sheet text and copied into Gmail manually. Revise later SA cards after the founder chooses a path.
