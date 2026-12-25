---
type: method
interface: ISketchPatternFeatureData
member: ISetPatternBodyArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry, sketches]
---

# ISketchPatternFeatureData.ISetPatternBodyArray

Sets the seed bodies for the sketch pattern feature.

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

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISketchPatternFeatureData.GetPatternBodyCount`
- `ISketchPatternFeatureData.IGetPatternBodyArray`
- `ISketchPatternFeatureData.PatternBodyArray`
- `ISketchPatternFeatureData.BodyPattern`
