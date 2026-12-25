---
type: property
interface: ISurfaceKnitFeatureData
member: UseTryToFormSolid
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
readonly: false
---

# ISurfaceKnitFeatureData.UseTryToFormSolid

Gets or sets whether to try to form a solid body when creating the Surface-Knit feature.

## Signature

```csharp
System.Boolean UseTryToFormSolid {get; set;}
```

## Return Value

True to true to form a solid body, false to not

## Remarks

If ISurfaceKnitFeatureData::UseGapFilters is true, then this property is automatically enabled or disabled depending on whether a solid body can be created from the input bodies.

If you set this property to true, then knit tolerance is automatically updated so that the Surface-Knit feature can be created as a solid body.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Create Knit Surface Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Surface_Knit_Feature_Example_VBNET.htm)
- [Create Knit Surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Surface_Knit_Feature_Example_VB6.htm)
- [Create Knit Surface Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Surface_Knit_Feature_Example_CSharp.htm)
