---
type: method
interface: IRenderMaterial
member: GetVDirection2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2013 SP5
categories: [ui]
---

# IRenderMaterial.GetVDirection2

Gets the V direction of the texture-based appearance.

## Signature

```csharp
void GetVDirection2(out System.Double VDir_X, out System.Double VDir_Y, out System.Double VDir_Z)
```

## Parameters

- `VDir_X` (System.Double): X coordinate of the V direction
- `VDir_Y` (System.Double): Y coordinate of the V direction
- `VDir_Z` (System.Double): Z coordinate of the V direction

## Remarks

The mapping type (surface, projection, automatic, etc.) indirectly determines the V direction. This vector is perpendicular to the U direction.

Call IRenderMaterial::GetUDirection2 to get the U direction of the appearance.

## Availability

SOLIDWORKS 2013 SP5 and later

## Examples

- [IRenderMaterial](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IRenderMaterial.html)

## See Also

- `IRenderMaterial.SetUDirection2`
- `IRenderMaterial.SetVDirection2`
