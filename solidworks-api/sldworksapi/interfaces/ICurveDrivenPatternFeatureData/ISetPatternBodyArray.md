---
type: method
interface: ICurveDrivenPatternFeatureData
member: ISetPatternBodyArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
---

# ICurveDrivenPatternFeatureData.ISetPatternBodyArray

Sets the list of seed bodies for this curve-driven pattern feature.

## Signature

```csharp
void ISetPatternBodyArray(System.Int32 BodyCount, ref Body2 ArrayDataIn)
```

## Parameters

- `BodyCount` (System.Int32): Number of seed bodies
- `ArrayDataIn` (Body2):

  - in-process, unmanaged C++: Pointer to an array of seed bodies of size BodyCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ICurveDrivenPatternFeatureData.GetPatternBodyCount`
- `ICurveDrivenPatternFeatureData.IGetPatternBodyArray`
- `ICurveDrivenPatternFeatureData.PatternBodyArray`
- `ICurveDrivenPatternFeatureData.BodyPattern`
