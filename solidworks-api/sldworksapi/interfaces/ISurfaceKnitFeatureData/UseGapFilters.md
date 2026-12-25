---
type: property
interface: ISurfaceKnitFeatureData
member: UseGapFilters
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
readonly: false
---

# ISurfaceKnitFeatureData.UseGapFilters

Gets or sets whether to use gap filters for this Surface-Knit feature.

## Signature

```csharp
System.Boolean UseGapFilters {get; set;}
```

## Return Value

True to use gap filters, false to not

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Create Knit Surface Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Surface_Knit_Feature_Example_VBNET.htm)
- [Create Knit Surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Surface_Knit_Feature_Example_VB6.htm)
- [Create Knit Surface Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Surface_Knit_Feature_Example_CSharp.htm)

## See Also

- `ISurfaceKnitFeatureData.KnitTolerance`
- `ISurfaceKnitFeatureData.MaxValueForGapRange`
- `ISurfaceKnitFeatureData.MinValueForGapRange`
