---
type: method
interface: IBody2
member: ICreateBodyFromFaces
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.ICreateBodyFromFaces

Creates a temporary body from the faces.

## Signature

```csharp
Body2 ICreateBodyFromFaces(System.Int32 NumOfFaces, System.Object FaceList)
```

## Parameters

- `NumOfFaces` (System.Int32): Number of faces to use to create the body
- `FaceList` (System.Object): Array containing the faces to use to create the body

## Return Value

IBody2 object

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.CreateBodyFromFaces`
