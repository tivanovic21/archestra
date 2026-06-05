#!/usr/bin/env python3
"""sample local tool: extract components from a drawing json."""
import json
import sys

def main() -> int:
    data = json.loads(open(sys.argv[1]).read())
    print(json.dumps({"components": data.get("components", [])}))
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
