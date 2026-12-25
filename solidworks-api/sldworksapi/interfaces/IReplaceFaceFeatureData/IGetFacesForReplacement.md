---
type: method
interface: IReplaceFaceFeatureData
member: IGetFacesForReplacement
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IReplaceFaceFeatureData.IGetFacesForReplacement

Gets the faces to replace in this feature.

## Signature

```csharp
Face2 IGetFacesForReplacement(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of faces to replace

## Return Value

- in-process, unmanaged C++: Pointer to an array of faces to replace of size Count
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Call IReplaceFaceFeatureData::GetFacesForReplacementCount before calling this method to get the value for Count.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IReplaceFaceFeatureData.ISetFacesForReplacement`
- `IReplaceFaceFeatureData.FacesForReplacement`
