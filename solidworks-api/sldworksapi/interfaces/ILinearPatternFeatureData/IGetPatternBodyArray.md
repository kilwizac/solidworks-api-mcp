---
type: method
interface: ILinearPatternFeatureData
member: IGetPatternBodyArray
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
---

# ILinearPatternFeatureData.IGetPatternBodyArray

Gets the seed bodies for this linear pattern feature.

## Signature

```csharp
Body2 IGetPatternBodyArray()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of seed bodies

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ILinearPatternFeatureData.GetPatternBodyCount`
- `ILinearPatternFeatureData.ISetPatternBodyArray`
- `ILinearPatternFeatureData.PatternBodyArray`
- `ILinearPatternFeatureData.BodyPattern`
