---
type: property
interface: IFillSurfaceFeatureData
member: Merge
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IFillSurfaceFeatureData.Merge

Gets or sets whether or not to merge results.

## Signature

```csharp
System.Boolean Merge {get; set;}
```

## Return Value

True for merged results, false for non-merged results

## Remarks

If the fill surface displays in an unwanted direction while merging results, use IFillSurfaceFeatureData::ReverseDirection to reverse the direction of the fill surface.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Insert Fill-surface Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_CSharp.htm)
- [Insert Fill-surface Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_VBNET.htm)
- [Insert Fill-surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_VB.htm)

## See Also

- `IFillSurfaceFeatureData.TryToFormSolid`
