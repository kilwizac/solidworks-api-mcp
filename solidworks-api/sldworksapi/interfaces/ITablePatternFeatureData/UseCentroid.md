---
type: property
interface: ITablePatternFeatureData
member: UseCentroid
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
readonly: false
---

# ITablePatternFeatureData.UseCentroid

Gets or sets whether to set the reference point to the centroid of the seed feature for this table-driven pattern feature.

## Signature

```csharp
System.Boolean UseCentroid {get; set;}
```

## Return Value

True to use the seed feature's centroid as the reference point, false to not

## Remarks

If this property is set to false, then you must specify ITablePatternFeatureData::ReferencePoint.

## Availability

SOLIDWORKS 2001 SP0 and later

## Examples

- [ITablePatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ITablePatternFeatureData.html)
