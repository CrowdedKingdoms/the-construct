# Legal starting points for your game

**These are a starting point, not legal advice.** Crowded Kingdom Studios is not
your lawyer, does not review what you ship, and takes no responsibility for the
terms you publish. Have a lawyer look at them before you rely on them, and
before you take money, collect data from children, or launch anywhere with its
own rules.

## Why these are here

If you publish your game to the Crowdy Marketplace, the
[API Terms of Service](https://crowdedkingdoms.com/legal) require you to present
your own terms and privacy notice to your own players. Your players are your
players — Crowded Kingdoms has no relationship with them and owes them nothing.
Most people forking a starter repo have neither document, so here are two you
can start from.

| File | What it is |
| --- | --- |
| [`TEMPLATE-game-terms-of-service.md`](TEMPLATE-game-terms-of-service.md) | The agreement between you and your players |
| [`TEMPLATE-privacy-policy.md`](TEMPLATE-privacy-policy.md) | What data you collect and what happens to it |

## How to use them

1. Copy both into your own project and rename them.
2. Replace every `[BRACKETED]` placeholder. Search for `[` to find them all.
3. Delete sections that do not apply to you — there is no benefit to promising
   things about features you do not have.
4. Read the checklist below.
5. Get them reviewed.
6. Publish them at a stable URL and link them from your game before a player can
   sign up or play.

## Checklist

- [ ] Every `[BRACKETED]` placeholder replaced
- [ ] Your real legal entity name and a working contact address
- [ ] The minimum age you actually enforce, and how you enforce it
- [ ] If you collect anything from under-13s anywhere, COPPA applies and these
      templates do not cover it — get advice
- [ ] Governing law and venue you are actually willing to litigate in
- [ ] If you charge money: refunds, chargebacks, and consumer-protection rules
      in every market you sell to
- [ ] If you enable mods: who moderates them, and what happens when one is
      malicious or infringing
- [ ] Your privacy notice matches what your game actually does, including every
      analytics or advertising service you added
- [ ] Both documents reachable before signup, not buried in a menu

## One thing that is easy to miss

Your game runs on Crowded Kingdoms infrastructure, so data your players generate
passes through and is stored on it. Your privacy notice has to say so — the
template has a section for it. What Crowded Kingdoms may do with that data is
governed by the API Terms of Service you accepted, not by anything you write
here, and you cannot promise your players more than those terms allow.
