---
type: method
interface: ISurfaceTrimFeatureData
member: IGetPiecesToKeep
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [features]
---

# ISurfaceTrimFeatureData.IGetPiecesToKeep

Gets the pieces to keep for this surface trim feature.

## Signature

```csharp
Body2 IGetPiecesToKeep(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of pieces to keep

## Return Value

- in-process, unmanaged C++: Pointer to an array of pieces to keep of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISurfaceTrimFeatureData::GetPiecesToKeepCount before calling this method to get the value for Count.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP2, Revision Number 10.2

## See Also

- `ISurfaceTrimFeatureData.ISetPiecesToKeep`
- `ISurfaceTrimFeatureData.PiecesToKeep`
