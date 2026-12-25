---
type: method
interface: ITablePatternFeatureData
member: ISetPatternFeatureArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
---

# ITablePatternFeatureData.ISetPatternFeatureArray

Sets the seed features used to create the table-driven pattern feature.

## Signature

```csharp
void ISetPatternFeatureArray(System.Int32 FeatCount, ref System.Object ArrayDataIn)
```

## Parameters

- `FeatCount` (System.Int32): Number of seed features that to use to create this table-driven pattern feature
- `ArrayDataIn` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of seed features to use to create the table-driven pattern feature

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ITablePatternFeatureData.IGetPatternFeatureArray`
- `ITablePatternFeatureData.PatternFeatureArray`
- `ITablePatternFeatureData.GetPatternFeatureCount`
