---
type: property
interface: IDisplayDimension
member: ArcExtensionLineOrOppositeSide
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.ArcExtensionLineOrOppositeSide

Gets or sets whether to attach or extend the radial dimension leader on this radial display dimension.

## Signature

```csharp
System.Boolean ArcExtensionLineOrOppositeSide {get; set;}
```

## Return Value

| If... | Then... |
|---|---|
| True | Attach the radial dimension leader to the arc extension line.   - or -; If the radial dimension leader encounters arc geometry, then extend the radial dimension leader to the opposite side of the arc. |
| False | Neither attach nor extend the radial dimension leader. |

## Remarks

This property is only valid for radial display dimensions.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Set Radial Dimension Leader (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Radial_Dimension_Example_CSharp.htm)
- [Set Radial Dimension Leader (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Radial_Dimension_Example_VBNET.htm)
- [Set Radial Dimension Leader (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Radial_Dimension_Example_VB.htm)

## See Also

- `IModelDoc2.AddRadialDimension2`
