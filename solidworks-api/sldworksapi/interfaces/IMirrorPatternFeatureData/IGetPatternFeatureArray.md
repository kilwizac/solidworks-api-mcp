---
type: method
interface: IMirrorPatternFeatureData
member: IGetPatternFeatureArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
---

# IMirrorPatternFeatureData.IGetPatternFeatureArray

Gets the seed features used to create the mirror pattern.

## Signature

```csharp
System.Object IGetPatternFeatureArray()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of features used to create this mirror pattern feature

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMirrorPatternFeatureData.PatternFeatureArray`
- `IMirrorPatternFeatureData.ISetPatternFeatureArray`
- `IMirrorPatternFeatureData.GetPatternFeatureCount`
