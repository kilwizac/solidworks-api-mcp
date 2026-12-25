---
type: property
interface: ISurfaceKnitFeatureData
member: MaxValueForGapRange
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
readonly: false
---

# ISurfaceKnitFeatureData.MaxValueForGapRange

Gets or sets the maximum gap range for this Surface-Knit feature.

## Signature

```csharp
System.Double MaxValueForGapRange {get; set;}
```

## Return Value

Maximum gap range; valid values are from 0.01 mm to 1 mm

## Remarks

ISurfaceKnitFeatureData::UseGapFilters must be true for this property to have an effect.

Maximum gap should be in the range of ISurfaceKnitFeatureData::KnitTolerance to 1 mm.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Create Knit Surface Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Surface_Knit_Feature_Example_VBNET.htm)
- [Create Knit Surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Surface_Knit_Feature_Example_VB6.htm)
- [Create Knit Surface Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Surface_Knit_Feature_Example_CSharp.htm)

## See Also

- `ISurfaceKnitFeatureData.MinValueForGapRange`
