---
type: method
interface: IRenderMaterial
member: SetVDirection2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2013 SP5
categories: [ui]
---

# IRenderMaterial.SetVDirection2

Sets the V direction of the texture-based appearance.

## Signature

```csharp
void SetVDirection2(System.Double VDir_X, System.Double VDir_Y, System.Double VDir_Z)
```

## Parameters

- `VDir_X` (System.Double): X coordinate of the V direction
- `VDir_Y` (System.Double): Y coordinate of the V direction
- `VDir_Z` (System.Double): Z coordinate of the V direction

## Remarks

To specify the V direction in the Y direction, set:
1. VDir_X to 0.0.
2. VDir_Y to 1.0.
3. VDir_Z to 0.0.

The mapping type (surface, projection, automatic, etc.) indirectly determines the V direction. This vector is perpendicular to the U direction.

Call IRenderMaterial::SetUDirection2 to set the U direction.

## Availability

SOLIDWORKS 2013 SP05, Revision 21.5

## See Also

- `IRenderMaterial.GetUDirection2`
- `IRenderMaterial.GetVDirection2`
