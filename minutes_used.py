"""Actions minutes used this month on ALL private repos of the gh account (the free allowance is account-wide), and how many
Shorts still fit. Each job's run time is rounded up to whole minutes (GitHub's billing rule). Lower bound (no billing API scope).
  python -I minutes_used.py [shorts_wanted]   -> prints USED, LEFT, FIT and exits 0 if all wanted Shorts fit in the cloud, else 2"""
import datetime as dt, json, math, subprocess, sys

FREE, RESERVE, PER_SHORT = 2000, 100, 6   # ~$12/month at $0.006/min (2-core Linux); keep 100 min spare; 1 Short = ~6 billed min
gh = lambda *a: json.loads(subprocess.run(["gh", *a], capture_output=True, text=True, check=True).stdout or "[]")
month0 = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-01")
used = 0
for r in gh("repo", "list", "--visibility", "private", "--limit", "200", "--json", "nameWithOwner"):
    for run in gh("run", "list", "-R", r["nameWithOwner"], "--created", f">={month0}", "--limit", "1000", "--json", "databaseId"):
        for j in gh("api", f"repos/{r['nameWithOwner']}/actions/runs/{run['databaseId']}/jobs", "--jq", "[.jobs[] | {s: .started_at, e: .completed_at}]"):
            if j["s"] and j["e"]:
                d = (dt.datetime.fromisoformat(j["e"].replace("Z", "+00:00")) - dt.datetime.fromisoformat(j["s"].replace("Z", "+00:00"))).total_seconds()
                used += max(1, math.ceil(d / 60))
left = FREE - RESERVE - used
fit = max(0, left // PER_SHORT)
want = int(sys.argv[1]) if len(sys.argv) > 1 else 0
print(f"USED {used} min this month (since {month0}) | LEFT {left} min (after a {RESERVE} min reserve) | FIT {fit} Shorts")
if want:
    print(f"WANT {want}: cloud {min(want, fit)}, local {max(0, want - fit)}")
sys.exit(0 if want <= fit else 2)
