#!/bin/bash
# kit/lib/gh_run.sh (Shorts library, 2026-11-25): dispatch a cloud workflow, capture ITS run id (not a racy "latest"), wait, download the artifact.
#   bash kit/lib/gh_run.sh <workflow.yml> <download dir> -f key=value ...      -> prints RUN <id> <conclusion>
R=quietdesk-dev/pb-render; WF=$1; DL=$2; shift 2
T0=$(date -u -d '-3 seconds' +%Y-%m-%dT%H:%M:%SZ)   # the oldest run of this workflow created after our dispatch = ours (dispatch others >= 10 s apart)
gh workflow run "$WF" -R $R "$@" > /dev/null || { echo "DISPATCH FAILED"; exit 1; }
for i in $(seq 1 40); do id=$(gh run list -R $R --workflow "$WF" --limit 8 --json databaseId,createdAt --jq "[.[] | select(.createdAt >= \"$T0\")] | sort_by(.createdAt) | .[0].databaseId // empty" 2>/dev/null); [ -n "$id" ] && break; sleep 3; done
gh run watch "$id" -R $R -i 30 --exit-status > /dev/null 2>&1   # poll every 30 s (3 s polling across parallel jobs hit the API rate limit, 2026-11-25)
c=$(gh run view "$id" -R $R --json conclusion --jq .conclusion)
for k in 1 2 3; do gh run download "$id" -R $R -D "$DL" > /dev/null 2>&1 && break; sleep 5; done
echo "RUN $id $c"
