---
type: property
interface: ITablePatternFeatureData
member: GeometryPattern
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
readonly: false
---

# ITablePatternFeatureData.GeometryPattern

Gets or sets whether to create the pattern using only the geometry (faces and edges) of the features for the table-driven pattern feature.

## Signature

```csharp
System.Boolean GeometryPattern {get; set;}
```

## Return Value

True to pattern using only geometry of the features; false to pattern and solve entire features

## Remarks

This property is valid with ITablePatternFeatureData::PatternFaceArray or ITablePatternFeatureData::PatternFeatureArray and is invalid with ITablePatternFeatureData::PatternBodyArray.

## Availability

SOLIDWORKS 2001 SP0 and later

## Examples

- [ITablePatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ITablePatternFeatureData.html)
