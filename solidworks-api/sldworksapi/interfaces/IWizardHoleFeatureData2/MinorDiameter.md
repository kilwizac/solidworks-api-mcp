---
type: property
interface: IWizardHoleFeatureData2
member: MinorDiameter
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.MinorDiameter

Gets or sets the Hole Wizard feature minor diameter for a tapered hole.

## Signature

```csharp
System.Double MinorDiameter {get; set;}
```

## Return Value

Minor diameter for a tapered hole

## Remarks

This property is relevant only for swTapered and swTaperedDrilled holes.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Holes Using Hole Wizard and Sketch Points (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Holes_using_Hole_Wizard_and_Sketch_Points_Example_VB.htm)

## See Also

- `IWizardHoleFeatureData2.MajorDiameter`
