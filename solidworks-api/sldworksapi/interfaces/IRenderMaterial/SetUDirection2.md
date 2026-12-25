---
type: method
interface: IRenderMaterial
member: SetUDirection2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2013 SP5
categories: [ui]
---

# IRenderMaterial.SetUDirection2

Sets the U direction of the texture-based appearance.

## Signature

```csharp
void SetUDirection2(System.Double UDir_X, System.Double UDir_Y, System.Double UDir_Z)
```

## Parameters

- `UDir_X` (System.Double): X coordinate of the U direction
- `UDir_Y` (System.Double): Y coordinate of the U direction
- `UDir_Z` (System.Double): Z coordinate of the U direction

## Remarks

To specify the U direction in the X direction, set:
1. UDir_X to 1.0.
2. UDir_Y to 0.0.
3. UDir_Z to 0.0.

Call IRenderMaterial::SetVDirection2 to set the V direction of the appearance.

## Availability

SOLIDWORKS 2013 SP05, Revision 21.5

## See Also

- `IRenderMaterial.GetUDirection2`
- `IRenderMaterial.GetVDirection2`
