---
type: method
interface: IFoldsFeatureData
member: ISetBends
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
---

# IFoldsFeatureData.ISetBends

Sets the bend features for this fold feature.

## Signature

```csharp
void ISetBends(System.Int32 FaceCount, ref System.Object FaceArray)
```

## Parameters

- `FaceCount` (System.Int32): Number of faces describing the bends
- `FaceArray` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of bend features that describe the bends that belong to this folds feature

  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `IFoldsFeatureData.IGetBends`
- `IFoldsFeatureData.IGetBendsCount`
- `IFoldsFeatureData.Bends`
