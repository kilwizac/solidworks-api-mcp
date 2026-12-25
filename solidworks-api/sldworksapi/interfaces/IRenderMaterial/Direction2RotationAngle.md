---
type: property
interface: IRenderMaterial
member: Direction2RotationAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.Direction2RotationAngle

Gets or sets the angle at which to rotate the texture relative to the vertical axis for mapping this appearance.

## Signature

```csharp
System.Double Direction2RotationAngle {get; set;}
```

## Return Value

Angle at which to rotate the texture relative to the vertical axis

## Remarks

This property affects spheres only.

Call IRenderMaterial::Direction1RotationAngle to get or set the angle to rotate the texture to the horizontal axis.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
