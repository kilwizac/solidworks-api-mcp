---
type: property
interface: IRenderMaterial
member: Direction1RotationAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.Direction1RotationAngle

Gets or sets the angle at which to rotate the texture relative to the horizontal axis for mapping this appearance.

## Signature

```csharp
System.Double Direction1RotationAngle {get; set;}
```

## Return Value

Angle at which to rotate the texture to the horizontal axis

## Remarks

This property affects spheres only.

Call IRenderMaterial::Direction2RotationAngle to get or set the angle to rotate the texture to the vertical axis.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
