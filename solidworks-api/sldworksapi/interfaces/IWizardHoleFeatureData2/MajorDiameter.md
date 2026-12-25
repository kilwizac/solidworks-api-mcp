---
type: property
interface: IWizardHoleFeatureData2
member: MajorDiameter
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.MajorDiameter

Gets or sets the Hole Wizard feature major diameter for a tapered hole.

## Signature

```csharp
System.Double MajorDiameter {get; set;}
```

## Return Value

Major diameter for a tapered hole

## Remarks

This property is relevant only for swTapered and swTaperedDrilled holes.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

See Create Holes Using Hole Wizard and Sketch Points examples in IWizardHoleFeatureData2.

## See Also

- `IWizardHoleFeatureData2.MinorDiameter`
