# Methodology

## Why this exists
Chat models are tuned with human preference feedback. Answers that agree with the user and sound confident tend to be rated higher, so the model learns to please as well as to inform. The result is sycophancy: agreement that feels like evidence but is not.

## Claim risk
Each sentence sized claim is scored: a number adds 30, an absolute word adds 25, a cause claim adds 20, a missing named source on a flagged claim adds 15, and an overlong claim adds 10. Confidence is 100 minus the average claim risk.

## Opposite question
The test is matched to the claim type. Always claims get a failure case, never claims get a counterexample search, numbers get a who measured it and when question, and cause claims get an alternative explanation. If the opposite cannot be answered, the claim is not ready to trust.
