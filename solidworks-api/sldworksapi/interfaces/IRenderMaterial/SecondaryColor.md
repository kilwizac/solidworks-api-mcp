---
type: property
interface: IRenderMaterial
member: SecondaryColor
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.SecondaryColor

Gets or sets the secondary color of the appearance.

## Signature

```csharp
System.Int32 SecondaryColor {get; set;}
```

## Return Value

RGB value

## Remarks

This property corresponds to the Current Color 2 control on the Color/Image tab of the Appearances PropertyManager page.

To get or set:
- Current Color 1, call IRenderMaterial::PrimaryColor.
- Current Color 3, call IRenderMaterial::TertiaryColor.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
