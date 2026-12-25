---
type: method
interface: IBody2
member: GetFaces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2008 SP1
categories: [documents, geometry]
---

# IBody2.GetFaces

Gets all of the faces on the body.

## Signature

```csharp
System.Object GetFaces()
```

## Return Value

Array of faces on the body

## Remarks

You can use this method instead of using IBody2::GetFirstFace and IFace2::GetNextFace to get all of the faces on a body.

## Availability

SOLIDWORKS 2008 SP1, Revision Number 16.1

## See Also

- `IBody2.IGetFaces`
- `IBody2.GetFaceCount`
- `IBody2.IGetFirstFace`
- `IBody2.GetFirstFace`
