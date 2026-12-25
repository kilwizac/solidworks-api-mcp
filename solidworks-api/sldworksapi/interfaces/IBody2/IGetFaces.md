---
type: method
interface: IBody2
member: IGetFaces
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2008 SP1
categories: [documents, geometry]
---

# IBody2.IGetFaces

Gets all of the faces on the body.

## Signature

```csharp
Face2 IGetFaces(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of faces on the body (see Remarks)

## Return Value

- in-process, unmanaged C++: Pointer to an array of faces on the body
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Call IBody2::GetFaceCount to get the value of Count.

## Availability

SOLIDWORKS 2008 SP1, Revision Number 16.1

## See Also

- `IBody2.GetFaces`
- `IBody2.IGetFirstFace`
- `IBody2.GetFirstFace`
