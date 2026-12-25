---
type: method
interface: ISurfaceTrimFeatureData
member: ISetPiecesToKeep
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [features]
---

# ISurfaceTrimFeatureData.ISetPiecesToKeep

Sets the pieces to keep for this surface trim feature.

## Signature

```csharp
void ISetPiecesToKeep(System.Int32 Count, ref Body2 BodyArr)
```

## Parameters

- `Count` (System.Int32): Number of pieces to keep
- `BodyArr` (Body2):

  - in-process, unmanaged C++: Pointer to an array of pieces to keep of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP2, Revision Number 10.2

## See Also

- `ISurfaceTrimFeatureData.GetPiecesToKeepCount`
- `ISurfaceTrimFeatureData.IGetPiecesToKeep`
- `ISurfaceTrimFeatureData.PiecesToKeep`
