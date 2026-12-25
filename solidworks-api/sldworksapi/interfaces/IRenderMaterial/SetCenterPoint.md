---
type: method
interface: IRenderMaterial
member: SetCenterPoint
returns: void
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [ui]
---

# IRenderMaterial.SetCenterPoint

Obsolete. Superseded by IRenderMaterial::SetCenterPoint2.

## Signature

```csharp
void SetCenterPoint(ref System.Double CenterPt)
```

## Parameters

- `CenterPt` (System.Double): Array of doubles (x, y, z) representing the centerpoint of the mapping for texture-based appearances

## Remarks

This method is required to properly position a texture-based appearance (e.g., if you need a specific corner of a face to have the black square of a checkered-pattern appearance).

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IRenderMaterial.GetCenterPoint`
