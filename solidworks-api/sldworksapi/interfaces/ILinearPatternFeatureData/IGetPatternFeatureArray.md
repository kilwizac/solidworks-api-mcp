---
type: method
interface: ILinearPatternFeatureData
member: IGetPatternFeatureArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
---

# ILinearPatternFeatureData.IGetPatternFeatureArray

Gets the seed features used to create this linear pattern feature.

## Signature

```csharp
System.Object IGetPatternFeatureArray()
```

## Return Value

- in-process, unmanaged C++: Pointer to the array of features used to create this linear pattern

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ILinearPatternFeatureData.GetPatternFeatureCount`
- `ILinearPatternFeatureData.ISetPatternFeatureArray`
- `ILinearPatternFeatureData.PatternFeatureArray`
- `ILinearPatternFeatureData.BodyPattern`
