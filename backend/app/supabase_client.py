import json
import os
import urllib.error
import urllib.parse
import urllib.request

from dotenv import load_dotenv


load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL", "").strip().rstrip("/")
SUPABASE_KEY = (
    os.getenv("SUPABASE_PUBLISHABLE_KEY")
    or os.getenv("SUPABASE_KEY")
    or ""
).strip()


class SupabaseResponse:
    def __init__(self, data=None, count=None):
        self.data = data or []
        self.count = count


class SupabaseTableQuery:
    def __init__(self, client, table):
        self.client = client
        self.table = table
        self.method = "GET"
        self.params = {}
        self.payload = None
        self.count_exact = False

    def select(self, columns="*", count=None):
        self.params["select"] = columns
        self.count_exact = count == "exact"
        return self

    def eq(self, column, value):
        self.params[column] = f"eq.{value}"
        return self

    def ilike(self, column, value):
        self.params[column] = f"ilike.{value}"
        return self

    def insert(self, payload):
        self.method = "POST"
        self.payload = payload
        return self

    def execute(self):
        if not self.client.configured:
            raise RuntimeError(
                "Supabase is not configured. Set SUPABASE_URL and "
                "SUPABASE_PUBLISHABLE_KEY in backend/.env"
            )

        rest_url = f"{self.client.url}/rest/v1/{urllib.parse.quote(self.table)}"
        query = urllib.parse.urlencode(self.params)
        if query:
            rest_url = f"{rest_url}?{query}"

        headers = {
            "apikey": self.client.key,
            "Authorization": f"Bearer {self.client.key}",
            "Accept": "application/json",
        }
        if self.payload is not None:
            headers["Content-Type"] = "application/json"
            headers["Prefer"] = "return=representation"
        elif self.count_exact:
            headers["Prefer"] = "count=exact"

        body = None
        if self.payload is not None:
            body = json.dumps(self.payload).encode("utf-8")

        request = urllib.request.Request(
            rest_url,
            data=body,
            headers=headers,
            method=self.method,
        )
        try:
            with urllib.request.urlopen(request, timeout=15) as response:
                raw = response.read()
                data = json.loads(raw.decode("utf-8")) if raw else []
                count = None
                if self.count_exact:
                    content_range = response.headers.get("Content-Range", "")
                    if "/" in content_range:
                        count_text = content_range.rsplit("/", 1)[-1]
                        if count_text != "*":
                            count = int(count_text)
        except urllib.error.HTTPError as exc:
            detail = exc.read().decode("utf-8", "replace")
            raise RuntimeError(
                f"Supabase request failed ({exc.code}): {detail}"
            ) from exc
        except urllib.error.URLError as exc:
            raise RuntimeError(f"Cannot reach Supabase: {exc.reason}") from exc

        if not isinstance(data, list):
            data = [data]
        return SupabaseResponse(data=data, count=count)


class SupabaseRestClient:
    def __init__(self, url, key):
        self.url = url
        self.key = key
        self.configured = bool(url and key)

    def table(self, table):
        return SupabaseTableQuery(self, table)


supabase = SupabaseRestClient(SUPABASE_URL, SUPABASE_KEY)

if supabase.configured:
    print("Supabase REST client configured")
else:
    print("WARNING: Supabase credentials are missing")
