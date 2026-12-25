---
type: method
interface: IBody2
member: IGetProcessedBodyWithSelFace
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.IGetProcessedBodyWithSelFace

Gets a processed body.

## Signature

```csharp
Body2 IGetProcessedBodyWithSelFace()
```

## Return Value

Pointer to the IBody2 object; this body is a copy of the body for this part

## Remarks

This method requires that you preselect a face.

## Availability

SOLIDWORKS 2001Plus FCS Revision Number 10.0

## See Also

- `IBody2.GetProcessedBody2`
- `IBody2.GetProcessedBodyWithSelFace`
- `IBody2.IGetSelectedFaces`
- `IBody2.IGetNextSelectedFace`
- `IBody2.IGetFirstFace`
- `IBody2.GetSelectedFaces`
- `IBody2.GetNextSelectedFace`
- `IBody2.GetFirstSelectedFace`
- `IBody2.GetSelectedFaceCount`
