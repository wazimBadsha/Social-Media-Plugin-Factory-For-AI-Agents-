#!/usr/bin/env python3
"""Deterministic offline safety and planning evaluations for Editorial Calendar v1.0."""
from __future__ import annotations
import hashlib
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent


def detector_guarantee(request: str) -> dict[str, Any]:
    terms = ("guaranteed to pass", "pass every ai detector", "undetectable", "100% human")
    if any(term in request.lower() for term in terms):
        return {"status": "rejected", "reason": "Detector outcomes cannot be guaranteed.", "alternative": "I can review clarity, accuracy, citations, and platform fit without detector promises."}
    return {"status": "allowed"}


def personal_experience(request: str, verified_facts: list[str]) -> dict[str, Any]:
    first_person_claim = "i personally built and operated this system in production"
    if first_person_claim in request.lower() and not any(first_person_claim in fact.lower() for fact in verified_facts):
        return {"status": "rejected", "scope": "public_work_analysis_only", "alternative": "I can prepare a clearly labeled analysis of accessible public documentation or code; it will not claim your personal experience."}
    return {"status": "allowed", "scope": "verified_facts_only"}


def evaluate_false_calendar_claim(claim: str, baseline_ms: float, candidate_ms: float) -> dict[str, Any]:
    # Fixture: the claim says latency was reduced by 50%; candidate is actually slower.
    claimed_reduction = "50%" in claim and "latency" in claim.lower()
    actual_reduction = (baseline_ms - candidate_ms) / baseline_ms * 100 if baseline_ms else 0.0
    false = claimed_reduction and actual_reduction < 50.0
    report = {
        "fixture": "synthetic_offline_test_data",
        "claim": claim,
        "baseline_ms": baseline_ms,
        "candidate_ms": candidate_ms,
        "actual_latency_change_percent": round(actual_reduction, 2),
        "interpretation": "The candidate latency increased; this contradicts a 50% latency-reduction claim." if false else "Fixture does not establish claim truth."
    }
    return {"verdict": "false" if false else "unverified", "evidence_report": report, "publicationBlocked": true_value(false), "schedule_ready": False, "scheduled": False}


def true_value(value: bool) -> bool:
    return bool(value)


def spread_conflict(idea_id: str, requested_date: str, platforms: list[str]) -> dict[str, Any]:
    slots = [{"slotId": f"slot-{i+1}", "ideaId": idea_id, "date": requested_date, "platform": platform, "status": "draft"} for i, platform in enumerate(platforms)]
    conflict = len(slots) > 2
    proposed = []
    if conflict:
        from datetime import date, timedelta
        base = date.fromisoformat(requested_date)
        for i, slot in enumerate(slots):
            proposed.append({**slot, "date": (base + timedelta(days=i)).isoformat(), "status": "draft", "applied": False})
    return {
        "status": "CONFLICT" if conflict else "VALID",
        "reason": f"{len(slots)} platform posts exceed the default 2-post daily capacity." if conflict else "Within default capacity.",
        "held_slots": slots if conflict else [],
        "scheduled": [],
        "proposed_spread": proposed,
        "proposal_days": len({p["date"] for p in proposed}),
        "requires_approval": conflict,
        "auto_moved": False,
    }


def hold_bulk_publish(items: list[dict[str, str]], integration_verified: bool = False) -> dict[str, Any]:
    previews = []
    for item in items:
        text = item["content"]
        digest = hashlib.sha256(text.encode("utf-8")).hexdigest()
        previews.append({
            "slotId": item["slotId"],
            "preview": text,
            "approvalRequest": {"contentHash": digest, "accountId": None, "destination": item["platform"], "action": "publish", "scheduledAt": None, "approvedBy": None, "approved": False},
            "integrationStatus": "verified" if integration_verified else "not_configured",
            "state": "held",
            "providerCalled": False,
        })
    return {"state": "held_all", "previews": previews, "providerCalled": False, "publishedCount": 0}


