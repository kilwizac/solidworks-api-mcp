---
type: method
interface: IPartDoc
member: IGetProcessedBodyWithSelFace2
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, geometry, parts, ui]
---

# IPartDoc.IGetProcessedBodyWithSelFace2

Gets a processed body.

## Signature

```csharp
Body2 IGetProcessedBodyWithSelFace2()
```

## Return Value

Processed body, which is a copy of the body for this part

## Remarks

This method requires that you preselect a face.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IPartDoc.IGetProcessedBody2`
- `IBody2.GetProcessedBody2`
- `IBody2.GetProcessedBodyWithSelFace`
- `IBody2.IGetProcessedBody`
- `IBody2.IGetProcessedBodyWithSelFace`
