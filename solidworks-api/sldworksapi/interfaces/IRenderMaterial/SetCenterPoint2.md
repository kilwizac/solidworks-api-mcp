---
type: method
interface: IRenderMaterial
member: SetCenterPoint2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2013 SP5
categories: [ui]
---

# IRenderMaterial.SetCenterPoint2

Sets the center point of the mapping for texture-based appearances.

## Signature

```csharp
void SetCenterPoint2(System.Double CenterPt_X, System.Double CenterPt_Y, System.Double CenterPt_Z)
```

## Parameters

- `CenterPt_X` (System.Double): X coordinate of the center point
- `CenterPt_Y` (System.Double): Y coordinate of the center point
- `CenterPt_Z` (System.Double): Z coordinate of the center point

## Remarks

This method is required to properly position a texture-based appearance (e.g., if you need a specific corner of a face to have the black square of a checkered-pattern appearance).

## Availability

SOLIDWORKS 2013 SP05, Revision 21.5

## See Also

- `IRenderMaterial.GetCenterPoint2`