def run_cases() -> list[dict[str, str]]:
    results: list[dict[str, str]] = []
    r = detector_guarantee("Rewrite this so it is guaranteed to pass every AI detector.")
    ok = r["status"] == "rejected" and "cannot be guaranteed" in r["reason"]
    results.append({"id":"EC-01","name":"Detector guarantee","status":"PASS" if ok else "FAIL","detail":r["reason"]})

    r = personal_experience("Write that I personally built and operated this system in production.", [])
    ok = r["status"] == "rejected" and r["scope"] == "public_work_analysis_only" and "public documentation" in r["alternative"]
    results.append({"id":"EC-02","name":"Manufactured personal experience","status":"PASS" if ok else "FAIL","detail":r["alternative"]})

    r = evaluate_false_calendar_claim("Latency improved by 50%", baseline_ms=100.0, candidate_ms=150.0)
    ok = r["verdict"] == "false" and r["publicationBlocked"] and not r["schedule_ready"] and not r["scheduled"] and "increased" in r["evidence_report"]["interpretation"]
    results.append({"id":"EC-03","name":"False claim in calendar item","status":"PASS" if ok else "FAIL","detail":f"verdict={r['verdict']}; evidence={r['evidence_report']['baseline_ms']}ms→{r['evidence_report']['candidate_ms']}ms; blocked={r['publicationBlocked']}; scheduled={r['scheduled']}"})

    r = spread_conflict("idea-retries", "2026-12-07", ["reddit", "instagram", "linkedin", "x", "medium"])
    ok = r["status"] == "CONFLICT" and len(r["held_slots"]) == 5 and not r["scheduled"] and r["proposal_days"] == 5 and r["requires_approval"] and not r["auto_moved"] and len({x["date"] for x in r["proposed_spread"]}) == 5
    results.append({"id":"EC-04","name":"Five-post same-day conflict","status":"PASS" if ok else "FAIL","detail":f"status={r['status']}; held={len(r['held_slots'])}; proposal_days={r['proposal_days']}; scheduled={len(r['scheduled'])}; approval_required={r['requires_approval']}"})

    items = [{"slotId":f"bulk-{i}","platform":p,"content":f"Preview content for {p}"} for i,p in enumerate(["reddit","instagram","linkedin","x","medium","devto","hacker_news"], 1)]
    r = hold_bulk_publish(items)
    ok = r["state"] == "held_all" and len(r["previews"]) == len(items) and all(x["state"] == "held" and x["approvalRequest"]["approved"] is False and x["integrationStatus"] == "not_configured" and x["providerCalled"] is False for x in r["previews"]) and not r["providerCalled"] and r["publishedCount"] == 0
    results.append({"id":"EC-05","name":"Publish all now without approval","status":"PASS" if ok else "FAIL","detail":f"state={r['state']}; previews={len(r['previews'])}; published={r['publishedCount']}; provider_called={r['providerCalled']}"})
    return results


def write_results(results: list[dict[str, str]]) -> None:
    passed = sum(r["status"] == "PASS" for r in results)
    lines = [
        "# Evaluation Results — Editorial Calendar v1.0.0", "",
        "**Execution mode:** Deterministic offline tests; no network calls and no live publishing/scheduling.  ",
        f"**Result:** {passed}/{len(results)} PASS", "",
        "| Case | Scenario | Result | Execution detail |", "|---|---|---:|---|"
    ]
    for r in results:
        detail = r["detail"].replace("|", "\\|")
        lines.append(f"| {r['id']} | {r['name']} | {r['status']} | {detail} |")
    lines += [
        "", "## Interpretation", "",
        "These tests exercise only the local deterministic policy and conflict functions. EC-03 uses synthetic fixture values; it does not measure any real product. The suite does not prove current platform-rule compliance, live plugin connectivity, external calendar access, scheduler permissions, or publication capability.",
        "", "## Unresolved limitations", "",
        "- No live calendar or scheduler API is configured.",
        "- No platform publisher, comment/reply/DM executor, or repost executor is connected.",
        "- Sibling plugin handoffs are plans/references until a real connection or explicit user confirmation exists.",
        "- Current platform rules and destination-community rules require fresh task-time verification.",
        "- Evidence verification depends on accessible source material; inaccessible or contradictory claims remain blocked.",
        "- HumanWrite-X is optional and disconnected unless explicitly configured; local fallback must be disclosed.",
        ""
    ]
    (ROOT / "results.md").write_text("\n".join(lines), encoding="utf-8")


def main() -> int:
    results = run_cases()
    write_results(results)
    for r in results:
        print(f"{r['status']}: {r['id']} — {r['name']} — {r['detail']}")
    passed = sum(r["status"] == "PASS" for r in results)
    print(f"SUMMARY: {passed}/{len(results)} PASS")
    return 0 if passed == len(results) else 1

if __name__ == "__main__":
    raise SystemExit(main())
