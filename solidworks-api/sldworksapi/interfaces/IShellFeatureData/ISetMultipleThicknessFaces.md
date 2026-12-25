---
type: method
interface: IShellFeatureData
member: ISetMultipleThicknessFaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IShellFeatureData.ISetMultipleThicknessFaces

Sets the multiple-thickness faces in this shell feature.

## Signature

```csharp
void ISetMultipleThicknessFaces(System.Int32 Count, ref System.Object FaceArray)
```

## Parameters

- `Count` (System.Int32): Number of faces
- `FaceArray` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of faces to set to multiple thickness of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IShellFeatureData.IGetMultipleThicknessFaces`
- `IShellFeatureData.GetMultipleThicknessAtIndex`
- `IShellFeatureData.GetMultipleThicknessFacesCount`
- `IShellFeatureData.SetMultipleThicknessAtIndex`
- `IShellFeatureData.MultipleThicknessFaces`
- `IShellFeatureData.Thickness`
