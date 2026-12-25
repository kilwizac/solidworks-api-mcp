---
type: method
interface: IShellFeatureData
member: IGetMultipleThicknessFaces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IShellFeatureData.IGetMultipleThicknessFaces

Gets the multiple-thickness faces in this shell feature.

## Signature

```csharp
System.Object IGetMultipleThicknessFaces(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of multiple-thickness faces

## Return Value

- in-process, unmanaged C++: Pointer to an array of multiple-thickness faces of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IShellFeatureData::GetMultipleThicknessFacesCount before calling this method to get the size of the array for this method.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IShellFeatureData.GetMultipleThicknessAtIndex`
- `IShellFeatureData.ISetMultipleThicknessFaces`
- `IShellFeatureData.SetMultipleThicknessAtIndex`
- `IShellFeatureData.MultipleThicknessFaces`
- `IShellFeatureData.Thickness`
