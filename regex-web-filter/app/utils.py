import re

def validate_with_regex(pattern, text):
    try:
        regex = re.compile(pattern)
        matches = regex.findall(text)
        return {
            "pattern": pattern,
            "input": text,
            "matches": matches,
            "count": len(matches)
        }
    except re.error as e:
        return {"error": f"Invalid regex: {e}"}
