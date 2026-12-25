---
type: method
interface: IRenderMaterial
member: GetUDirection2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2013 SP5
categories: [ui]
---

# IRenderMaterial.GetUDirection2

Gets the U direction of the texture-based appearance.

## Signature

```csharp
void GetUDirection2(out System.Double UDir_X, out System.Double UDir_Y, out System.Double UDir_Z)
```

## Parameters

- `UDir_X` (System.Double): X coordinate of the U direction
- `UDir_Y` (System.Double): Y coordinate of the U direction
- `UDir_Z` (System.Double): Z coordinate of the U direction

## Remarks

Call IRenderMaterial::GetVDirection2 to get the V direction of the appearance.

## Availability

SOLIDWORKS 2013 SP5 and later

## Examples

- [IRenderMaterial](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IRenderMaterial.html)

## See Also

- `IRenderMaterial.SetUDirection2`
- `IRenderMaterial.SetVDirection2`
