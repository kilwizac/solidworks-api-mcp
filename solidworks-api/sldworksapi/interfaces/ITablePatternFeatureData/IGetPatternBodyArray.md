---
type: method
interface: ITablePatternFeatureData
member: IGetPatternBodyArray
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
---

# ITablePatternFeatureData.IGetPatternBodyArray

Gets the seed bodies for this table-driven pattern feature.

## Signature

```csharp
Body2 IGetPatternBodyArray()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of seed bodies
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ITablePatternFeatureData.PatternBodyArray`
- `ITablePatternFeatureData.GetPatternBodyCount`
- `ITablePatternFeatureData.ISetPatternBodyArray`
