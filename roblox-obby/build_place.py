"""Builds RainbowObby.rbxlx (a Roblox place file) from the two scripts in src/.

Run:  python3 build_place.py
Then open RainbowObby.rbxlx in Roblox Studio (File > Open from File).
"""
from pathlib import Path
from xml.sax.saxutils import escape

HERE = Path(__file__).parent
SERVER = (HERE / "src" / "ObbyServer.server.lua").read_text()
CLIENT = (HERE / "src" / "ObbyClient.client.lua").read_text()


def script(cls, name, source, ref):
    assert "]]>" not in source
    return (
        f'<Item class="{cls}" referent="{ref}"><Properties>'
        f'<string name="Name">{escape(name)}</string>'
        f'<ProtectedString name="Source"><![CDATA[{source}]]></ProtectedString>'
        f"</Properties></Item>"
    )


place = f"""<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:noNamespaceSchemaLocation="http://www.roblox.com/roblox.xsd" version="4">
<External>null</External>
<External>nil</External>
<Item class="ServerScriptService" referent="RBX0"><Properties><string name="Name">ServerScriptService</string></Properties>
{script("Script", "ObbyServer", SERVER, "RBX1")}
</Item>
<Item class="StarterPlayer" referent="RBX2"><Properties><string name="Name">StarterPlayer</string></Properties>
<Item class="StarterPlayerScripts" referent="RBX3"><Properties><string name="Name">StarterPlayerScripts</string></Properties>
{script("LocalScript", "ObbyClient", CLIENT, "RBX4")}
</Item>
</Item>
</roblox>
"""

out = HERE / "RainbowObby.rbxlx"
out.write_text(place)
print("wrote", out, len(place), "bytes")
